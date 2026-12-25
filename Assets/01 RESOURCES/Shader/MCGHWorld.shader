Shader "MCGH/World"
{
    Properties { _MainTex("Albedo", 2D)="white" {} _Color("Tint",Color)=(1,1,1,1) }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _MainTex;
            float4 _MainTex_ST, _Color;
            struct Varyings { float4 pos:SV_POSITION; float2 uv:TEXCOORD0; half light:TEXCOORD1; };
            Varyings vert(appdata_base v)
            {
                Varyings o;
                o.pos=UnityObjectToClipPos(v.vertex);
                o.uv=TRANSFORM_TEX(v.texcoord,_MainTex);
                o.light=.84+.33*saturate(dot(UnityObjectToWorldNormal(v.normal),normalize(float3(-.4,1,.45))));
                return o;
            }
            fixed4 frag(Varyings i):SV_Target
            {
                fixed4 c=tex2D(_MainTex,i.uv)*_Color;
                clip(c.a-.25);
                return fixed4(c.rgb*i.light,1);
            }
            ENDCG
        }
    }
}
