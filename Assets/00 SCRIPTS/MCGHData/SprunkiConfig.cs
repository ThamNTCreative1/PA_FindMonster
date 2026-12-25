using System;
using UnityEngine;

// Serialized asset data only. Original gameplay methods are unavailable.
namespace MCGH.Imported
{
    [Serializable]
    public class SprunkiConfig
    {
    	public int Id;
    	public RarityEnum RarityEnum;
    	public bool DarkVersion;
    	public string RuLabel;
    	public string EnLabel;
    	public Sprite Sprite;
    	public GameObject Morph;
    }
}
