/**
 * Shared next-cycle projection for Travail and Projet.
 * Uses retained forecast when present, then proposed, then initial qualification.
 * An explicitly empty retained forecast is not overwritten.
 */

export type ForecastStepLike = {
  order?: number;
  cycleType: string;
};

export type ClosedCycleLike = {
  cycleType: string;
};

export type NextEnvisagedCycleInput = {
  currentCycleType?: string | null;
  retainedTrajectoryPresent: boolean;
  retainedForecast?: ForecastStepLike[] | null;
  proposedForecast?: ForecastStepLike[] | null;
  initialForecast?: ForecastStepLike[] | null;
  closedCycles?: ClosedCycleLike[] | null;
};

export function selectTrajectoryForecast(
  input: NextEnvisagedCycleInput,
): ForecastStepLike[] | null {
  if (input.retainedTrajectoryPresent && Array.isArray(input.retainedForecast)) {
    return input.retainedForecast;
  }
  if (input.proposedForecast != null) return input.proposedForecast;
  if (input.initialForecast != null) return input.initialForecast;
  return null;
}

function locateCurrentForecastIndex(
  forecast: ForecastStepLike[],
  currentCycleType: string,
  closedCycles: ClosedCycleLike[],
): number | null {
  const indexes = forecast
    .map((step, index) => (step.cycleType === currentCycleType ? index : -1))
    .filter((index) => index >= 0);
  if (indexes.length === 0) return null;
  if (indexes.length === 1) return indexes[0] ?? null;
  const closedSameType = closedCycles.filter((cycle) => cycle.cycleType === currentCycleType).length;
  if (closedSameType < indexes.length) return indexes[closedSameType] ?? null;
  return null;
}

export function resolveNextEnvisagedCycle(
  input: NextEnvisagedCycleInput,
): ForecastStepLike | null {
  const forecast = selectTrajectoryForecast(input);
  if (!forecast?.length) return null;
  const current = input.currentCycleType?.trim() || null;
  if (!current) return forecast[0] ?? null;
  const index = locateCurrentForecastIndex(forecast, current, input.closedCycles ?? []);
  if (index == null) return null;
  return forecast[index + 1] ?? null;
}

export function nextEnvisagedCycleFromPilotage(input: {
  cycleType?: string | null;
  retained: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
  proposed: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
  initialForecast?: ForecastStepLike[] | null;
  closedCycles?: ClosedCycleLike[] | null;
}): ForecastStepLike | null {
  return resolveNextEnvisagedCycle({
    currentCycleType: input.cycleType ?? null,
    retainedTrajectoryPresent: Boolean(input.retained),
    retainedForecast: input.retained?.forecastSteps ?? null,
    proposedForecast: input.proposed?.forecastSteps ?? null,
    initialForecast: input.initialForecast ?? null,
    closedCycles: input.closedCycles ?? null,
  });
}
