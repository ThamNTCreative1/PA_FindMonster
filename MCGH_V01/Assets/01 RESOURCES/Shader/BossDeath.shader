Shader "MCGH/BossDeath"
{
    Properties { _MainTex("World",2D)="white" {} _Amount("Desaturation",Range(0,1))=0 }
    SubShader
    {
        Tags { "Queue"="Transparent" "RenderType"="Transparent" }
        Cull Off ZWrite Off ZTest Always
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _MainTex;
            float _Amount;
            struct Varyings { float4 pos:SV_POSITION; float2 uv:TEXCOORD0; };
            Varyings vert(appdata_base v)
            {
                Varyings o;
                o.pos=UnityObjectToClipPos(v.vertex);
                o.uv=v.texcoord.xy;
                return o;
            }
            fixed4 frag(Varyings i):SV_Target
            {
                float3 c=tex2D(_MainTex,i.uv).rgb;
                // Blend in display space so dark channels don't brighten too early.
                float grey=dot(c,float3(.2126,.7152,.0722))*.95;
                float3 fade=lerp(sqrt(max(c,0.0)),sqrt(float3(grey,grey,grey)),_Amount);
                return float4(fade*fade,1);
            }
            ENDCG
        }
    }
}
