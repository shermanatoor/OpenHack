/** What the dashboard and the CLI show about updating this copy of OpenHack. */
export interface UpdateView {
  current: string;
  /** The newest published version, once a check has succeeded. */
  latest?: string;
  available: boolean;
  /** Whether OpenHack can replace its own executable; when false, `reason` says why and `command` is the way to update. */
  canInstall: boolean;
  reason?: string;
  command: string;
  checkedAt?: string;
  /** Whether OpenHack checks for a new version on its own. */
  automatic: boolean;
  state: "idle" | "downloading" | "installing" | "restarting" | "installed" | "failed";
  /** Share of the download received, 0 to 1. */
  progress?: number;
  error?: string;
}
export interface UpdateResponse { update: UpdateView }
/** GitHub owner/name OpenHack publishes releases to. */
export const GITHUB_REPO = "theclouddj/OpenHack";
/** Public GitHub page for that repository. */
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const INSTALL_COMMAND = "curl -fsSL https://raw.githubusercontent.com/theclouddj/OpenHack/main/install.sh | sh";
