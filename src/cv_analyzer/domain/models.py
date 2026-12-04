"""Entités et erreurs du domaine. Aucune dépendance externe."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Advice:
    title: str
    detail: str


@dataclass(frozen=True)
class Analysis:
    score: int
    verdict: str
    strengths: tuple[str, ...]
    advice: tuple[Advice, ...]

    def __post_init__(self) -> None:
        if not 0 <= self.score <= 100:
            raise ValueError(f"score must be between 0 and 100, got {self.score}")


class CVError(Exception):
    """Le CV fourni ne peut pas être analysé (erreur de l'utilisateur)."""


class UnsupportedFormatError(CVError):
    pass


class UnreadableCVError(CVError):
    pass


class AnalysisFailedError(Exception):
    """L'analyseur n'a pas pu produire d'analyse (erreur du système)."""
