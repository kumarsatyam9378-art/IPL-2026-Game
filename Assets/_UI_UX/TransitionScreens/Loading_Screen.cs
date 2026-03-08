using System.Collections;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using TMPro;

namespace WCC2Clone.UI.Transitions
{
    /// <summary>
    /// Governs garbage collection freeing, async scene loading (stadiums are 28GB total),
    /// and transition animation screens.
    /// </summary>
    public class Loading_Screen : MonoBehaviour
    {
        public static Loading_Screen Instance { get; private set; }

        [Header("UI Elements")]
        [SerializeField] private GameObject _loadingCanvas;
        [SerializeField] private Slider _progressBar;
        [SerializeField] private TextMeshProUGUI _loadingHintText;
        [SerializeField] private TextMeshProUGUI _percentageText;

        [Header("Tips")]
        public string[] LoadingTips;

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
                _loadingCanvas.SetActive(false);
            }
            else
            {
                Destroy(gameObject);
            }
        }

        public void LoadSceneAsync(string sceneName)
        {
            StartCoroutine(LoadSceneCrt(sceneName));
        }

        private IEnumerator LoadSceneCrt(string sceneName)
        {
            _loadingCanvas.SetActive(true);
            _progressBar.value = 0f;
            _loadingHintText.text = LoadingTips[Random.Range(0, LoadingTips.Length)];

            // Force GC before massive texture loads (Stadiums)
            System.GC.Collect();
            Resources.UnloadUnusedAssets();

            AsyncOperation asyncLoad = SceneManager.LoadSceneAsync(sceneName);
            asyncLoad.allowSceneActivation = false;

            while (!asyncLoad.isDone)
            {
                // Operation progress is 0 to 0.9 before activation
                float progress = Mathf.Clamp01(asyncLoad.progress / 0.9f);
                _progressBar.value = progress;
                _percentageText.text = $"{(progress * 100):0}%";

                if (asyncLoad.progress >= 0.9f)
                {
                    // Delay slightly to ensure UI updates 100% visibly before popping scene
                    yield return new WaitForSeconds(0.25f);
                    asyncLoad.allowSceneActivation = true;
                }

                yield return null;
            }

            // Cleanup loading screen
            _loadingCanvas.SetActive(false);
        }
    }
}
