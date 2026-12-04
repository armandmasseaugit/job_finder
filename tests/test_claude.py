from types import SimpleNamespace

import anthropic
import httpx
import pytest

from cv_analyzer.adapters.claude import ClaudeCVAnalyzer, _AdviceOutput, _AnalysisOutput
from cv_analyzer.domain.models import Advice, AnalysisFailedError


class FakeClient:
    """Mimics client.beta.messages.parse()."""

    def __init__(self, response=None, error=None):
        self.kwargs = None
        self._response, self._error = response, error
        self.beta = SimpleNamespace(messages=SimpleNamespace(parse=self._parse))

    def _parse(self, **kwargs):
        self.kwargs = kwargs
        if self._error:
            raise self._error
        return self._response


def _response(output, stop_reason="end_turn"):
    return SimpleNamespace(parsed_output=output, stop_reason=stop_reason)


OUTPUT = _AnalysisOutput(
    score=65,
    verdict="Decent.",
    strengths=["Clear"],
    advice=[_AdviceOutput(title="Quantify", detail="Add results.")],
)


def test_maps_structured_output_to_domain():
    client = FakeClient(_response(OUTPUT))

    analysis = ClaudeCVAnalyzer(client).analyze("my cv")

    assert analysis.score == 65
    assert analysis.advice == (Advice("Quantify", "Add results."),)
    assert "<cv>\nmy cv\n</cv>" in client.kwargs["messages"][0]["content"]


def test_haiku_gets_no_fallback_or_effort_options():
    client = FakeClient(_response(OUTPUT))

    ClaudeCVAnalyzer(client, model="claude-haiku-5-5").analyze("cv")

    assert not {"betas", "fallbacks", "output_config"} & client.kwargs.keys()


def test_other_models_get_the_refusal_fallback():
    client = FakeClient(_response(OUTPUT))

    ClaudeCVAnalyzer(client, model="claude-sonnet-5-5").analyze("cv")

    assert client.kwargs["fallbacks"] == "default"


@pytest.mark.parametrize(
    "client",
    [
        FakeClient(_response(None, stop_reason="refusal")),
        FakeClient(_response(OUTPUT.model_copy(update={"score": 150}))),
        FakeClient(
            error=anthropic.APIConnectionError(
                request=httpx.Request("POST", "https://api.anthropic.com")
            )
        ),
    ],
)
def test_raises_analysis_failed(client):
    with pytest.raises(AnalysisFailedError):
        ClaudeCVAnalyzer(client).analyze("my cv")


def test_logs_api_errors(caplog):
    error = anthropic.APIConnectionError(
        request=httpx.Request("POST", "https://api.anthropic.com")
    )

    with pytest.raises(AnalysisFailedError):
        ClaudeCVAnalyzer(FakeClient(error=error)).analyze("my cv")

    assert "Claude analysis call failed" in caplog.text
