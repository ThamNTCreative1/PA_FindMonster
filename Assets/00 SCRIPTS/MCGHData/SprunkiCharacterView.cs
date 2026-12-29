using System.Collections.Generic;
using UnityEngine;

// Serialized asset data only. Original gameplay methods are unavailable.
namespace MCGH.Imported
{
    public class SprunkiCharacterView : MonoBehaviour
    {
    	[SerializeField]
    	private AudioSource[] _audio;
    
    	[SerializeField]
    	private List<MusicTick> _audioTicks;

        public AudioSource[] Tracks { get { return _audio; } }

        public MusicTick TickFor(AudioSource source)
        {
            if (_audio != null && _audioTicks != null)
                for (int i=0;i<_audio.Length && i<_audioTicks.Count;i++)
                    if (_audio[i]==source) return _audioTicks[i];
            return MusicTick.Full;
        }
    }
}
