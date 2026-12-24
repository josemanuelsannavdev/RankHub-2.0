import GameCard from "./GameCard";
import GameTypeTag from "../shared/GameTypeTag";
import GameDateTime from "../shared/GameDateTime";
import PropTypes from "prop-types";

const getParticipantPoints = (participant) => {
  const points = Number(participant?.points ?? 0);
  return Number.isFinite(points) ? points : 0;
};

const IndividualGameCard = ({
  gameTitle,
  gameType = "individual",
  date,
  time,
  participants,
  onMenuClick,
  isOpacity = false,
}) => {
  let previousPoints;
  let currentPosition = 0;
  const rankedParticipants = participants
    .toSorted((a, b) => getParticipantPoints(b) - getParticipantPoints(a))
    .map((participant, index) => {
      const points = getParticipantPoints(participant);
      if (index === 0 || points !== previousPoints) {
        currentPosition = currentPosition + 1;
      }
      previousPoints = points;

      return { participant, points, position: currentPosition };
    });

  return (
    <GameCard onMenuClick={onMenuClick} isOpacity={isOpacity}>
      <div className="flex justify-between items-start mb-4 pr-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
            <GameTypeTag type={gameType} />
            <GameDateTime date={date} time={time} />
          </div>
          <h3 className="text-lg font-bold">{gameTitle}</h3>
        </div>
      </div>
      <div className="border-t border-slate-100 dark:border-on-surface/5 pt-3">
        <div className="flex flex-col gap-2">
          {rankedParticipants.map(({ participant, points, position }, index) => (
            <div
              key={participant.player?.name || participant.guestName || index}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                    position === 1
                      ? "bg-primary text-background-dark"
                      : "bg-slate-200 dark:bg-on-surface/10"
                  }`}
                >
                  {position}
                </span>

                <div
                  key={participant.player?.name || participant.guestName || index}
                  className="inline-flex items-center gap-2 bg-slate-100 dark:bg-on-surface/5 px-3 py-1 rounded-full border border-slate-200 dark:border-on-surface/10 max-w-max whitespace-nowrap"
                >
                  {participant.player?.image ? (
                    <div
                      className="w-6 h-6 rounded-full bg-cover flex-shrink-0"
                      style={{
                        backgroundImage: `url('${participant.player.image}')`,
                        backgroundColor: "transparent",
                      }}
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-slate-700 theme-light:bg-surface-container-high flex items-center justify-center border-2 border-dashed border-slate-500">
                      <span className="material-symbols-outlined text-sm text-slate-400">
                        person
                      </span>
                    </div>
                  )}
                  <span className="text-[11px] font-medium">
                    {participant.player?.name || participant.guestName}
                  </span>
                </div>
              </div>
              <span
                className={`font-bold ${position === 1 ? "text-primary" : ""}`}
              >
                {points} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </GameCard>
  );
};

IndividualGameCard.propTypes = {
  gameTitle: PropTypes.string.isRequired,
  gameType: PropTypes.string,
  date: PropTypes.string.isRequired,
  time: PropTypes.string.isRequired,
  participants: PropTypes.arrayOf(
    PropTypes.shape({
      player: PropTypes.shape({
        name: PropTypes.string,
        image: PropTypes.string,
      }),
      guestName: PropTypes.string,
      points: PropTypes.number,
    })
  ).isRequired,
  onMenuClick: PropTypes.func.isRequired,
  isOpacity: PropTypes.bool,
};

export default IndividualGameCard;
