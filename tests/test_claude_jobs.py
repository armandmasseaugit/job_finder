from types import SimpleNamespace

import anthropic
import httpx
import pytest

from cv_analyzer.adapters.claude_jobs import MAX_CONTINUATIONS, ClaudeJobSearch
from cv_analyzer.domain.models import JobOffer, JobSearchFailedError

FOUND = "https://jobs.example.com/1"


class FakeClient:
    """Mimics client.beta.messages.create(), returning responses in order."""

    def __init__(self, *responses, error=None):
        self.calls = []
        self._responses, self._error = list(responses), error
        self.beta = SimpleNamespace(messages=SimpleNamespace(create=self._create))

    def _create(self, **kwargs):
        self.calls.append(kwargs)
        if self._error:
            raise self._error
        return self._responses.pop(0)


def _search(*urls):
    results = [SimpleNamespace(type="web_search_result", url=u) for u in urls]
    return SimpleNamespace(type="web_search_tool_result", content=results)


def _report(*urls):
    offers = [
        {
            "title": "Dev",
            "company": "Acme",
            "location": "Lyon",
            "url": u,
            "fit": "Fits.",
        }
        for u in urls
    ]
    return SimpleNamespace(
        type="tool_use", name="report_offers", input={"offers": offers}
    )


def _response(*content, stop_reason="tool_use"):
    return SimpleNamespace(content=list(content), stop_reason=stop_reason)


def test_keeps_only_offers_found_in_search_results():
    client = FakeClient(
        _response(_search(FOUND + "/"), _report(FOUND, "https://invented.example.com"))
    )

    offers = ClaudeJobSearch(client, model="m").search("my cv", "Lyon")

    assert offers == (JobOffer("Dev", "Acme", "Lyon", FOUND, "Fits."),)
    content = client.calls[0]["messages"][0]["content"]
    assert "<cv>\nmy cv\n</cv>" in content and "Lyon" in content


def test_resumes_paused_turn():
    paused = _response(_search(FOUND), stop_reason="pause_turn")
    client = FakeClient(paused, _response(_report(FOUND)))

    offers = ClaudeJobSearch(client, model="m").search("my cv", "")

    assert [o.url for o in offers] == [FOUND]
    assert client.calls[1]["messages"][-1] == {
        "role": "assistant",
        "content": paused.content,
    }


@pytest.mark.parametrize(
    "client",
    [
        FakeClient(_response(stop_reason="refusal")),
        FakeClient(_response(SimpleNamespace(type="text", text="no tool call"))),
        FakeClient(
            _response(SimpleNamespace(type="tool_use", name="report_offers", input={}))
        ),
        FakeClient(*[_response(stop_reason="pause_turn")] * (MAX_CONTINUATIONS + 1)),
        FakeClient(
            error=anthropic.APIConnectionError(
                request=httpx.Request("POST", "https://api.anthropic.com")
            )
        ),
    ],
)
def test_raises_job_search_failed(client):
    with pytest.raises(JobSearchFailedError):
        ClaudeJobSearch(client, model="m").search("my cv", "")


def test_prompt_makes_the_requested_location_win_over_the_cv():
    client = FakeClient(_response(_report()))

    ClaudeJobSearch(client, model="m").search("cv living in Zurich", "Paris")

    assert "always wins over" in client.calls[0]["system"]
