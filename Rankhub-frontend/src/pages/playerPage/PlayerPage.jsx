import React from "react";
import Header from "../../components/Header";
import usePlayerPage from "./hooks/usePlayerPage";
import PlayerStatsGrid from "./components/PlayerStatsGrid";
import PositionDistributionSection from "./components/PositionDistributionSection";
import DuelSection from "./components/DuelSection";
import PlayerOptionsModal from "./components/PlayerOptionsModal";
import PlayerFormModal from "../ranking/components/PlayerFormModal";
import { useRanking } from "../../context/RankingContext";

function PlayerPage() {
  const {
    headerTitle,
    player,
    positionChartModel,
    duelChartModel,
    loading,
    error,
    modalOpenOptions,
    openOptions,
    closeOptions,
    playerFormModalOpen,
    playerToEdit,
    handleEditPlayer,
    handlePlayerUpdated,
    closePlayerForm,
  } = usePlayerPage();

  const playerNameForHeader = headerTitle;
  const { currentRanking } = useRanking();
  const roleAdminSubadmin =
    currentRanking?.role === "ADMIN" || currentRanking?.role === "SUB_ADMIN";

  return (
    <div className="bg-surface min-h-screen pb-24" aria-live="polite">
      {/* Ambient Lighting Background */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <Header title={playerNameForHeader} />

      {/* Main Content */}
      <main className="pt-24 px-6 max-w-4xl mx-auto">
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="animate-pulse">
              <div className="w-12 h-12 bg-primary/30 rounded-full"></div>
            </div>
            <p className="text-slate-400 text-sm font-medium">
              Loading player data...
            </p>
          </div>
        )}

        {error && !loading && (
          <div
            className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center"
            role="alert"
          >
            <p className="text-red-300 font-medium text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && player && (
          <>
            {/* Page Title */}
            <header className="mb-10">
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter [text-shadow:0_0_10px_rgb(var(--color-primary)/0.4)]">
                {player.name || "Player"}

                {roleAdminSubadmin && (
                  <button
                    className={`transition-colors p-2 rounded-lg text-zinc-500 justify-self-end hover:text-zinc-700 active:bg-zinc-700 theme-light:bg-surface-container-high/10 ml-4`}
                    onClick={openOptions}
                  >
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                )}
              </h1>

              <div className="h-1 w-20 bg-primary mt-4 rounded-full"></div>
            </header>

            {modalOpenOptions && (
              <PlayerOptionsModal
                player={player}
                onEdit={handleEditPlayer}
                onClose={closeOptions}
              />
            )}

            {playerFormModalOpen && (
              <PlayerFormModal
                playerToEdit={playerToEdit}
                onClose={() => closePlayerForm()}
                onPlayerCreated={handlePlayerUpdated}
              />
            )}

            {/* Player Stats */}
            <section className="mb-10 space-y-6">
              <PlayerStatsGrid player={player} />
            </section>

            {/* Chart Section */}
            <PositionDistributionSection chartModel={positionChartModel} />

            {/* Duelos Section */}
            <DuelSection duelModel={duelChartModel} />
          </>
        )}
      </main>
    </div>
  );
}

export default PlayerPage;
