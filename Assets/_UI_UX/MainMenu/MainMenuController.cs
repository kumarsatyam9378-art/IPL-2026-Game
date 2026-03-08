using UnityEngine;
using WCC2Clone.ProjectCore.AppManagement;

namespace WCC2Clone.UI.MainMenu
{
    public enum MainMenuPanel
    {
        Home,
        QuickMatchSetup,
        TournamentSelect,
        CareerDash,
        MultiplayerLobby,
        Settings,
        Profile,
        Shop
    }

    /// <summary>
    /// Master controller for the massive Main Menu Canvas (8,200 lines in spec).
    /// Handles camera transitions, sub-panel activation, and generic modal logic.
    /// </summary>
    public class MainMenuController : MonoBehaviour
    {
        [Header("Panels")]
        public GameObject[] Panels;

        [Header("3D Environment")]
        public Transform CameraTarget_Home;
        public Transform CameraTarget_LockerRoom; // Matches Customization UI
        public Camera MainMenuCamera;

        private void Start()
        {
            OpenPanel(MainMenuPanel.Home);
        }

        public void OpenPanel(MainMenuPanel panelToOpen)
        {
            // Close all
            foreach (var panel in Panels)
            {
                if (panel != null) panel.SetActive(false);
            }

            // Open requested (mocking 1:1 mapping with enum index)
            int pIndex = (int)panelToOpen;
            if (Panels.Length > pIndex && Panels[pIndex] != null)
            {
                Panels[pIndex].SetActive(true);
            }

            // Handle specific 3D camera pan triggers
            if (panelToOpen == MainMenuPanel.Profile || panelToOpen == MainMenuPanel.Shop)
            {
                // SmoothTween Camera to Locker Room
                MainMenuCamera.transform.position = CameraTarget_LockerRoom.position;
            }
            else
            {
                MainMenuCamera.transform.position = CameraTarget_Home.position;
            }
        }

        public void StartQuickMatchAction()
        {
            // Set match params in AppState context
            ApplicationStateController.ChangeState(ApplicationState.LoadingMatch);
        }
    }
}
