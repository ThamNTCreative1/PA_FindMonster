using System;
using UnityEngine;

// Serialized asset data only. Original gameplay methods are unavailable.
namespace MCGH.Imported
{
    [Serializable]
    public class SprunkiStoreConfig
    {
    	public int Id;
    	public string RuLabel;
    	public string EnLabel;
    	public float Multiplier;
    	public int Speed;
    	public int Price;
    	public string PriceRuLabel;
    	public string PriceEnLabel;
    	public GameObject Morph;
    }
}
