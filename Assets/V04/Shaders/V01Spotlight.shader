// Full screen shade with a round hole for a UI RawImage. Lengths are fractions of the screen height.
Shader "MCGH/Spotlight"
{
    Properties
    {
        _MainTex("Unused",2D)="white" {}
        _Hole("Hole (x, y, radius)",Vector)=(0,0,0.1,0)
        _Aspect("Width / Height",Float)=1
        _Ring("Ring Width",Range(0,0.02))=0.004
        _RingColor("Ring Color",Color)=(1,1,1,1)
        _Softness("Edge Softness",Range(0.0005,0.02))=0.0012
    }
    SubShader
    {
        Tags { "Queue"="Transparent" "RenderType"="Transparent" "IgnoreProjector"="True" }
        Cull Off ZWrite Off ZTest Always
        Blend SrcAlpha OneMinusSrcAlpha
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            float4 _Hole, _RingColor;
            float _Aspect, _Ring, _Softness;
            struct Attributes { float4 vertex:POSITION; float4 color:COLOR; float2 uv:TEXCOORD0; };
            struct Varyings { float4 pos:SV_POSITION; float4 color:COLOR; float2 uv:TEXCOORD0; };
            Varyings vert(Attributes v)
            {
                Varyings o;
                o.pos=UnityObjectToClipPos(v.vertex);
                o.color=v.color;
                o.uv=v.uv;
                return o;
            }
            fixed4 frag(Varyings i):SV_Target
            {
                float2 p=(i.uv-.5)*float2(_Aspect,1);
                float d=length(p-_Hole.xy)-_Hole.z;
                float outside=smoothstep(-_Softness,_Softness,d);
                float shade=smoothstep(-_Softness,_Softness,d-_Ring);
                float4 c=lerp(_RingColor,i.color,shade);
                c.a*=outside;
                return c;
            }
            ENDCG
        }
    }
}
