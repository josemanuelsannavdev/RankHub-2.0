
import { isRegisteredPlayer, sanitizeGuestName } from "./validationUtils";


const buildParticipantPayload = (participant, position, points) => {
  const id = typeof participant?.id === "string" ? participant.id.trim() : "";

  if (isRegisteredPlayer({ id })) {
    return {
      playerId: id,
      position,
      points,
    };
  }

  const guestName = sanitizeGuestName(participant?.name || "");
  return {
    guestName: guestName || "Guest",
    position,
    points,
  };
};


export const buildParticipantsPayload = (
  participants,
  { sharedPositions = false, pointsByPosition = {} } = {},
) => {
  const maxPlayers = participants.length;

  return participants.map((participant, index) => {
    const position = sharedPositions
      ? Math.min(
          maxPlayers,
          Math.max(1, Number(participant?.position) || 1),
        )
      : index + 1;
    const configuredPoints = pointsByPosition[position];
    const numericConfiguredPoints = Number(configuredPoints);
    let points = Math.max(0, maxPlayers - position);

    if (sharedPositions && configuredPoints !== undefined) {
      points = Number.isFinite(numericConfiguredPoints)
        ? Math.max(0, numericConfiguredPoints)
        : 0;
    }

    return buildParticipantPayload(participant, position, points);
  });
};
