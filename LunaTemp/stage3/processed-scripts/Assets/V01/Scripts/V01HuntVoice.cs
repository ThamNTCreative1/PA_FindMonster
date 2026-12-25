using UnityEngine;
using MCGH.Imported;

// All performers use the same clock. The source plays half beats every 2.4s and full beats every 4.8s.
public sealed class V01HuntVoice
{
    readonly AudioSource[] sources;
    readonly MusicTick tick;
    AudioSource current;
    int lastBeat = -1;
    public bool HasClip { get { return sources.Length>0; } }

    public V01HuntVoice(AudioSource[] audio)
    {
        var clips=new System.Collections.Generic.List<AudioSource>();
        // Some models carry unused sources (Fun Bot 2, for example).
        var owner=audio.Length>0 && audio[0]!=null ? audio[0].GetComponentInParent<SprunkiCharacterView>() : null;
        if(owner!=null && owner.Tracks!=null && owner.Tracks.Length>0)audio=owner.Tracks;
        foreach(AudioSource a in audio)
            if(a!=null && a.clip!=null)
            {
                a.Stop();
                clips.Add(a);
            }
        sources=clips.ToArray();
        if(!HasClip)return;
        tick=owner!=null ? owner.TickFor(sources[0]) : MusicTick.Full;
        if(owner==null && (sources[0].clip.name=="Black" || sources[0].clip.name=="MrSunHorror"))tick=MusicTick.Ambient;
        for(int i=0;i<sources.Length;i++)
        {
            AudioSource a=sources[i];
            a.loop=tick==MusicTick.Ambient;
        }
    }
    // Luna exports these spatial sources as 2D. Apply the scene's linear range on both runtimes.
    public void TickAtDistance(bool active,bool muted,[Bridge.Ref] Vector3 listener,[Bridge.Ref] Vector3 emitter,float near,float far,float peak)
    {
        float gain=active ? Mathf.Clamp01((far-Vector3.Distance(listener,emitter))/(far-near))*peak : 0f;
        TickVoice(gain>0f,muted,gain);
    }
    public void Tick(bool active,bool muted)
    {
        TickVoice(active,muted,.3f);
    }
    void TickVoice(bool active,bool muted,float gain)
    {
        if(!HasClip)return;
        if(!active)
        {
            if(current!=null)current.Stop();
            current=null;
            lastBeat=-1;
            return;
        }
        if(current!=null)
        {
            current.mute=muted;
            current.volume=gain;
        }
        int beat=Mathf.FloorToInt(Time.time/2.4f);
        if(lastBeat==beat)return;
        lastBeat=beat;
        if(current!=null && tick==MusicTick.Ambient)return;
        if(current!=null && tick==MusicTick.Full && beat%2!=0)return;
        if(current!=null)current.Stop();
        // Alternate variants on the global downbeat even when joining mid-song.
        int next=(tick==MusicTick.Full ? beat/2 : beat)%sources.Length;
        current=sources[next];
        current.mute=muted;
        current.spatialBlend=0f;
        current.volume=gain;
        current.Play();

    }
}
