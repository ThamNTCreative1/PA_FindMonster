Shader "MCGH/Meryuhi/FullScreenFog" {
	Properties {
		[KeywordEnum(Depth, Distance, Height)] _MODE ("Mode", Float) = 0
		_Color ("Color", Vector) = (0,0,0,0)
		[KeywordEnum(Linear, Exponential, ExponentialSquared)] _DENSITYMODE ("DensityMode", Float) = 0
		_MainParams ("MainParams", Vector) = (0,0,0,0)
		[KeywordEnum(Off, Procedural, Texture)] _NOISEMODE ("NoiseMode", Float) = 0
		[NoScaleOffset] _NoiseTex ("NoiseTex", 2D) = "white" {}
		_NoiseParams ("NoiseParams", Vector) = (0.5,30,1,1)
		[HideInInspector] [NoScaleOffset] unity_Lightmaps ("unity_Lightmaps", 2DArray) = "" {}
		[HideInInspector] [NoScaleOffset] unity_LightmapsInd ("unity_LightmapsInd", 2DArray) = "" {}
		[HideInInspector] [NoScaleOffset] unity_ShadowMasks ("unity_ShadowMasks", 2DArray) = "" {}
	}
	//DummyShaderTextExporter
	SubShader{
		Tags { "RenderType"="Opaque" }
		LOD 200

		Pass
		{
			HLSLPROGRAM
			#pragma vertex vert
			#pragma fragment frag

			float4x4 unity_ObjectToWorld;
			float4x4 unity_MatrixVP;

			struct Vertex_Stage_Input
			{
				float4 pos : POSITION;
			};

			struct Vertex_Stage_Output
			{
				float4 pos : SV_POSITION;
			};

			Vertex_Stage_Output vert(Vertex_Stage_Input input)
			{
				Vertex_Stage_Output output;
				output.pos = mul(unity_MatrixVP, mul(unity_ObjectToWorld, input.pos));
				return output;
			}

			float4 _Color;

			float4 frag(Vertex_Stage_Output input) : SV_TARGET
			{
				return _Color; // RGBA
			}

			ENDHLSL
		}
	}
	Fallback "Hidden/Shader Graph/FallbackError"
	//CustomEditor "UnityEditor.Rendering.Fullscreen.ShaderGraph.FullscreenShaderGUI"
}