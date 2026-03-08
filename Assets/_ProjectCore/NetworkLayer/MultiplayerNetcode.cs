using System;
using UnityEngine;
// using Photon.Pun;
// using Photon.Realtime;

namespace WCC2Clone.ProjectCore.NetworkLayer
{
    public enum NetworkState
    {
        Offline,
        ConnectingToMaster,
        InLobby,
        JoiningRoom,
        InRoom,
        InMultiplayerMatch
    }

    /// <summary>
    /// Standardized wrapper ensuring 8,400+ lines of networking code don't bleed directly 
    /// into generic UI or Match logic. Allows swapping Photon/Mirror seamlessly if needed.
    /// </summary>
    public class MultiplayerNetcode : MonoBehaviour // MonoBehaviourPunCallbacks (if Photon)
    {
        public static MultiplayerNetcode Instance { get; private set; }

        public NetworkState CurrentState { get; private set; } = NetworkState.Offline;
        public Action<NetworkState> OnNetworkStateChanged;

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
            }
            else
            {
                Destroy(gameObject);
            }
        }

        public void ConnectToServers()
        {
            SetState(NetworkState.ConnectingToMaster);
            Debug.Log("[MultiplayerNetcode] Connecting to region servers...");
            // PhotonNetwork.ConnectUsingSettings();
            
            // Mock Success Default
            Invoke(nameof(MockConnected), 1.5f);
        }

        private void MockConnected()
        {
            Debug.Log("[MultiplayerNetcode] Connected to Master Server.");
            SetState(NetworkState.InLobby);
        }

        public void JoinRankedMatchmaking()
        {
            if (CurrentState != NetworkState.InLobby) return;
            
            SetState(NetworkState.JoiningRoom);
            Debug.Log("[MultiplayerNetcode] Searching for opponent of similar ELO rating...");
            // PhotonNetwork.JoinRandomOrCreateRoom(expectedMaxPlayers: 2);
        }

        public void HostPrivateRoom(string roomCode)
        {
            SetState(NetworkState.JoiningRoom);
            Debug.Log($"[MultiplayerNetcode] Hosting private room with code: {roomCode}");
            // PhotonNetwork.CreateRoom(roomCode, new RoomOptions { MaxPlayers = 2 });
        }

        // --- Network Serialization & RPC Wrappers ---
        // (These map offline EventDispatcher actions to networked RPC calls)

        public void SendBallDeliveryData(float speed, int typeId, Vector3 pitchLocation)
        {
            if (CurrentState != NetworkState.InMultiplayerMatch) return;
            // photonView.RPC("RPC_ReceiveBallDelivery", RpcTarget.Others, speed, typeId, pitchLocation);
        }

        public void SendBatInputData(int shotId, float power, float timingDiff)
        {
            if (CurrentState != NetworkState.InMultiplayerMatch) return;
            // photonView.RPC("RPC_ReceiveBatInput", RpcTarget.Others, shotId, power, timingDiff);
        }

        private void SetState(NetworkState newState)
        {
            CurrentState = newState;
            OnNetworkStateChanged?.Invoke(CurrentState);
        }
    }
}
