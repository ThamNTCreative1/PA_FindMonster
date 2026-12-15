var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2148 = root || request.c( 'UnityEngine.JointSpring' )
  var i2149 = data
  i2148.spring = i2149[0]
  i2148.damper = i2149[1]
  i2148.targetPosition = i2149[2]
  return i2148
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2150 = root || request.c( 'UnityEngine.JointMotor' )
  var i2151 = data
  i2150.m_TargetVelocity = i2151[0]
  i2150.m_Force = i2151[1]
  i2150.m_FreeSpin = i2151[2]
  return i2150
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2152 = root || request.c( 'UnityEngine.JointLimits' )
  var i2153 = data
  i2152.m_Min = i2153[0]
  i2152.m_Max = i2153[1]
  i2152.m_Bounciness = i2153[2]
  i2152.m_BounceMinVelocity = i2153[3]
  i2152.m_ContactDistance = i2153[4]
  i2152.minBounce = i2153[5]
  i2152.maxBounce = i2153[6]
  return i2152
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2154 = root || request.c( 'UnityEngine.JointDrive' )
  var i2155 = data
  i2154.m_PositionSpring = i2155[0]
  i2154.m_PositionDamper = i2155[1]
  i2154.m_MaximumForce = i2155[2]
  i2154.m_UseAcceleration = i2155[3]
  return i2154
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2156 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2157 = data
  i2156.m_Spring = i2157[0]
  i2156.m_Damper = i2157[1]
  return i2156
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2158 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2159 = data
  i2158.m_Limit = i2159[0]
  i2158.m_Bounciness = i2159[1]
  i2158.m_ContactDistance = i2159[2]
  return i2158
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2160 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2161 = data
  i2160.m_ExtremumSlip = i2161[0]
  i2160.m_ExtremumValue = i2161[1]
  i2160.m_AsymptoteSlip = i2161[2]
  i2160.m_AsymptoteValue = i2161[3]
  i2160.m_Stiffness = i2161[4]
  return i2160
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2162 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2163 = data
  i2162.m_LowerAngle = i2163[0]
  i2162.m_UpperAngle = i2163[1]
  return i2162
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2164 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2165 = data
  i2164.m_MotorSpeed = i2165[0]
  i2164.m_MaximumMotorTorque = i2165[1]
  return i2164
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2166 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2167 = data
  i2166.m_DampingRatio = i2167[0]
  i2166.m_Frequency = i2167[1]
  i2166.m_Angle = i2167[2]
  return i2166
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2168 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2169 = data
  i2168.m_LowerTranslation = i2169[0]
  i2168.m_UpperTranslation = i2169[1]
  return i2168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2171 = data
  i2170.name = i2171[0]
  i2170.width = i2171[1]
  i2170.height = i2171[2]
  i2170.mipmapCount = i2171[3]
  i2170.anisoLevel = i2171[4]
  i2170.filterMode = i2171[5]
  i2170.hdr = !!i2171[6]
  i2170.format = i2171[7]
  i2170.wrapMode = i2171[8]
  i2170.alphaIsTransparency = !!i2171[9]
  i2170.alphaSource = i2171[10]
  i2170.graphicsFormat = i2171[11]
  i2170.sRGBTexture = !!i2171[12]
  i2170.desiredColorSpace = i2171[13]
  i2170.wrapU = i2171[14]
  i2170.wrapV = i2171[15]
  return i2170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2172 = root || new pc.UnityMaterial()
  var i2173 = data
  i2172.name = i2173[0]
  request.r(i2173[1], i2173[2], 0, i2172, 'shader')
  i2172.renderQueue = i2173[3]
  i2172.enableInstancing = !!i2173[4]
  var i2175 = i2173[5]
  var i2174 = []
  for(var i = 0; i < i2175.length; i += 1) {
    i2174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2175[i + 0]) );
  }
  i2172.floatParameters = i2174
  var i2177 = i2173[6]
  var i2176 = []
  for(var i = 0; i < i2177.length; i += 1) {
    i2176.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2177[i + 0]) );
  }
  i2172.colorParameters = i2176
  var i2179 = i2173[7]
  var i2178 = []
  for(var i = 0; i < i2179.length; i += 1) {
    i2178.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2179[i + 0]) );
  }
  i2172.vectorParameters = i2178
  var i2181 = i2173[8]
  var i2180 = []
  for(var i = 0; i < i2181.length; i += 1) {
    i2180.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2181[i + 0]) );
  }
  i2172.textureParameters = i2180
  var i2183 = i2173[9]
  var i2182 = []
  for(var i = 0; i < i2183.length; i += 1) {
    i2182.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2183[i + 0]) );
  }
  i2172.materialFlags = i2182
  return i2172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2187 = data
  i2186.name = i2187[0]
  i2186.value = i2187[1]
  return i2186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2191 = data
  i2190.name = i2191[0]
  i2190.value = new pc.Color(i2191[1], i2191[2], i2191[3], i2191[4])
  return i2190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2195 = data
  i2194.name = i2195[0]
  i2194.value = new pc.Vec4( i2195[1], i2195[2], i2195[3], i2195[4] )
  return i2194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2199 = data
  i2198.name = i2199[0]
  request.r(i2199[1], i2199[2], 0, i2198, 'value')
  return i2198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2203 = data
  i2202.name = i2203[0]
  i2202.enabled = !!i2203[1]
  return i2202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2205 = data
  i2204.name = i2205[0]
  i2204.halfPrecision = !!i2205[1]
  i2204.useSimplification = !!i2205[2]
  i2204.useUInt32IndexFormat = !!i2205[3]
  i2204.vertexCount = i2205[4]
  i2204.aabb = i2205[5]
  var i2207 = i2205[6]
  var i2206 = []
  for(var i = 0; i < i2207.length; i += 1) {
    i2206.push( !!i2207[i + 0] );
  }
  i2204.streams = i2206
  i2204.vertices = i2205[7]
  var i2209 = i2205[8]
  var i2208 = []
  for(var i = 0; i < i2209.length; i += 1) {
    i2208.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2209[i + 0]) );
  }
  i2204.subMeshes = i2208
  var i2211 = i2205[9]
  var i2210 = []
  for(var i = 0; i < i2211.length; i += 16) {
    i2210.push( new pc.Mat4().setData(i2211[i + 0], i2211[i + 1], i2211[i + 2], i2211[i + 3],  i2211[i + 4], i2211[i + 5], i2211[i + 6], i2211[i + 7],  i2211[i + 8], i2211[i + 9], i2211[i + 10], i2211[i + 11],  i2211[i + 12], i2211[i + 13], i2211[i + 14], i2211[i + 15]) );
  }
  i2204.bindposes = i2210
  var i2213 = i2205[10]
  var i2212 = []
  for(var i = 0; i < i2213.length; i += 1) {
    i2212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2213[i + 0]) );
  }
  i2204.blendShapes = i2212
  return i2204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2219 = data
  i2218.triangles = i2219[0]
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2225 = data
  i2224.name = i2225[0]
  var i2227 = i2225[1]
  var i2226 = []
  for(var i = 0; i < i2227.length; i += 1) {
    i2226.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2227[i + 0]) );
  }
  i2224.frames = i2226
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2228 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2229 = data
  i2228.position = new pc.Vec3( i2229[0], i2229[1], i2229[2] )
  i2228.scale = new pc.Vec3( i2229[3], i2229[4], i2229[5] )
  i2228.rotation = new pc.Quat(i2229[6], i2229[7], i2229[8], i2229[9])
  return i2228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2231 = data
  i2230.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2231[0], i2230.main)
  i2230.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2231[1], i2230.colorBySpeed)
  i2230.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2231[2], i2230.colorOverLifetime)
  i2230.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2231[3], i2230.emission)
  i2230.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2231[4], i2230.rotationBySpeed)
  i2230.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2231[5], i2230.rotationOverLifetime)
  i2230.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2231[6], i2230.shape)
  i2230.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2231[7], i2230.sizeBySpeed)
  i2230.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2231[8], i2230.sizeOverLifetime)
  i2230.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2231[9], i2230.textureSheetAnimation)
  i2230.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2231[10], i2230.velocityOverLifetime)
  i2230.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2231[11], i2230.noise)
  i2230.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2231[12], i2230.inheritVelocity)
  i2230.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2231[13], i2230.forceOverLifetime)
  i2230.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2231[14], i2230.limitVelocityOverLifetime)
  i2230.useAutoRandomSeed = !!i2231[15]
  i2230.randomSeed = i2231[16]
  return i2230
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2232 = root || new pc.ParticleSystemMain()
  var i2233 = data
  i2232.duration = i2233[0]
  i2232.loop = !!i2233[1]
  i2232.prewarm = !!i2233[2]
  i2232.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[3], i2232.startDelay)
  i2232.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[4], i2232.startLifetime)
  i2232.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[5], i2232.startSpeed)
  i2232.startSize3D = !!i2233[6]
  i2232.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[7], i2232.startSizeX)
  i2232.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[8], i2232.startSizeY)
  i2232.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[9], i2232.startSizeZ)
  i2232.startRotation3D = !!i2233[10]
  i2232.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[11], i2232.startRotationX)
  i2232.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[12], i2232.startRotationY)
  i2232.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[13], i2232.startRotationZ)
  i2232.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2233[14], i2232.startColor)
  i2232.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2233[15], i2232.gravityModifier)
  i2232.simulationSpace = i2233[16]
  request.r(i2233[17], i2233[18], 0, i2232, 'customSimulationSpace')
  i2232.simulationSpeed = i2233[19]
  i2232.useUnscaledTime = !!i2233[20]
  i2232.scalingMode = i2233[21]
  i2232.playOnAwake = !!i2233[22]
  i2232.maxParticles = i2233[23]
  i2232.emitterVelocityMode = i2233[24]
  i2232.stopAction = i2233[25]
  return i2232
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2234 = root || new pc.MinMaxCurve()
  var i2235 = data
  i2234.mode = i2235[0]
  i2234.curveMin = new pc.AnimationCurve( { keys_flow: i2235[1] } )
  i2234.curveMax = new pc.AnimationCurve( { keys_flow: i2235[2] } )
  i2234.curveMultiplier = i2235[3]
  i2234.constantMin = i2235[4]
  i2234.constantMax = i2235[5]
  return i2234
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2236 = root || new pc.MinMaxGradient()
  var i2237 = data
  i2236.mode = i2237[0]
  i2236.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2237[1], i2236.gradientMin)
  i2236.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2237[2], i2236.gradientMax)
  i2236.colorMin = new pc.Color(i2237[3], i2237[4], i2237[5], i2237[6])
  i2236.colorMax = new pc.Color(i2237[7], i2237[8], i2237[9], i2237[10])
  return i2236
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2239 = data
  i2238.mode = i2239[0]
  var i2241 = i2239[1]
  var i2240 = []
  for(var i = 0; i < i2241.length; i += 1) {
    i2240.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2241[i + 0]) );
  }
  i2238.colorKeys = i2240
  var i2243 = i2239[2]
  var i2242 = []
  for(var i = 0; i < i2243.length; i += 1) {
    i2242.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2243[i + 0]) );
  }
  i2238.alphaKeys = i2242
  return i2238
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2244 = root || new pc.ParticleSystemColorBySpeed()
  var i2245 = data
  i2244.enabled = !!i2245[0]
  i2244.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2245[1], i2244.color)
  i2244.range = new pc.Vec2( i2245[2], i2245[3] )
  return i2244
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2249 = data
  i2248.color = new pc.Color(i2249[0], i2249[1], i2249[2], i2249[3])
  i2248.time = i2249[4]
  return i2248
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2253 = data
  i2252.alpha = i2253[0]
  i2252.time = i2253[1]
  return i2252
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2254 = root || new pc.ParticleSystemColorOverLifetime()
  var i2255 = data
  i2254.enabled = !!i2255[0]
  i2254.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2255[1], i2254.color)
  return i2254
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2256 = root || new pc.ParticleSystemEmitter()
  var i2257 = data
  i2256.enabled = !!i2257[0]
  i2256.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2257[1], i2256.rateOverTime)
  i2256.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2257[2], i2256.rateOverDistance)
  var i2259 = i2257[3]
  var i2258 = []
  for(var i = 0; i < i2259.length; i += 1) {
    i2258.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2259[i + 0]) );
  }
  i2256.bursts = i2258
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2262 = root || new pc.ParticleSystemBurst()
  var i2263 = data
  i2262.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2263[0], i2262.count)
  i2262.cycleCount = i2263[1]
  i2262.minCount = i2263[2]
  i2262.maxCount = i2263[3]
  i2262.repeatInterval = i2263[4]
  i2262.time = i2263[5]
  return i2262
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2264 = root || new pc.ParticleSystemRotationBySpeed()
  var i2265 = data
  i2264.enabled = !!i2265[0]
  i2264.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2265[1], i2264.x)
  i2264.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2265[2], i2264.y)
  i2264.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2265[3], i2264.z)
  i2264.separateAxes = !!i2265[4]
  i2264.range = new pc.Vec2( i2265[5], i2265[6] )
  return i2264
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2266 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2267 = data
  i2266.enabled = !!i2267[0]
  i2266.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2267[1], i2266.x)
  i2266.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2267[2], i2266.y)
  i2266.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2267[3], i2266.z)
  i2266.separateAxes = !!i2267[4]
  return i2266
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2268 = root || new pc.ParticleSystemShape()
  var i2269 = data
  i2268.enabled = !!i2269[0]
  i2268.shapeType = i2269[1]
  i2268.randomDirectionAmount = i2269[2]
  i2268.sphericalDirectionAmount = i2269[3]
  i2268.randomPositionAmount = i2269[4]
  i2268.alignToDirection = !!i2269[5]
  i2268.radius = i2269[6]
  i2268.radiusMode = i2269[7]
  i2268.radiusSpread = i2269[8]
  i2268.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2269[9], i2268.radiusSpeed)
  i2268.radiusThickness = i2269[10]
  i2268.angle = i2269[11]
  i2268.length = i2269[12]
  i2268.boxThickness = new pc.Vec3( i2269[13], i2269[14], i2269[15] )
  i2268.meshShapeType = i2269[16]
  request.r(i2269[17], i2269[18], 0, i2268, 'mesh')
  request.r(i2269[19], i2269[20], 0, i2268, 'meshRenderer')
  request.r(i2269[21], i2269[22], 0, i2268, 'skinnedMeshRenderer')
  i2268.useMeshMaterialIndex = !!i2269[23]
  i2268.meshMaterialIndex = i2269[24]
  i2268.useMeshColors = !!i2269[25]
  i2268.normalOffset = i2269[26]
  i2268.arc = i2269[27]
  i2268.arcMode = i2269[28]
  i2268.arcSpread = i2269[29]
  i2268.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2269[30], i2268.arcSpeed)
  i2268.donutRadius = i2269[31]
  i2268.position = new pc.Vec3( i2269[32], i2269[33], i2269[34] )
  i2268.rotation = new pc.Vec3( i2269[35], i2269[36], i2269[37] )
  i2268.scale = new pc.Vec3( i2269[38], i2269[39], i2269[40] )
  return i2268
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2270 = root || new pc.ParticleSystemSizeBySpeed()
  var i2271 = data
  i2270.enabled = !!i2271[0]
  i2270.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2271[1], i2270.x)
  i2270.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2271[2], i2270.y)
  i2270.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2271[3], i2270.z)
  i2270.separateAxes = !!i2271[4]
  i2270.range = new pc.Vec2( i2271[5], i2271[6] )
  return i2270
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2272 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2273 = data
  i2272.enabled = !!i2273[0]
  i2272.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2273[1], i2272.x)
  i2272.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2273[2], i2272.y)
  i2272.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2273[3], i2272.z)
  i2272.separateAxes = !!i2273[4]
  return i2272
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2274 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2275 = data
  i2274.enabled = !!i2275[0]
  i2274.mode = i2275[1]
  i2274.animation = i2275[2]
  i2274.numTilesX = i2275[3]
  i2274.numTilesY = i2275[4]
  i2274.useRandomRow = !!i2275[5]
  i2274.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2275[6], i2274.frameOverTime)
  i2274.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2275[7], i2274.startFrame)
  i2274.cycleCount = i2275[8]
  i2274.rowIndex = i2275[9]
  i2274.flipU = i2275[10]
  i2274.flipV = i2275[11]
  i2274.spriteCount = i2275[12]
  var i2277 = i2275[13]
  var i2276 = []
  for(var i = 0; i < i2277.length; i += 2) {
  request.r(i2277[i + 0], i2277[i + 1], 2, i2276, '')
  }
  i2274.sprites = i2276
  return i2274
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2280 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2281 = data
  i2280.enabled = !!i2281[0]
  i2280.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[1], i2280.x)
  i2280.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[2], i2280.y)
  i2280.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[3], i2280.z)
  i2280.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[4], i2280.radial)
  i2280.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[5], i2280.speedModifier)
  i2280.space = i2281[6]
  i2280.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[7], i2280.orbitalX)
  i2280.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[8], i2280.orbitalY)
  i2280.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[9], i2280.orbitalZ)
  i2280.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[10], i2280.orbitalOffsetX)
  i2280.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[11], i2280.orbitalOffsetY)
  i2280.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2281[12], i2280.orbitalOffsetZ)
  return i2280
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2282 = root || new pc.ParticleSystemNoise()
  var i2283 = data
  i2282.enabled = !!i2283[0]
  i2282.separateAxes = !!i2283[1]
  i2282.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[2], i2282.strengthX)
  i2282.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[3], i2282.strengthY)
  i2282.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[4], i2282.strengthZ)
  i2282.frequency = i2283[5]
  i2282.damping = !!i2283[6]
  i2282.octaveCount = i2283[7]
  i2282.octaveMultiplier = i2283[8]
  i2282.octaveScale = i2283[9]
  i2282.quality = i2283[10]
  i2282.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[11], i2282.scrollSpeed)
  i2282.scrollSpeedMultiplier = i2283[12]
  i2282.remapEnabled = !!i2283[13]
  i2282.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[14], i2282.remapX)
  i2282.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[15], i2282.remapY)
  i2282.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[16], i2282.remapZ)
  i2282.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[17], i2282.positionAmount)
  i2282.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[18], i2282.rotationAmount)
  i2282.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2283[19], i2282.sizeAmount)
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2284 = root || new pc.ParticleSystemInheritVelocity()
  var i2285 = data
  i2284.enabled = !!i2285[0]
  i2284.mode = i2285[1]
  i2284.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2285[2], i2284.curve)
  return i2284
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2286 = root || new pc.ParticleSystemForceOverLifetime()
  var i2287 = data
  i2286.enabled = !!i2287[0]
  i2286.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[1], i2286.x)
  i2286.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[2], i2286.y)
  i2286.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[3], i2286.z)
  i2286.space = i2287[4]
  i2286.randomized = !!i2287[5]
  return i2286
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2288 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2289 = data
  i2288.enabled = !!i2289[0]
  i2288.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[1], i2288.limit)
  i2288.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[2], i2288.limitX)
  i2288.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[3], i2288.limitY)
  i2288.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[4], i2288.limitZ)
  i2288.dampen = i2289[5]
  i2288.separateAxes = !!i2289[6]
  i2288.space = i2289[7]
  i2288.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[8], i2288.drag)
  i2288.multiplyDragByParticleSize = !!i2289[9]
  i2288.multiplyDragByParticleVelocity = !!i2289[10]
  return i2288
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2291 = data
  request.r(i2291[0], i2291[1], 0, i2290, 'mesh')
  i2290.meshCount = i2291[2]
  i2290.activeVertexStreamsCount = i2291[3]
  i2290.alignment = i2291[4]
  i2290.renderMode = i2291[5]
  i2290.sortMode = i2291[6]
  i2290.lengthScale = i2291[7]
  i2290.velocityScale = i2291[8]
  i2290.cameraVelocityScale = i2291[9]
  i2290.normalDirection = i2291[10]
  i2290.sortingFudge = i2291[11]
  i2290.minParticleSize = i2291[12]
  i2290.maxParticleSize = i2291[13]
  i2290.pivot = new pc.Vec3( i2291[14], i2291[15], i2291[16] )
  request.r(i2291[17], i2291[18], 0, i2290, 'trailMaterial')
  i2290.applyActiveColorSpace = !!i2291[19]
  i2290.enabled = !!i2291[20]
  request.r(i2291[21], i2291[22], 0, i2290, 'sharedMaterial')
  var i2293 = i2291[23]
  var i2292 = []
  for(var i = 0; i < i2293.length; i += 2) {
  request.r(i2293[i + 0], i2293[i + 1], 2, i2292, '')
  }
  i2290.sharedMaterials = i2292
  i2290.receiveShadows = !!i2291[24]
  i2290.shadowCastingMode = i2291[25]
  i2290.sortingLayerID = i2291[26]
  i2290.sortingOrder = i2291[27]
  i2290.lightmapIndex = i2291[28]
  i2290.lightmapSceneIndex = i2291[29]
  i2290.lightmapScaleOffset = new pc.Vec4( i2291[30], i2291[31], i2291[32], i2291[33] )
  i2290.lightProbeUsage = i2291[34]
  i2290.reflectionProbeUsage = i2291[35]
  return i2290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2297 = data
  i2296.name = i2297[0]
  i2296.tagId = i2297[1]
  i2296.enabled = !!i2297[2]
  i2296.isStatic = !!i2297[3]
  i2296.layer = i2297[4]
  return i2296
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i2298 = root || request.c( 'FindMonsterManager' )
  var i2299 = data
  request.r(i2299[0], i2299[1], 0, i2298, 'database')
  var i2301 = i2299[2]
  var i2300 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2301.length; i += 2) {
  request.r(i2301[i + 0], i2301[i + 1], 1, i2300, '')
  }
  i2298.listRespawn = i2300
  request.r(i2299[3], i2299[4], 0, i2298, 'playerTransform')
  request.r(i2299[5], i2299[6], 0, i2298, 'targetTutorial')
  request.r(i2299[7], i2299[8], 0, i2298, 'arrowTut')
  var i2303 = i2299[9]
  var i2302 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i2303.length; i += 2) {
  request.r(i2303[i + 0], i2303[i + 1], 1, i2302, '')
  }
  i2298.monsters = i2302
  i2298.playerTouchSize = new pc.Vec3( i2299[10], i2299[11], i2299[12] )
  request.r(i2299[13], i2299[14], 0, i2298, 'hiddenMonsterPanel')
  return i2298
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i2308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i2309 = data
  i2308.textureMode = i2309[0]
  i2308.alignment = i2309[1]
  i2308.widthCurve = new pc.AnimationCurve( { keys_flow: i2309[2] } )
  i2308.colorGradient = i2309[3] ? new pc.ColorGradient(i2309[3][0], i2309[3][1], i2309[3][2]) : null
  var i2311 = i2309[4]
  var i2310 = []
  for(var i = 0; i < i2311.length; i += 3) {
    i2310.push( new pc.Vec3( i2311[i + 0], i2311[i + 1], i2311[i + 2] ) );
  }
  i2308.positions = i2310
  i2308.positionCount = i2309[5]
  i2308.widthMultiplier = i2309[6]
  i2308.startWidth = i2309[7]
  i2308.endWidth = i2309[8]
  i2308.numCornerVertices = i2309[9]
  i2308.numCapVertices = i2309[10]
  i2308.useWorldSpace = !!i2309[11]
  i2308.loop = !!i2309[12]
  i2308.startColor = new pc.Color(i2309[13], i2309[14], i2309[15], i2309[16])
  i2308.endColor = new pc.Color(i2309[17], i2309[18], i2309[19], i2309[20])
  i2308.generateLightingData = !!i2309[21]
  i2308.enabled = !!i2309[22]
  request.r(i2309[23], i2309[24], 0, i2308, 'sharedMaterial')
  var i2313 = i2309[25]
  var i2312 = []
  for(var i = 0; i < i2313.length; i += 2) {
  request.r(i2313[i + 0], i2313[i + 1], 2, i2312, '')
  }
  i2308.sharedMaterials = i2312
  i2308.receiveShadows = !!i2309[26]
  i2308.shadowCastingMode = i2309[27]
  i2308.sortingLayerID = i2309[28]
  i2308.sortingOrder = i2309[29]
  i2308.lightmapIndex = i2309[30]
  i2308.lightmapSceneIndex = i2309[31]
  i2308.lightmapScaleOffset = new pc.Vec4( i2309[32], i2309[33], i2309[34], i2309[35] )
  i2308.lightProbeUsage = i2309[36]
  i2308.reflectionProbeUsage = i2309[37]
  return i2308
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i2316 = root || request.c( 'TurtorialArrow' )
  var i2317 = data
  request.r(i2317[0], i2317[1], 0, i2316, 'lineRenderer')
  i2316.offset = new pc.Vec3( i2317[2], i2317[3], i2317[4] )
  i2316.minimumGuideHeight = i2317[5]
  request.r(i2317[6], i2317[7], 0, i2316, 'guideTerrain')
  i2316.planetSegments = i2317[8]
  return i2316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2319 = data
  i2318.center = new pc.Vec3( i2319[0], i2319[1], i2319[2] )
  i2318.size = new pc.Vec3( i2319[3], i2319[4], i2319[5] )
  i2318.enabled = !!i2319[6]
  i2318.isTrigger = !!i2319[7]
  request.r(i2319[8], i2319[9], 0, i2318, 'material')
  return i2318
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i2320 = root || request.c( 'HiddenMonster' )
  var i2321 = data
  request.r(i2321[0], i2321[1], 0, i2320, 'checkMark')
  request.r(i2321[2], i2321[3], 0, i2320, 'claimFx')
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2323 = data
  request.r(i2323[0], i2323[1], 0, i2322, 'sharedMesh')
  return i2322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2325 = data
  request.r(i2325[0], i2325[1], 0, i2324, 'additionalVertexStreams')
  i2324.enabled = !!i2325[2]
  request.r(i2325[3], i2325[4], 0, i2324, 'sharedMaterial')
  var i2327 = i2325[5]
  var i2326 = []
  for(var i = 0; i < i2327.length; i += 2) {
  request.r(i2327[i + 0], i2327[i + 1], 2, i2326, '')
  }
  i2324.sharedMaterials = i2326
  i2324.receiveShadows = !!i2325[6]
  i2324.shadowCastingMode = i2325[7]
  i2324.sortingLayerID = i2325[8]
  i2324.sortingOrder = i2325[9]
  i2324.lightmapIndex = i2325[10]
  i2324.lightmapSceneIndex = i2325[11]
  i2324.lightmapScaleOffset = new pc.Vec4( i2325[12], i2325[13], i2325[14], i2325[15] )
  i2324.lightProbeUsage = i2325[16]
  i2324.reflectionProbeUsage = i2325[17]
  return i2324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2328 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2329 = data
  i2328.pivot = new pc.Vec2( i2329[0], i2329[1] )
  i2328.anchorMin = new pc.Vec2( i2329[2], i2329[3] )
  i2328.anchorMax = new pc.Vec2( i2329[4], i2329[5] )
  i2328.sizeDelta = new pc.Vec2( i2329[6], i2329[7] )
  i2328.anchoredPosition3D = new pc.Vec3( i2329[8], i2329[9], i2329[10] )
  i2328.rotation = new pc.Quat(i2329[11], i2329[12], i2329[13], i2329[14])
  i2328.scale = new pc.Vec3( i2329[15], i2329[16], i2329[17] )
  return i2328
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2331 = data
  i2330.planeDistance = i2331[0]
  i2330.referencePixelsPerUnit = i2331[1]
  i2330.isFallbackOverlay = !!i2331[2]
  i2330.renderMode = i2331[3]
  i2330.renderOrder = i2331[4]
  i2330.sortingLayerName = i2331[5]
  i2330.sortingOrder = i2331[6]
  i2330.scaleFactor = i2331[7]
  request.r(i2331[8], i2331[9], 0, i2330, 'worldCamera')
  i2330.overrideSorting = !!i2331[10]
  i2330.pixelPerfect = !!i2331[11]
  i2330.targetDisplay = i2331[12]
  i2330.overridePixelPerfect = !!i2331[13]
  i2330.enabled = !!i2331[14]
  return i2330
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2332 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2333 = data
  i2332.m_UiScaleMode = i2333[0]
  i2332.m_ReferencePixelsPerUnit = i2333[1]
  i2332.m_ScaleFactor = i2333[2]
  i2332.m_ReferenceResolution = new pc.Vec2( i2333[3], i2333[4] )
  i2332.m_ScreenMatchMode = i2333[5]
  i2332.m_MatchWidthOrHeight = i2333[6]
  i2332.m_PhysicalUnit = i2333[7]
  i2332.m_FallbackScreenDPI = i2333[8]
  i2332.m_DefaultSpriteDPI = i2333[9]
  i2332.m_DynamicPixelsPerUnit = i2333[10]
  i2332.m_PresetInfoIsWorld = !!i2333[11]
  return i2332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2334 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2335 = data
  i2334.m_Alpha = i2335[0]
  i2334.m_Interactable = !!i2335[1]
  i2334.m_BlocksRaycasts = !!i2335[2]
  i2334.m_IgnoreParentGroups = !!i2335[3]
  i2334.enabled = !!i2335[4]
  return i2334
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2336 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2337 = data
  i2336.m_IgnoreReversedGraphics = !!i2337[0]
  i2336.m_BlockingObjects = i2337[1]
  i2336.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2337[2] )
  return i2336
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i2338 = root || request.c( 'HiddenMonsterPanel' )
  var i2339 = data
  request.r(i2339[0], i2339[1], 0, i2338, 'icon')
  i2338.openSound = request.d('FMAudio', i2339[2], i2338.openSound)
  request.r(i2339[3], i2339[4], 0, i2338, 'popRoot')
  i2338.popDuration = i2339[5]
  return i2338
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i2340 = root || request.c( 'FMAudio' )
  var i2341 = data
  request.r(i2341[0], i2341[1], 0, i2340, 'clip')
  i2340.channel = i2341[2]
  i2340.volume = i2341[3]
  return i2340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2343 = data
  i2342.cullTransparentMesh = !!i2343[0]
  return i2342
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2344 = root || request.c( 'UnityEngine.UI.Image' )
  var i2345 = data
  request.r(i2345[0], i2345[1], 0, i2344, 'm_Sprite')
  i2344.m_Type = i2345[2]
  i2344.m_PreserveAspect = !!i2345[3]
  i2344.m_FillCenter = !!i2345[4]
  i2344.m_FillMethod = i2345[5]
  i2344.m_FillAmount = i2345[6]
  i2344.m_FillClockwise = !!i2345[7]
  i2344.m_FillOrigin = i2345[8]
  i2344.m_UseSpriteMesh = !!i2345[9]
  i2344.m_PixelsPerUnitMultiplier = i2345[10]
  request.r(i2345[11], i2345[12], 0, i2344, 'm_Material')
  i2344.m_Maskable = !!i2345[13]
  i2344.m_Color = new pc.Color(i2345[14], i2345[15], i2345[16], i2345[17])
  i2344.m_RaycastTarget = !!i2345[18]
  i2344.m_RaycastPadding = new pc.Vec4( i2345[19], i2345[20], i2345[21], i2345[22] )
  return i2344
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i2346 = root || request.c( 'ScaleYoyo' )
  var i2347 = data
  i2346.delay = i2347[0]
  i2346.duration = i2347[1]
  i2346.easeType = i2347[2]
  i2346.loops = i2347[3]
  i2346.loopType = i2347[4]
  i2346.animationType = i2347[5]
  i2346.endValueV3 = new pc.Vec3( i2347[6], i2347[7], i2347[8] )
  i2346.isRelative = !!i2347[9]
  i2346.autoPlay = !!i2347[10]
  return i2346
}

Deserializers["GameButton"] = function (request, data, root) {
  var i2348 = root || request.c( 'GameButton' )
  var i2349 = data
  request.r(i2349[0], i2349[1], 0, i2348, 'background')
  request.r(i2349[2], i2349[3], 0, i2348, 'icon')
  request.r(i2349[4], i2349[5], 0, i2348, 'title')
  i2348.scale = new pc.Vec3( i2349[6], i2349[7], i2349[8] )
  i2348.pressAudio = request.d('FMAudio', i2349[9], i2348.pressAudio)
  i2348.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2349[10], i2348.m_OnClick)
  i2348.m_Navigation = request.d('UnityEngine.UI.Navigation', i2349[11], i2348.m_Navigation)
  i2348.m_Transition = i2349[12]
  i2348.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2349[13], i2348.m_Colors)
  i2348.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2349[14], i2348.m_SpriteState)
  i2348.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2349[15], i2348.m_AnimationTriggers)
  i2348.m_Interactable = !!i2349[16]
  request.r(i2349[17], i2349[18], 0, i2348, 'm_TargetGraphic')
  return i2348
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2350 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2351 = data
  i2350.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2351[0], i2350.m_PersistentCalls)
  return i2350
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2352 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2353 = data
  var i2355 = i2353[0]
  var i2354 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2355.length; i += 1) {
    i2354.add(request.d('UnityEngine.Events.PersistentCall', i2355[i + 0]));
  }
  i2352.m_Calls = i2354
  return i2352
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2358 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2359 = data
  request.r(i2359[0], i2359[1], 0, i2358, 'm_Target')
  i2358.m_TargetAssemblyTypeName = i2359[2]
  i2358.m_MethodName = i2359[3]
  i2358.m_Mode = i2359[4]
  i2358.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2359[5], i2358.m_Arguments)
  i2358.m_CallState = i2359[6]
  return i2358
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2360 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2361 = data
  i2360.m_Mode = i2361[0]
  i2360.m_WrapAround = !!i2361[1]
  request.r(i2361[2], i2361[3], 0, i2360, 'm_SelectOnUp')
  request.r(i2361[4], i2361[5], 0, i2360, 'm_SelectOnDown')
  request.r(i2361[6], i2361[7], 0, i2360, 'm_SelectOnLeft')
  request.r(i2361[8], i2361[9], 0, i2360, 'm_SelectOnRight')
  return i2360
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2362 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2363 = data
  i2362.m_NormalColor = new pc.Color(i2363[0], i2363[1], i2363[2], i2363[3])
  i2362.m_HighlightedColor = new pc.Color(i2363[4], i2363[5], i2363[6], i2363[7])
  i2362.m_PressedColor = new pc.Color(i2363[8], i2363[9], i2363[10], i2363[11])
  i2362.m_SelectedColor = new pc.Color(i2363[12], i2363[13], i2363[14], i2363[15])
  i2362.m_DisabledColor = new pc.Color(i2363[16], i2363[17], i2363[18], i2363[19])
  i2362.m_ColorMultiplier = i2363[20]
  i2362.m_FadeDuration = i2363[21]
  return i2362
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2364 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2365 = data
  request.r(i2365[0], i2365[1], 0, i2364, 'm_HighlightedSprite')
  request.r(i2365[2], i2365[3], 0, i2364, 'm_PressedSprite')
  request.r(i2365[4], i2365[5], 0, i2364, 'm_SelectedSprite')
  request.r(i2365[6], i2365[7], 0, i2364, 'm_DisabledSprite')
  return i2364
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2366 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2367 = data
  i2366.m_NormalTrigger = i2367[0]
  i2366.m_HighlightedTrigger = i2367[1]
  i2366.m_PressedTrigger = i2367[2]
  i2366.m_SelectedTrigger = i2367[3]
  i2366.m_DisabledTrigger = i2367[4]
  return i2366
}

Deserializers["HideButton"] = function (request, data, root) {
  var i2368 = root || request.c( 'HideButton' )
  var i2369 = data
  return i2368
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2370 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2371 = data
  request.r(i2371[0], i2371[1], 0, i2370, 'm_ObjectArgument')
  i2370.m_ObjectArgumentAssemblyTypeName = i2371[2]
  i2370.m_IntArgument = i2371[3]
  i2370.m_FloatArgument = i2371[4]
  i2370.m_StringArgument = i2371[5]
  i2370.m_BoolArgument = !!i2371[6]
  return i2370
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2372 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2373 = data
  i2372.m_hasFontAssetChanged = !!i2373[0]
  request.r(i2373[1], i2373[2], 0, i2372, 'm_baseMaterial')
  i2372.m_maskOffset = new pc.Vec4( i2373[3], i2373[4], i2373[5], i2373[6] )
  i2372.m_text = i2373[7]
  i2372.m_isRightToLeft = !!i2373[8]
  request.r(i2373[9], i2373[10], 0, i2372, 'm_fontAsset')
  request.r(i2373[11], i2373[12], 0, i2372, 'm_sharedMaterial')
  var i2375 = i2373[13]
  var i2374 = []
  for(var i = 0; i < i2375.length; i += 2) {
  request.r(i2375[i + 0], i2375[i + 1], 2, i2374, '')
  }
  i2372.m_fontSharedMaterials = i2374
  request.r(i2373[14], i2373[15], 0, i2372, 'm_fontMaterial')
  var i2377 = i2373[16]
  var i2376 = []
  for(var i = 0; i < i2377.length; i += 2) {
  request.r(i2377[i + 0], i2377[i + 1], 2, i2376, '')
  }
  i2372.m_fontMaterials = i2376
  i2372.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2373[17], i2373[18], i2373[19], i2373[20])
  i2372.m_fontColor = new pc.Color(i2373[21], i2373[22], i2373[23], i2373[24])
  i2372.m_enableVertexGradient = !!i2373[25]
  i2372.m_colorMode = i2373[26]
  i2372.m_fontColorGradient = request.d('TMPro.VertexGradient', i2373[27], i2372.m_fontColorGradient)
  request.r(i2373[28], i2373[29], 0, i2372, 'm_fontColorGradientPreset')
  request.r(i2373[30], i2373[31], 0, i2372, 'm_spriteAsset')
  i2372.m_tintAllSprites = !!i2373[32]
  request.r(i2373[33], i2373[34], 0, i2372, 'm_StyleSheet')
  i2372.m_TextStyleHashCode = i2373[35]
  i2372.m_overrideHtmlColors = !!i2373[36]
  i2372.m_faceColor = UnityEngine.Color32.ConstructColor(i2373[37], i2373[38], i2373[39], i2373[40])
  i2372.m_fontSize = i2373[41]
  i2372.m_fontSizeBase = i2373[42]
  i2372.m_fontWeight = i2373[43]
  i2372.m_enableAutoSizing = !!i2373[44]
  i2372.m_fontSizeMin = i2373[45]
  i2372.m_fontSizeMax = i2373[46]
  i2372.m_fontStyle = i2373[47]
  i2372.m_HorizontalAlignment = i2373[48]
  i2372.m_VerticalAlignment = i2373[49]
  i2372.m_textAlignment = i2373[50]
  i2372.m_characterSpacing = i2373[51]
  i2372.m_characterHorizontalScale = i2373[52]
  i2372.m_wordSpacing = i2373[53]
  i2372.m_lineSpacing = i2373[54]
  i2372.m_lineSpacingMax = i2373[55]
  i2372.m_paragraphSpacing = i2373[56]
  i2372.m_charWidthMaxAdj = i2373[57]
  i2372.m_TextWrappingMode = i2373[58]
  i2372.m_wordWrappingRatios = i2373[59]
  i2372.m_overflowMode = i2373[60]
  request.r(i2373[61], i2373[62], 0, i2372, 'm_linkedTextComponent')
  request.r(i2373[63], i2373[64], 0, i2372, 'parentLinkedComponent')
  i2372.m_enableKerning = !!i2373[65]
  var i2379 = i2373[66]
  var i2378 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2379.length; i += 1) {
    i2378.add(i2379[i + 0]);
  }
  i2372.m_ActiveFontFeatures = i2378
  i2372.m_enableExtraPadding = !!i2373[67]
  i2372.checkPaddingRequired = !!i2373[68]
  i2372.m_isRichText = !!i2373[69]
  i2372.m_parseCtrlCharacters = !!i2373[70]
  i2372.m_isOrthographic = !!i2373[71]
  i2372.m_isCullingEnabled = !!i2373[72]
  i2372.m_horizontalMapping = i2373[73]
  i2372.m_verticalMapping = i2373[74]
  i2372.m_uvLineOffset = i2373[75]
  i2372.m_geometrySortingOrder = i2373[76]
  i2372.m_IsTextObjectScaleStatic = !!i2373[77]
  i2372.m_VertexBufferAutoSizeReduction = !!i2373[78]
  i2372.m_useMaxVisibleDescender = !!i2373[79]
  i2372.m_pageToDisplay = i2373[80]
  i2372.m_margin = new pc.Vec4( i2373[81], i2373[82], i2373[83], i2373[84] )
  i2372.m_isUsingLegacyAnimationComponent = !!i2373[85]
  i2372.m_isVolumetricText = !!i2373[86]
  request.r(i2373[87], i2373[88], 0, i2372, 'm_Material')
  i2372.m_EmojiFallbackSupport = !!i2373[89]
  i2372.m_Maskable = !!i2373[90]
  i2372.m_Color = new pc.Color(i2373[91], i2373[92], i2373[93], i2373[94])
  i2372.m_RaycastTarget = !!i2373[95]
  i2372.m_RaycastPadding = new pc.Vec4( i2373[96], i2373[97], i2373[98], i2373[99] )
  return i2372
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2380 = root || request.c( 'TMPro.VertexGradient' )
  var i2381 = data
  i2380.topLeft = new pc.Color(i2381[0], i2381[1], i2381[2], i2381[3])
  i2380.topRight = new pc.Color(i2381[4], i2381[5], i2381[6], i2381[7])
  i2380.bottomLeft = new pc.Color(i2381[8], i2381[9], i2381[10], i2381[11])
  i2380.bottomRight = new pc.Color(i2381[12], i2381[13], i2381[14], i2381[15])
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2385 = data
  request.r(i2385[0], i2385[1], 0, i2384, 'sharedMesh')
  i2384.convex = !!i2385[2]
  i2384.enabled = !!i2385[3]
  i2384.isTrigger = !!i2385[4]
  request.r(i2385[5], i2385[6], 0, i2384, 'material')
  return i2384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i2387 = data
  i2386.mass = i2387[0]
  i2386.drag = i2387[1]
  i2386.angularDrag = i2387[2]
  i2386.useGravity = !!i2387[3]
  i2386.isKinematic = !!i2387[4]
  i2386.constraints = i2387[5]
  i2386.maxAngularVelocity = i2387[6]
  i2386.collisionDetectionMode = i2387[7]
  i2386.interpolation = i2387[8]
  return i2386
}

Deserializers["MovingPlatform"] = function (request, data, root) {
  var i2388 = root || request.c( 'MovingPlatform' )
  var i2389 = data
  request.r(i2389[0], i2389[1], 0, i2388, 'destination')
  i2388.speed = i2389[2]
  return i2388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i2390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i2391 = data
  i2390.name = i2391[0]
  i2390.atlasId = i2391[1]
  i2390.mipmapCount = i2391[2]
  i2390.hdr = !!i2391[3]
  i2390.size = i2391[4]
  i2390.anisoLevel = i2391[5]
  i2390.filterMode = i2391[6]
  var i2393 = i2391[7]
  var i2392 = []
  for(var i = 0; i < i2393.length; i += 4) {
    i2392.push( UnityEngine.Rect.MinMaxRect(i2393[i + 0], i2393[i + 1], i2393[i + 2], i2393[i + 3]) );
  }
  i2390.rects = i2392
  i2390.wrapU = i2391[8]
  i2390.wrapV = i2391[9]
  return i2390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2397 = data
  i2396.name = i2397[0]
  i2396.index = i2397[1]
  i2396.startup = !!i2397[2]
  return i2396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2399 = data
  i2398.aspect = i2399[0]
  i2398.orthographic = !!i2399[1]
  i2398.orthographicSize = i2399[2]
  i2398.backgroundColor = new pc.Color(i2399[3], i2399[4], i2399[5], i2399[6])
  i2398.nearClipPlane = i2399[7]
  i2398.farClipPlane = i2399[8]
  i2398.fieldOfView = i2399[9]
  i2398.depth = i2399[10]
  i2398.clearFlags = i2399[11]
  i2398.cullingMask = i2399[12]
  i2398.rect = i2399[13]
  request.r(i2399[14], i2399[15], 0, i2398, 'targetTexture')
  i2398.usePhysicalProperties = !!i2399[16]
  i2398.focalLength = i2399[17]
  i2398.sensorSize = new pc.Vec2( i2399[18], i2399[19] )
  i2398.lensShift = new pc.Vec2( i2399[20], i2399[21] )
  i2398.gateFit = i2399[22]
  i2398.commandBufferCount = i2399[23]
  i2398.cameraType = i2399[24]
  i2398.enabled = !!i2399[25]
  return i2398
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i2400 = root || request.c( 'ScreenDeltaInputSystem' )
  var i2401 = data
  return i2400
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i2402 = root || request.c( 'MonsterProgressBar' )
  var i2403 = data
  i2402.countSceneMonsters = !!i2403[0]
  i2402.startFound = i2403[1]
  i2402.total = i2403[2]
  request.r(i2403[3], i2403[4], 0, i2402, 'fill')
  request.r(i2403[5], i2403[6], 0, i2402, 'countText')
  request.r(i2403[7], i2403[8], 0, i2402, 'icon')
  i2402.fillSpeed = i2403[9]
  return i2402
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2404 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2405 = data
  i2404.m_ShowMaskGraphic = !!i2405[0]
  return i2404
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i2406 = root || request.c( 'StoryTextView' )
  var i2407 = data
  request.r(i2407[0], i2407[1], 0, i2406, 'label')
  i2406.popDuration = i2407[2]
  i2406.pulseAmount = i2407[3]
  i2406.pulseSpeed = i2407[4]
  i2406.fadeDuration = i2407[5]
  return i2406
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2408 = root || request.c( 'UnityEngine.UI.Button' )
  var i2409 = data
  i2408.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2409[0], i2408.m_OnClick)
  i2408.m_Navigation = request.d('UnityEngine.UI.Navigation', i2409[1], i2408.m_Navigation)
  i2408.m_Transition = i2409[2]
  i2408.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2409[3], i2408.m_Colors)
  i2408.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2409[4], i2408.m_SpriteState)
  i2408.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2409[5], i2408.m_AnimationTriggers)
  i2408.m_Interactable = !!i2409[6]
  request.r(i2409[7], i2409[8], 0, i2408, 'm_TargetGraphic')
  return i2408
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i2410 = root || request.c( 'JumpButton' )
  var i2411 = data
  request.r(i2411[0], i2411[1], 0, i2410, 'character')
  return i2410
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i2412 = root || request.c( 'PlayableJoystick' )
  var i2413 = data
  i2412.handleRange = i2413[0]
  i2412.deadZone = i2413[1]
  i2412.floating = !!i2413[2]
  request.r(i2413[3], i2413[4], 0, i2412, 'background')
  request.r(i2413[5], i2413[6], 0, i2412, 'knob')
  return i2412
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i2414 = root || request.c( 'FMCharacter' )
  var i2415 = data
  request.r(i2415[0], i2415[1], 0, i2414, 'planetTransform')
  request.r(i2415[2], i2415[3], 0, i2414, 'animator')
  request.r(i2415[4], i2415[5], 0, i2414, 'joystick')
  i2414._rotationRate = i2415[6]
  i2414._maxWalkSpeed = i2415[7]
  i2414._maxAcceleration = i2415[8]
  i2414._brakingDecelerationWalking = i2415[9]
  i2414._airControl = i2415[10]
  i2414._jumpImpulse = i2415[11]
  i2414._gravity = new pc.Vec3( i2415[12], i2415[13], i2415[14] )
  i2414._gravityScale = i2415[15]
  request.r(i2415[16], i2415[17], 0, i2414, '_camera')
  i2414.jumpSound = request.d('FMAudio', i2415[18], i2414.jumpSound)
  i2414.stepHeight = i2415[19]
  return i2414
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i2416 = root || request.c( 'FM3rdInput' )
  var i2417 = data
  request.r(i2417[0], i2417[1], 0, i2416, 'followTarget')
  i2416.followDistance = i2417[2]
  i2416.followMinDistance = i2417[3]
  i2416.followMaxDistance = i2417[4]
  i2416.maxPitch = i2417[5]
  i2416.minPitch = i2417[6]
  i2416.invertLook = !!i2417[7]
  i2416.lookSensitivity = new pc.Vec2( i2417[8], i2417[9] )
  request.r(i2417[10], i2417[11], 0, i2416, 'planetTransform')
  i2416.cameraDistance = i2417[12]
  i2416.cameraRadius = i2417[13]
  request.r(i2417[14], i2417[15], 0, i2416, 'cam')
  request.r(i2417[16], i2417[17], 0, i2416, 'lookArea')
  i2416.extraRoll = i2417[18]
  i2416.autoReturnDelay = i2417[19]
  i2416.autoReturnSpeed = i2417[20]
  i2416.defaultPitch = i2417[21]
  i2416.enableAutoReturn = !!i2417[22]
  i2416.forwardSpeedMultiplier = i2417[23]
  i2416.backwardSpeedMultiplier = i2417[24]
  return i2416
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i2418 = root || request.c( 'FindMonsterPlayerControl' )
  var i2419 = data
  request.r(i2419[0], i2419[1], 0, i2418, 'playerSO')
  request.r(i2419[2], i2419[3], 0, i2418, 'playerBase')
  request.r(i2419[4], i2419[5], 0, i2418, 'morphRoot')
  request.r(i2419[6], i2419[7], 0, i2418, 'poopFx')
  request.r(i2419[8], i2419[9], 0, i2418, 'poopRoot')
  request.r(i2419[10], i2419[11], 0, i2418, 'trailSpeed')
  i2418.popSound = request.d('FMAudio', i2419[12], i2418.popSound)
  return i2418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i2420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i2421 = data
  i2420.enabled = !!i2421[0]
  i2420.center = new pc.Vec3( i2421[1], i2421[2], i2421[3] )
  i2420.radius = i2421[4]
  i2420.height = i2421[5]
  i2420.minMoveDistance = i2421[6]
  i2420.skinWidth = i2421[7]
  i2420.enableOverlapRecovery = !!i2421[8]
  return i2420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2423 = data
  request.r(i2423[0], i2423[1], 0, i2422, 'animatorController')
  request.r(i2423[2], i2423[3], 0, i2422, 'avatar')
  i2422.updateMode = i2423[4]
  i2422.hasTransformHierarchy = !!i2423[5]
  i2422.applyRootMotion = !!i2423[6]
  var i2425 = i2423[7]
  var i2424 = []
  for(var i = 0; i < i2425.length; i += 2) {
  request.r(i2425[i + 0], i2425[i + 1], 2, i2424, '')
  }
  i2422.humanBones = i2424
  i2422.enabled = !!i2423[8]
  return i2422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2429 = data
  request.r(i2429[0], i2429[1], 0, i2428, 'sharedMesh')
  var i2431 = i2429[2]
  var i2430 = []
  for(var i = 0; i < i2431.length; i += 2) {
  request.r(i2431[i + 0], i2431[i + 1], 2, i2430, '')
  }
  i2428.bones = i2430
  i2428.updateWhenOffscreen = !!i2429[3]
  i2428.localBounds = i2429[4]
  request.r(i2429[5], i2429[6], 0, i2428, 'rootBone')
  var i2433 = i2429[7]
  var i2432 = []
  for(var i = 0; i < i2433.length; i += 1) {
    i2432.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2433[i + 0]) );
  }
  i2428.blendShapesWeights = i2432
  i2428.enabled = !!i2429[8]
  request.r(i2429[9], i2429[10], 0, i2428, 'sharedMaterial')
  var i2435 = i2429[11]
  var i2434 = []
  for(var i = 0; i < i2435.length; i += 2) {
  request.r(i2435[i + 0], i2435[i + 1], 2, i2434, '')
  }
  i2428.sharedMaterials = i2434
  i2428.receiveShadows = !!i2429[12]
  i2428.shadowCastingMode = i2429[13]
  i2428.sortingLayerID = i2429[14]
  i2428.sortingOrder = i2429[15]
  i2428.lightmapIndex = i2429[16]
  i2428.lightmapSceneIndex = i2429[17]
  i2428.lightmapScaleOffset = new pc.Vec4( i2429[18], i2429[19], i2429[20], i2429[21] )
  i2428.lightProbeUsage = i2429[22]
  i2428.reflectionProbeUsage = i2429[23]
  return i2428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2439 = data
  i2438.weight = i2439[0]
  return i2438
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i2440 = root || request.c( 'CharacterFootstep' )
  var i2441 = data
  request.r(i2441[0], i2441[1], 0, i2440, 'ecmCharacter')
  i2440.audioSource = request.d('FMAudio', i2441[2], i2440.audioSource)
  i2440.speed = i2441[3]
  return i2440
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2442 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2443 = data
  request.r(i2443[0], i2443[1], 0, i2442, 'm_FirstSelected')
  i2442.m_sendNavigationEvents = !!i2443[2]
  i2442.m_DragThreshold = i2443[3]
  return i2442
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2444 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2445 = data
  i2444.m_HorizontalAxis = i2445[0]
  i2444.m_VerticalAxis = i2445[1]
  i2444.m_SubmitButton = i2445[2]
  i2444.m_CancelButton = i2445[3]
  i2444.m_InputActionsPerSecond = i2445[4]
  i2444.m_RepeatDelay = i2445[5]
  i2444.m_ForceModuleActive = !!i2445[6]
  i2444.m_SendPointerHoverToParent = !!i2445[7]
  return i2444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2447 = data
  request.r(i2447[0], i2447[1], 0, i2446, 'clip')
  request.r(i2447[2], i2447[3], 0, i2446, 'outputAudioMixerGroup')
  i2446.playOnAwake = !!i2447[4]
  i2446.loop = !!i2447[5]
  i2446.time = i2447[6]
  i2446.volume = i2447[7]
  i2446.pitch = i2447[8]
  i2446.enabled = !!i2447[9]
  return i2446
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i2448 = root || request.c( 'PlayableAudio' )
  var i2449 = data
  request.r(i2449[0], i2449[1], 0, i2448, 'source')
  request.r(i2449[2], i2449[3], 0, i2448, 'buttonClick')
  return i2448
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2450 = root || request.c( 'LunaController' )
  var i2451 = data
  i2450.LimitTimePlay = !!i2451[0]
  i2450.TimePlay = i2451[1]
  request.r(i2451[2], i2451[3], 0, i2450, 'BGM')
  request.r(i2451[4], i2451[5], 0, i2450, 'musicSource')
  i2450.musicVolume = i2451[6]
  var i2453 = i2451[7]
  var i2452 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2453.length; i += 2) {
  request.r(i2453[i + 0], i2453[i + 1], 1, i2452, '')
  }
  i2450.CTA = i2452
  request.r(i2451[8], i2451[9], 0, i2450, 'endCard')
  request.r(i2451[10], i2451[11], 0, i2450, 'endUI')
  return i2450
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i2456 = root || request.c( 'PointerHand' )
  var i2457 = data
  request.r(i2457[0], i2457[1], 0, i2456, 'pivot')
  request.r(i2457[2], i2457[3], 0, i2456, 'visual')
  request.r(i2457[4], i2457[5], 0, i2456, 'ripple')
  i2456.height = i2457[6]
  i2456.fingerDirection = new pc.Vec2( i2457[7], i2457[8] )
  i2456.cycle = i2457[9]
  i2456.pause = i2457[10]
  i2456.liftDistance = i2457[11]
  i2456.rippleScale = i2457[12]
  i2456.appearDuration = i2457[13]
  return i2456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2459 = data
  i2458.color = new pc.Color(i2459[0], i2459[1], i2459[2], i2459[3])
  request.r(i2459[4], i2459[5], 0, i2458, 'sprite')
  i2458.flipX = !!i2459[6]
  i2458.flipY = !!i2459[7]
  i2458.drawMode = i2459[8]
  i2458.size = new pc.Vec2( i2459[9], i2459[10] )
  i2458.tileMode = i2459[11]
  i2458.adaptiveModeThreshold = i2459[12]
  i2458.maskInteraction = i2459[13]
  i2458.spriteSortPoint = i2459[14]
  i2458.enabled = !!i2459[15]
  request.r(i2459[16], i2459[17], 0, i2458, 'sharedMaterial')
  var i2461 = i2459[18]
  var i2460 = []
  for(var i = 0; i < i2461.length; i += 2) {
  request.r(i2461[i + 0], i2461[i + 1], 2, i2460, '')
  }
  i2458.sharedMaterials = i2460
  i2458.receiveShadows = !!i2459[19]
  i2458.shadowCastingMode = i2459[20]
  i2458.sortingLayerID = i2459[21]
  i2458.sortingOrder = i2459[22]
  i2458.lightmapIndex = i2459[23]
  i2458.lightmapSceneIndex = i2459[24]
  i2458.lightmapScaleOffset = new pc.Vec4( i2459[25], i2459[26], i2459[27], i2459[28] )
  i2458.lightProbeUsage = i2459[29]
  i2458.reflectionProbeUsage = i2459[30]
  return i2458
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i2462 = root || request.c( 'ShineBurst' )
  var i2463 = data
  request.r(i2463[0], i2463[1], 0, i2462, 'sprite')
  i2462.duration = i2463[2]
  i2462.startScale = i2463[3]
  i2462.endScale = i2463[4]
  return i2462
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i2464 = root || request.c( 'ScreenTransition' )
  var i2465 = data
  request.r(i2465[0], i2465[1], 0, i2464, 'overlay')
  request.r(i2465[2], i2465[3], 0, i2464, 'glow')
  request.r(i2465[4], i2465[5], 0, i2464, 'swirl')
  request.r(i2465[6], i2465[7], 0, i2464, 'swirlInner')
  request.r(i2465[8], i2465[9], 0, i2464, 'flash')
  var i2467 = i2465[10]
  var i2466 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2467.length; i += 2) {
  request.r(i2467[i + 0], i2467[i + 1], 1, i2466, '')
  }
  i2464.sparkles = i2466
  request.r(i2465[11], i2465[12], 0, i2464, 'vortex')
  var i2469 = i2465[13]
  var i2468 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2469.length; i += 2) {
  request.r(i2469[i + 0], i2469[i + 1], 1, i2468, '')
  }
  i2464.vortexArms = i2468
  i2464.coverDuration = i2465[14]
  i2464.holdDuration = i2465[15]
  i2464.revealDuration = i2465[16]
  i2464.swirlSpeed = i2465[17]
  i2464.swirlMaxScale = i2465[18]
  i2464.sparkleRadius = i2465[19]
  i2464.sparkleInnerRadius = i2465[20]
  i2464.overlayPulseColor = new pc.Color(i2465[21], i2465[22], i2465[23], i2465[24])
  i2464.vortexSpeed = i2465[25]
  i2464.sparkleSpin = i2465[26]
  request.r(i2465[27], i2465[28], 0, i2464, 'warpCamera')
  i2464.warpFov = i2465[29]
  request.r(i2465[30], i2465[31], 0, i2464, 'cameraRig')
  i2464.rollDegrees = i2465[32]
  return i2464
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i2472 = root || request.c( 'MorphHuntStory' )
  var i2473 = data
  request.r(i2473[0], i2473[1], 0, i2472, 'player')
  request.r(i2473[2], i2473[3], 0, i2472, 'look')
  i2472.openingView = new pc.Vec2( i2473[4], i2473[5] )
  request.r(i2473[6], i2473[7], 0, i2472, 'jumpPoint')
  i2472.jumpPromptRadius = i2473[8]
  request.r(i2473[9], i2473[10], 0, i2472, 'track')
  request.r(i2473[11], i2473[12], 0, i2472, 'bee')
  request.r(i2473[13], i2473[14], 0, i2472, 'storyText')
  request.r(i2473[15], i2473[16], 0, i2472, 'unlockText')
  request.r(i2473[17], i2473[18], 0, i2472, 'shine')
  i2472.challenge = i2473[19]
  return i2472
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i2474 = root || request.c( 'ControlsTutorial' )
  var i2475 = data
  request.r(i2475[0], i2475[1], 0, i2474, 'player')
  request.r(i2475[2], i2475[3], 0, i2474, 'look')
  request.r(i2475[4], i2475[5], 0, i2474, 'hand')
  request.r(i2475[6], i2475[7], 0, i2474, 'text')
  request.r(i2475[8], i2475[9], 0, i2474, 'viewFrom')
  request.r(i2475[10], i2475[11], 0, i2474, 'viewTo')
  request.r(i2475[12], i2475[13], 0, i2474, 'joystickRing')
  request.r(i2475[14], i2475[15], 0, i2474, 'jumpButton')
  i2474.viewText = i2475[16]
  i2474.moveText = i2475[17]
  i2474.jumpText = i2475[18]
  i2474.lookDegrees = i2475[19]
  i2474.moveDistance = i2475[20]
  i2474.jumps = i2475[21]
  i2474.jumpStep = !!i2475[22]
  i2474.startDelay = i2475[23]
  i2474.stepGap = i2475[24]
  i2474.swipeDuration = i2475[25]
  i2474.joystickSwipe = i2475[26]
  return i2474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2477 = data
  i2476.type = i2477[0]
  i2476.color = new pc.Color(i2477[1], i2477[2], i2477[3], i2477[4])
  i2476.cullingMask = i2477[5]
  i2476.intensity = i2477[6]
  i2476.range = i2477[7]
  i2476.spotAngle = i2477[8]
  i2476.shadows = i2477[9]
  i2476.shadowNormalBias = i2477[10]
  i2476.shadowBias = i2477[11]
  i2476.shadowStrength = i2477[12]
  i2476.shadowResolution = i2477[13]
  i2476.lightmapBakeType = i2477[14]
  i2476.renderMode = i2477[15]
  request.r(i2477[16], i2477[17], 0, i2476, 'cookie')
  i2476.cookieSize = i2477[18]
  i2476.shadowNearPlane = i2477[19]
  i2476.occlusionMaskChannel = i2477[20]
  i2476.isBaked = !!i2477[21]
  i2476.mixedLightingMode = i2477[22]
  i2476.enabled = !!i2477[23]
  return i2476
}

Deserializers["Billboard"] = function (request, data, root) {
  var i2478 = root || request.c( 'Billboard' )
  var i2479 = data
  i2478.distanceToBillborad = i2479[0]
  i2478.bobAmplitude = i2479[1]
  i2478.bobPeriod = i2479[2]
  return i2478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2481 = data
  i2480.ambientIntensity = i2481[0]
  i2480.reflectionIntensity = i2481[1]
  i2480.ambientMode = i2481[2]
  i2480.ambientLight = new pc.Color(i2481[3], i2481[4], i2481[5], i2481[6])
  i2480.ambientSkyColor = new pc.Color(i2481[7], i2481[8], i2481[9], i2481[10])
  i2480.ambientGroundColor = new pc.Color(i2481[11], i2481[12], i2481[13], i2481[14])
  i2480.ambientEquatorColor = new pc.Color(i2481[15], i2481[16], i2481[17], i2481[18])
  i2480.fogColor = new pc.Color(i2481[19], i2481[20], i2481[21], i2481[22])
  i2480.fogEndDistance = i2481[23]
  i2480.fogStartDistance = i2481[24]
  i2480.fogDensity = i2481[25]
  i2480.fog = !!i2481[26]
  request.r(i2481[27], i2481[28], 0, i2480, 'skybox')
  i2480.fogMode = i2481[29]
  var i2483 = i2481[30]
  var i2482 = []
  for(var i = 0; i < i2483.length; i += 1) {
    i2482.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2483[i + 0]) );
  }
  i2480.lightmaps = i2482
  i2480.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2481[31], i2480.lightProbes)
  i2480.lightmapsMode = i2481[32]
  i2480.mixedBakeMode = i2481[33]
  i2480.environmentLightingMode = i2481[34]
  i2480.ambientProbe = new pc.SphericalHarmonicsL2(i2481[35])
  request.r(i2481[36], i2481[37], 0, i2480, 'customReflection')
  request.r(i2481[38], i2481[39], 0, i2480, 'defaultReflection')
  i2480.defaultReflectionMode = i2481[40]
  i2480.defaultReflectionResolution = i2481[41]
  i2480.sunLightObjectId = i2481[42]
  i2480.pixelLightCount = i2481[43]
  i2480.defaultReflectionHDR = !!i2481[44]
  i2480.hasLightDataAsset = !!i2481[45]
  i2480.hasManualGenerate = !!i2481[46]
  return i2480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2487 = data
  request.r(i2487[0], i2487[1], 0, i2486, 'lightmapColor')
  request.r(i2487[2], i2487[3], 0, i2486, 'lightmapDirection')
  request.r(i2487[4], i2487[5], 0, i2486, 'shadowMask')
  return i2486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2488 = root || new UnityEngine.LightProbes()
  var i2489 = data
  return i2488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2495 = data
  var i2497 = i2495[0]
  var i2496 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2497.length; i += 1) {
    i2496.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2497[i + 0]));
  }
  i2494.ShaderCompilationErrors = i2496
  i2494.name = i2495[1]
  i2494.guid = i2495[2]
  var i2499 = i2495[3]
  var i2498 = []
  for(var i = 0; i < i2499.length; i += 1) {
    i2498.push( i2499[i + 0] );
  }
  i2494.shaderDefinedKeywords = i2498
  var i2501 = i2495[4]
  var i2500 = []
  for(var i = 0; i < i2501.length; i += 1) {
    i2500.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2501[i + 0]) );
  }
  i2494.passes = i2500
  var i2503 = i2495[5]
  var i2502 = []
  for(var i = 0; i < i2503.length; i += 1) {
    i2502.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2503[i + 0]) );
  }
  i2494.usePasses = i2502
  var i2505 = i2495[6]
  var i2504 = []
  for(var i = 0; i < i2505.length; i += 1) {
    i2504.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2505[i + 0]) );
  }
  i2494.defaultParameterValues = i2504
  request.r(i2495[7], i2495[8], 0, i2494, 'unityFallbackShader')
  i2494.readDepth = !!i2495[9]
  i2494.hasDepthOnlyPass = !!i2495[10]
  i2494.isCreatedByShaderGraph = !!i2495[11]
  i2494.disableBatching = !!i2495[12]
  i2494.compiled = !!i2495[13]
  return i2494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2509 = data
  i2508.shaderName = i2509[0]
  i2508.errorMessage = i2509[1]
  return i2508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2514 = root || new pc.UnityShaderPass()
  var i2515 = data
  i2514.id = i2515[0]
  i2514.subShaderIndex = i2515[1]
  i2514.name = i2515[2]
  i2514.passType = i2515[3]
  i2514.grabPassTextureName = i2515[4]
  i2514.usePass = !!i2515[5]
  i2514.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[6], i2514.zTest)
  i2514.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[7], i2514.zWrite)
  i2514.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[8], i2514.culling)
  i2514.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2515[9], i2514.blending)
  i2514.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2515[10], i2514.alphaBlending)
  i2514.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[11], i2514.colorWriteMask)
  i2514.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[12], i2514.offsetUnits)
  i2514.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[13], i2514.offsetFactor)
  i2514.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[14], i2514.stencilRef)
  i2514.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[15], i2514.stencilReadMask)
  i2514.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2515[16], i2514.stencilWriteMask)
  i2514.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2515[17], i2514.stencilOp)
  i2514.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2515[18], i2514.stencilOpFront)
  i2514.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2515[19], i2514.stencilOpBack)
  var i2517 = i2515[20]
  var i2516 = []
  for(var i = 0; i < i2517.length; i += 1) {
    i2516.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2517[i + 0]) );
  }
  i2514.tags = i2516
  var i2519 = i2515[21]
  var i2518 = []
  for(var i = 0; i < i2519.length; i += 1) {
    i2518.push( i2519[i + 0] );
  }
  i2514.passDefinedKeywords = i2518
  var i2521 = i2515[22]
  var i2520 = []
  for(var i = 0; i < i2521.length; i += 1) {
    i2520.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2521[i + 0]) );
  }
  i2514.passDefinedKeywordGroups = i2520
  var i2523 = i2515[23]
  var i2522 = []
  for(var i = 0; i < i2523.length; i += 1) {
    i2522.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2523[i + 0]) );
  }
  i2514.variants = i2522
  var i2525 = i2515[24]
  var i2524 = []
  for(var i = 0; i < i2525.length; i += 1) {
    i2524.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2525[i + 0]) );
  }
  i2514.excludedVariants = i2524
  i2514.hasDepthReader = !!i2515[25]
  return i2514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2527 = data
  i2526.val = i2527[0]
  i2526.name = i2527[1]
  return i2526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2529 = data
  i2528.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2529[0], i2528.src)
  i2528.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2529[1], i2528.dst)
  i2528.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2529[2], i2528.op)
  return i2528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2531 = data
  i2530.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2531[0], i2530.pass)
  i2530.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2531[1], i2530.fail)
  i2530.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2531[2], i2530.zFail)
  i2530.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2531[3], i2530.comp)
  return i2530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2534 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2535 = data
  i2534.name = i2535[0]
  i2534.value = i2535[1]
  return i2534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2539 = data
  var i2541 = i2539[0]
  var i2540 = []
  for(var i = 0; i < i2541.length; i += 1) {
    i2540.push( i2541[i + 0] );
  }
  i2538.keywords = i2540
  i2538.hasDiscard = !!i2539[1]
  return i2538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2545 = data
  i2544.passId = i2545[0]
  i2544.subShaderIndex = i2545[1]
  var i2547 = i2545[2]
  var i2546 = []
  for(var i = 0; i < i2547.length; i += 1) {
    i2546.push( i2547[i + 0] );
  }
  i2544.keywords = i2546
  i2544.vertexProgram = i2545[3]
  i2544.fragmentProgram = i2545[4]
  i2544.exportedForWebGl2 = !!i2545[5]
  i2544.readDepth = !!i2545[6]
  return i2544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2551 = data
  request.r(i2551[0], i2551[1], 0, i2550, 'shader')
  i2550.pass = i2551[2]
  return i2550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2555 = data
  i2554.name = i2555[0]
  i2554.type = i2555[1]
  i2554.value = new pc.Vec4( i2555[2], i2555[3], i2555[4], i2555[5] )
  i2554.textureValue = i2555[6]
  i2554.shaderPropertyFlag = i2555[7]
  return i2554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2557 = data
  i2556.name = i2557[0]
  request.r(i2557[1], i2557[2], 0, i2556, 'texture')
  i2556.aabb = i2557[3]
  i2556.vertices = i2557[4]
  i2556.triangles = i2557[5]
  i2556.textureRect = UnityEngine.Rect.MinMaxRect(i2557[6], i2557[7], i2557[8], i2557[9])
  i2556.packedRect = UnityEngine.Rect.MinMaxRect(i2557[10], i2557[11], i2557[12], i2557[13])
  i2556.border = new pc.Vec4( i2557[14], i2557[15], i2557[16], i2557[17] )
  i2556.transparency = i2557[18]
  i2556.bounds = i2557[19]
  i2556.pixelsPerUnit = i2557[20]
  i2556.textureWidth = i2557[21]
  i2556.textureHeight = i2557[22]
  i2556.nativeSize = new pc.Vec2( i2557[23], i2557[24] )
  i2556.pivot = new pc.Vec2( i2557[25], i2557[26] )
  i2556.textureRectOffset = new pc.Vec2( i2557[27], i2557[28] )
  return i2556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2559 = data
  i2558.name = i2559[0]
  return i2558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2561 = data
  i2560.name = i2561[0]
  i2560.wrapMode = i2561[1]
  i2560.isLooping = !!i2561[2]
  i2560.length = i2561[3]
  var i2563 = i2561[4]
  var i2562 = []
  for(var i = 0; i < i2563.length; i += 1) {
    i2562.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2563[i + 0]) );
  }
  i2560.curves = i2562
  var i2565 = i2561[5]
  var i2564 = []
  for(var i = 0; i < i2565.length; i += 1) {
    i2564.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2565[i + 0]) );
  }
  i2560.events = i2564
  i2560.halfPrecision = !!i2561[6]
  i2560._frameRate = i2561[7]
  i2560.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2561[8], i2560.localBounds)
  i2560.hasMuscleCurves = !!i2561[9]
  var i2567 = i2561[10]
  var i2566 = []
  for(var i = 0; i < i2567.length; i += 1) {
    i2566.push( i2567[i + 0] );
  }
  i2560.clipMuscleConstant = i2566
  i2560.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2561[11], i2560.clipBindingConstant)
  return i2560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2571 = data
  i2570.path = i2571[0]
  i2570.hash = i2571[1]
  i2570.componentType = i2571[2]
  i2570.property = i2571[3]
  i2570.keys = i2571[4]
  var i2573 = i2571[5]
  var i2572 = []
  for(var i = 0; i < i2573.length; i += 1) {
    i2572.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2573[i + 0]) );
  }
  i2570.objectReferenceKeys = i2572
  return i2570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2577 = data
  i2576.time = i2577[0]
  request.r(i2577[1], i2577[2], 0, i2576, 'value')
  return i2576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2581 = data
  i2580.functionName = i2581[0]
  i2580.floatParameter = i2581[1]
  i2580.intParameter = i2581[2]
  i2580.stringParameter = i2581[3]
  request.r(i2581[4], i2581[5], 0, i2580, 'objectReferenceParameter')
  i2580.time = i2581[6]
  return i2580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2583 = data
  i2582.center = new pc.Vec3( i2583[0], i2583[1], i2583[2] )
  i2582.extends = new pc.Vec3( i2583[3], i2583[4], i2583[5] )
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2587 = data
  var i2589 = i2587[0]
  var i2588 = []
  for(var i = 0; i < i2589.length; i += 1) {
    i2588.push( i2589[i + 0] );
  }
  i2586.genericBindings = i2588
  var i2591 = i2587[1]
  var i2590 = []
  for(var i = 0; i < i2591.length; i += 1) {
    i2590.push( i2591[i + 0] );
  }
  i2586.pptrCurveMapping = i2590
  return i2586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2593 = data
  i2592.name = i2593[0]
  var i2595 = i2593[1]
  var i2594 = []
  for(var i = 0; i < i2595.length; i += 1) {
    i2594.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2595[i + 0]) );
  }
  i2592.layers = i2594
  var i2597 = i2593[2]
  var i2596 = []
  for(var i = 0; i < i2597.length; i += 1) {
    i2596.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2597[i + 0]) );
  }
  i2592.parameters = i2596
  i2592.animationClips = i2593[3]
  i2592.avatarUnsupported = i2593[4]
  return i2592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2601 = data
  i2600.name = i2601[0]
  i2600.defaultWeight = i2601[1]
  i2600.blendingMode = i2601[2]
  i2600.avatarMask = i2601[3]
  i2600.syncedLayerIndex = i2601[4]
  i2600.syncedLayerAffectsTiming = !!i2601[5]
  i2600.syncedLayers = i2601[6]
  i2600.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2601[7], i2600.stateMachine)
  return i2600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2603 = data
  i2602.id = i2603[0]
  i2602.name = i2603[1]
  i2602.path = i2603[2]
  var i2605 = i2603[3]
  var i2604 = []
  for(var i = 0; i < i2605.length; i += 1) {
    i2604.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2605[i + 0]) );
  }
  i2602.states = i2604
  var i2607 = i2603[4]
  var i2606 = []
  for(var i = 0; i < i2607.length; i += 1) {
    i2606.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2607[i + 0]) );
  }
  i2602.machines = i2606
  var i2609 = i2603[5]
  var i2608 = []
  for(var i = 0; i < i2609.length; i += 1) {
    i2608.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2609[i + 0]) );
  }
  i2602.entryStateTransitions = i2608
  var i2611 = i2603[6]
  var i2610 = []
  for(var i = 0; i < i2611.length; i += 1) {
    i2610.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2611[i + 0]) );
  }
  i2602.exitStateTransitions = i2610
  var i2613 = i2603[7]
  var i2612 = []
  for(var i = 0; i < i2613.length; i += 1) {
    i2612.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2613[i + 0]) );
  }
  i2602.anyStateTransitions = i2612
  i2602.defaultStateId = i2603[8]
  return i2602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2617 = data
  i2616.id = i2617[0]
  i2616.name = i2617[1]
  i2616.cycleOffset = i2617[2]
  i2616.cycleOffsetParameter = i2617[3]
  i2616.cycleOffsetParameterActive = !!i2617[4]
  i2616.mirror = !!i2617[5]
  i2616.mirrorParameter = i2617[6]
  i2616.mirrorParameterActive = !!i2617[7]
  i2616.motionId = i2617[8]
  i2616.nameHash = i2617[9]
  i2616.fullPathHash = i2617[10]
  i2616.speed = i2617[11]
  i2616.speedParameter = i2617[12]
  i2616.speedParameterActive = !!i2617[13]
  i2616.tag = i2617[14]
  i2616.tagHash = i2617[15]
  i2616.writeDefaultValues = !!i2617[16]
  var i2619 = i2617[17]
  var i2618 = []
  for(var i = 0; i < i2619.length; i += 2) {
  request.r(i2619[i + 0], i2619[i + 1], 2, i2618, '')
  }
  i2616.behaviours = i2618
  var i2621 = i2617[18]
  var i2620 = []
  for(var i = 0; i < i2621.length; i += 1) {
    i2620.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2621[i + 0]) );
  }
  i2616.transitions = i2620
  return i2616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2627 = data
  i2626.fullPath = i2627[0]
  i2626.canTransitionToSelf = !!i2627[1]
  i2626.duration = i2627[2]
  i2626.exitTime = i2627[3]
  i2626.hasExitTime = !!i2627[4]
  i2626.hasFixedDuration = !!i2627[5]
  i2626.interruptionSource = i2627[6]
  i2626.offset = i2627[7]
  i2626.orderedInterruption = !!i2627[8]
  i2626.destinationStateId = i2627[9]
  i2626.isExit = !!i2627[10]
  i2626.mute = !!i2627[11]
  i2626.solo = !!i2627[12]
  var i2629 = i2627[13]
  var i2628 = []
  for(var i = 0; i < i2629.length; i += 1) {
    i2628.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2629[i + 0]) );
  }
  i2626.conditions = i2628
  return i2626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2633 = data
  i2632.mode = i2633[0]
  i2632.parameter = i2633[1]
  i2632.threshold = i2633[2]
  return i2632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2639 = data
  i2638.destinationStateId = i2639[0]
  i2638.isExit = !!i2639[1]
  i2638.mute = !!i2639[2]
  i2638.solo = !!i2639[3]
  var i2641 = i2639[4]
  var i2640 = []
  for(var i = 0; i < i2641.length; i += 1) {
    i2640.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2641[i + 0]) );
  }
  i2638.conditions = i2640
  return i2638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2645 = data
  i2644.defaultBool = !!i2645[0]
  i2644.defaultFloat = i2645[1]
  i2644.defaultInt = i2645[2]
  i2644.name = i2645[3]
  i2644.nameHash = i2645[4]
  i2644.type = i2645[5]
  return i2644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2647 = data
  i2646.name = i2647[0]
  i2646.bytes64 = i2647[1]
  i2646.data = i2647[2]
  return i2646
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2648 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2649 = data
  i2648.normalStyle = i2649[0]
  i2648.normalSpacingOffset = i2649[1]
  i2648.boldStyle = i2649[2]
  i2648.boldSpacing = i2649[3]
  i2648.italicStyle = i2649[4]
  i2648.tabSize = i2649[5]
  request.r(i2649[6], i2649[7], 0, i2648, 'atlas')
  i2648.m_SourceFontFileGUID = i2649[8]
  i2648.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2649[9], i2648.m_CreationSettings)
  request.r(i2649[10], i2649[11], 0, i2648, 'm_SourceFontFile')
  i2648.m_SourceFontFilePath = i2649[12]
  i2648.m_AtlasPopulationMode = i2649[13]
  i2648.InternalDynamicOS = !!i2649[14]
  var i2651 = i2649[15]
  var i2650 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2651.length; i += 1) {
    i2650.add(request.d('UnityEngine.TextCore.Glyph', i2651[i + 0]));
  }
  i2648.m_GlyphTable = i2650
  var i2653 = i2649[16]
  var i2652 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2653.length; i += 1) {
    i2652.add(request.d('TMPro.TMP_Character', i2653[i + 0]));
  }
  i2648.m_CharacterTable = i2652
  var i2655 = i2649[17]
  var i2654 = []
  for(var i = 0; i < i2655.length; i += 2) {
  request.r(i2655[i + 0], i2655[i + 1], 2, i2654, '')
  }
  i2648.m_AtlasTextures = i2654
  i2648.m_AtlasTextureIndex = i2649[18]
  i2648.m_IsMultiAtlasTexturesEnabled = !!i2649[19]
  i2648.m_GetFontFeatures = !!i2649[20]
  i2648.m_ClearDynamicDataOnBuild = !!i2649[21]
  i2648.m_AtlasWidth = i2649[22]
  i2648.m_AtlasHeight = i2649[23]
  i2648.m_AtlasPadding = i2649[24]
  i2648.m_AtlasRenderMode = i2649[25]
  var i2657 = i2649[26]
  var i2656 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2657.length; i += 1) {
    i2656.add(request.d('UnityEngine.TextCore.GlyphRect', i2657[i + 0]));
  }
  i2648.m_UsedGlyphRects = i2656
  var i2659 = i2649[27]
  var i2658 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2659.length; i += 1) {
    i2658.add(request.d('UnityEngine.TextCore.GlyphRect', i2659[i + 0]));
  }
  i2648.m_FreeGlyphRects = i2658
  i2648.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2649[28], i2648.m_FontFeatureTable)
  i2648.m_ShouldReimportFontFeatures = !!i2649[29]
  var i2661 = i2649[30]
  var i2660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2661.length; i += 2) {
  request.r(i2661[i + 0], i2661[i + 1], 1, i2660, '')
  }
  i2648.m_FallbackFontAssetTable = i2660
  var i2663 = i2649[31]
  var i2662 = []
  for(var i = 0; i < i2663.length; i += 1) {
    i2662.push( request.d('TMPro.TMP_FontWeightPair', i2663[i + 0]) );
  }
  i2648.m_FontWeightTable = i2662
  var i2665 = i2649[32]
  var i2664 = []
  for(var i = 0; i < i2665.length; i += 1) {
    i2664.push( request.d('TMPro.TMP_FontWeightPair', i2665[i + 0]) );
  }
  i2648.fontWeights = i2664
  i2648.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2649[33], i2648.m_fontInfo)
  var i2667 = i2649[34]
  var i2666 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2667.length; i += 1) {
    i2666.add(request.d('TMPro.TMP_Glyph', i2667[i + 0]));
  }
  i2648.m_glyphInfoList = i2666
  i2648.m_KerningTable = request.d('TMPro.KerningTable', i2649[35], i2648.m_KerningTable)
  var i2669 = i2649[36]
  var i2668 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2669.length; i += 2) {
  request.r(i2669[i + 0], i2669[i + 1], 1, i2668, '')
  }
  i2648.fallbackFontAssets = i2668
  i2648.m_Version = i2649[37]
  i2648.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2649[38], i2648.m_FaceInfo)
  request.r(i2649[39], i2649[40], 0, i2648, 'm_Material')
  return i2648
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2670 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2671 = data
  i2670.sourceFontFileName = i2671[0]
  i2670.sourceFontFileGUID = i2671[1]
  i2670.faceIndex = i2671[2]
  i2670.pointSizeSamplingMode = i2671[3]
  i2670.pointSize = i2671[4]
  i2670.padding = i2671[5]
  i2670.paddingMode = i2671[6]
  i2670.packingMode = i2671[7]
  i2670.atlasWidth = i2671[8]
  i2670.atlasHeight = i2671[9]
  i2670.characterSetSelectionMode = i2671[10]
  i2670.characterSequence = i2671[11]
  i2670.referencedFontAssetGUID = i2671[12]
  i2670.referencedTextAssetGUID = i2671[13]
  i2670.fontStyle = i2671[14]
  i2670.fontStyleModifier = i2671[15]
  i2670.renderMode = i2671[16]
  i2670.includeFontFeatures = !!i2671[17]
  return i2670
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2674 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2675 = data
  i2674.m_Index = i2675[0]
  i2674.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2675[1], i2674.m_Metrics)
  i2674.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2675[2], i2674.m_GlyphRect)
  i2674.m_Scale = i2675[3]
  i2674.m_AtlasIndex = i2675[4]
  i2674.m_ClassDefinitionType = i2675[5]
  return i2674
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2676 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2677 = data
  i2676.m_Width = i2677[0]
  i2676.m_Height = i2677[1]
  i2676.m_HorizontalBearingX = i2677[2]
  i2676.m_HorizontalBearingY = i2677[3]
  i2676.m_HorizontalAdvance = i2677[4]
  return i2676
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2678 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2679 = data
  i2678.m_X = i2679[0]
  i2678.m_Y = i2679[1]
  i2678.m_Width = i2679[2]
  i2678.m_Height = i2679[3]
  return i2678
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2682 = root || request.c( 'TMPro.TMP_Character' )
  var i2683 = data
  i2682.m_ElementType = i2683[0]
  i2682.m_Unicode = i2683[1]
  i2682.m_GlyphIndex = i2683[2]
  i2682.m_Scale = i2683[3]
  return i2682
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2688 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2689 = data
  var i2691 = i2689[0]
  var i2690 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2691.length; i += 1) {
    i2690.add(request.d('TMPro.MultipleSubstitutionRecord', i2691[i + 0]));
  }
  i2688.m_MultipleSubstitutionRecords = i2690
  var i2693 = i2689[1]
  var i2692 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2693.length; i += 1) {
    i2692.add(request.d('TMPro.LigatureSubstitutionRecord', i2693[i + 0]));
  }
  i2688.m_LigatureSubstitutionRecords = i2692
  var i2695 = i2689[2]
  var i2694 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2695.length; i += 1) {
    i2694.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2695[i + 0]));
  }
  i2688.m_GlyphPairAdjustmentRecords = i2694
  var i2697 = i2689[3]
  var i2696 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2697.length; i += 1) {
    i2696.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2697[i + 0]));
  }
  i2688.m_MarkToBaseAdjustmentRecords = i2696
  var i2699 = i2689[4]
  var i2698 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2699.length; i += 1) {
    i2698.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2699[i + 0]));
  }
  i2688.m_MarkToMarkAdjustmentRecords = i2698
  return i2688
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2702 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2703 = data
  i2702.m_TargetGlyphID = i2703[0]
  i2702.m_SubstituteGlyphIDs = i2703[1]
  return i2702
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2706 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2707 = data
  i2706.m_ComponentGlyphIDs = i2707[0]
  i2706.m_LigatureGlyphID = i2707[1]
  return i2706
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2710 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2711 = data
  i2710.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2711[0], i2710.m_FirstAdjustmentRecord)
  i2710.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2711[1], i2710.m_SecondAdjustmentRecord)
  i2710.m_FeatureLookupFlags = i2711[2]
  return i2710
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2712 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2713 = data
  i2712.m_GlyphIndex = i2713[0]
  i2712.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2713[1], i2712.m_GlyphValueRecord)
  return i2712
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2714 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2715 = data
  i2714.m_XPlacement = i2715[0]
  i2714.m_YPlacement = i2715[1]
  i2714.m_XAdvance = i2715[2]
  i2714.m_YAdvance = i2715[3]
  return i2714
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2718 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2719 = data
  i2718.m_BaseGlyphID = i2719[0]
  i2718.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2719[1], i2718.m_BaseGlyphAnchorPoint)
  i2718.m_MarkGlyphID = i2719[2]
  i2718.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2719[3], i2718.m_MarkPositionAdjustment)
  return i2718
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2720 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2721 = data
  i2720.m_XCoordinate = i2721[0]
  i2720.m_YCoordinate = i2721[1]
  return i2720
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2722 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2723 = data
  i2722.m_XPositionAdjustment = i2723[0]
  i2722.m_YPositionAdjustment = i2723[1]
  return i2722
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2726 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2727 = data
  i2726.m_BaseMarkGlyphID = i2727[0]
  i2726.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2727[1], i2726.m_BaseMarkGlyphAnchorPoint)
  i2726.m_CombiningMarkGlyphID = i2727[2]
  i2726.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2727[3], i2726.m_CombiningMarkPositionAdjustment)
  return i2726
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2732 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2733 = data
  request.r(i2733[0], i2733[1], 0, i2732, 'regularTypeface')
  request.r(i2733[2], i2733[3], 0, i2732, 'italicTypeface')
  return i2732
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2734 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2735 = data
  i2734.Name = i2735[0]
  i2734.PointSize = i2735[1]
  i2734.Scale = i2735[2]
  i2734.CharacterCount = i2735[3]
  i2734.LineHeight = i2735[4]
  i2734.Baseline = i2735[5]
  i2734.Ascender = i2735[6]
  i2734.CapHeight = i2735[7]
  i2734.Descender = i2735[8]
  i2734.CenterLine = i2735[9]
  i2734.SuperscriptOffset = i2735[10]
  i2734.SubscriptOffset = i2735[11]
  i2734.SubSize = i2735[12]
  i2734.Underline = i2735[13]
  i2734.UnderlineThickness = i2735[14]
  i2734.strikethrough = i2735[15]
  i2734.strikethroughThickness = i2735[16]
  i2734.TabWidth = i2735[17]
  i2734.Padding = i2735[18]
  i2734.AtlasWidth = i2735[19]
  i2734.AtlasHeight = i2735[20]
  return i2734
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2738 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2739 = data
  i2738.id = i2739[0]
  i2738.x = i2739[1]
  i2738.y = i2739[2]
  i2738.width = i2739[3]
  i2738.height = i2739[4]
  i2738.xOffset = i2739[5]
  i2738.yOffset = i2739[6]
  i2738.xAdvance = i2739[7]
  i2738.scale = i2739[8]
  return i2738
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2740 = root || request.c( 'TMPro.KerningTable' )
  var i2741 = data
  var i2743 = i2741[0]
  var i2742 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2743.length; i += 1) {
    i2742.add(request.d('TMPro.KerningPair', i2743[i + 0]));
  }
  i2740.kerningPairs = i2742
  return i2740
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2746 = root || request.c( 'TMPro.KerningPair' )
  var i2747 = data
  i2746.xOffset = i2747[0]
  i2746.m_FirstGlyph = i2747[1]
  i2746.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2747[2], i2746.m_FirstGlyphAdjustments)
  i2746.m_SecondGlyph = i2747[3]
  i2746.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2747[4], i2746.m_SecondGlyphAdjustments)
  i2746.m_IgnoreSpacingAdjustments = !!i2747[5]
  return i2746
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2748 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2749 = data
  i2748.m_FaceIndex = i2749[0]
  i2748.m_FamilyName = i2749[1]
  i2748.m_StyleName = i2749[2]
  i2748.m_PointSize = i2749[3]
  i2748.m_Scale = i2749[4]
  i2748.m_UnitsPerEM = i2749[5]
  i2748.m_LineHeight = i2749[6]
  i2748.m_AscentLine = i2749[7]
  i2748.m_CapLine = i2749[8]
  i2748.m_MeanLine = i2749[9]
  i2748.m_Baseline = i2749[10]
  i2748.m_DescentLine = i2749[11]
  i2748.m_SuperscriptOffset = i2749[12]
  i2748.m_SuperscriptSize = i2749[13]
  i2748.m_SubscriptOffset = i2749[14]
  i2748.m_SubscriptSize = i2749[15]
  i2748.m_UnderlineOffset = i2749[16]
  i2748.m_UnderlineThickness = i2749[17]
  i2748.m_StrikethroughOffset = i2749[18]
  i2748.m_StrikethroughThickness = i2749[19]
  i2748.m_TabWidth = i2749[20]
  return i2748
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i2750 = root || request.c( 'PlayerSO' )
  var i2751 = data
  i2750.maxSpeed = i2751[0]
  i2750.jumpImpulse = i2751[1]
  return i2750
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i2752 = root || request.c( 'FindMonsterDatabase' )
  var i2753 = data
  var i2755 = i2753[0]
  var i2754 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i2755.length; i += 2) {
  request.r(i2755[i + 0], i2755[i + 1], 1, i2754, '')
  }
  i2752.database = i2754
  return i2752
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i2758 = root || request.c( 'MonsterSO' )
  var i2759 = data
  i2758.id = i2759[0]
  i2758.displayName = i2759[1]
  request.r(i2759[2], i2759[3], 0, i2758, 'icon')
  request.r(i2759[4], i2759[5], 0, i2758, 'prefab')
  return i2758
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2760 = root || request.c( 'TMPro.TMP_Settings' )
  var i2761 = data
  i2760.assetVersion = i2761[0]
  i2760.m_TextWrappingMode = i2761[1]
  i2760.m_enableKerning = !!i2761[2]
  var i2763 = i2761[3]
  var i2762 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2763.length; i += 1) {
    i2762.add(i2763[i + 0]);
  }
  i2760.m_ActiveFontFeatures = i2762
  i2760.m_enableExtraPadding = !!i2761[4]
  i2760.m_enableTintAllSprites = !!i2761[5]
  i2760.m_enableParseEscapeCharacters = !!i2761[6]
  i2760.m_EnableRaycastTarget = !!i2761[7]
  i2760.m_GetFontFeaturesAtRuntime = !!i2761[8]
  i2760.m_missingGlyphCharacter = i2761[9]
  i2760.m_ClearDynamicDataOnBuild = !!i2761[10]
  i2760.m_warningsDisabled = !!i2761[11]
  request.r(i2761[12], i2761[13], 0, i2760, 'm_defaultFontAsset')
  i2760.m_defaultFontAssetPath = i2761[14]
  i2760.m_defaultFontSize = i2761[15]
  i2760.m_defaultAutoSizeMinRatio = i2761[16]
  i2760.m_defaultAutoSizeMaxRatio = i2761[17]
  i2760.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2761[18], i2761[19] )
  i2760.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2761[20], i2761[21] )
  i2760.m_autoSizeTextContainer = !!i2761[22]
  i2760.m_IsTextObjectScaleStatic = !!i2761[23]
  var i2765 = i2761[24]
  var i2764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2765.length; i += 2) {
  request.r(i2765[i + 0], i2765[i + 1], 1, i2764, '')
  }
  i2760.m_fallbackFontAssets = i2764
  i2760.m_matchMaterialPreset = !!i2761[25]
  i2760.m_HideSubTextObjects = !!i2761[26]
  request.r(i2761[27], i2761[28], 0, i2760, 'm_defaultSpriteAsset')
  i2760.m_defaultSpriteAssetPath = i2761[29]
  i2760.m_enableEmojiSupport = !!i2761[30]
  i2760.m_MissingCharacterSpriteUnicode = i2761[31]
  var i2767 = i2761[32]
  var i2766 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2767.length; i += 2) {
  request.r(i2767[i + 0], i2767[i + 1], 1, i2766, '')
  }
  i2760.m_EmojiFallbackTextAssets = i2766
  i2760.m_defaultColorGradientPresetsPath = i2761[33]
  request.r(i2761[34], i2761[35], 0, i2760, 'm_defaultStyleSheet')
  i2760.m_StyleSheetsResourcePath = i2761[36]
  request.r(i2761[37], i2761[38], 0, i2760, 'm_leadingCharacters')
  request.r(i2761[39], i2761[40], 0, i2760, 'm_followingCharacters')
  i2760.m_UseModernHangulLineBreakingRules = !!i2761[41]
  return i2760
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2770 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2771 = data
  request.r(i2771[0], i2771[1], 0, i2770, 'spriteSheet')
  var i2773 = i2771[2]
  var i2772 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2773.length; i += 1) {
    i2772.add(request.d('TMPro.TMP_Sprite', i2773[i + 0]));
  }
  i2770.spriteInfoList = i2772
  var i2775 = i2771[3]
  var i2774 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2775.length; i += 2) {
  request.r(i2775[i + 0], i2775[i + 1], 1, i2774, '')
  }
  i2770.fallbackSpriteAssets = i2774
  var i2777 = i2771[4]
  var i2776 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2777.length; i += 1) {
    i2776.add(request.d('TMPro.TMP_SpriteCharacter', i2777[i + 0]));
  }
  i2770.m_SpriteCharacterTable = i2776
  var i2779 = i2771[5]
  var i2778 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2779.length; i += 1) {
    i2778.add(request.d('TMPro.TMP_SpriteGlyph', i2779[i + 0]));
  }
  i2770.m_GlyphTable = i2778
  i2770.m_Version = i2771[6]
  i2770.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2771[7], i2770.m_FaceInfo)
  request.r(i2771[8], i2771[9], 0, i2770, 'm_Material')
  return i2770
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2782 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2783 = data
  i2782.name = i2783[0]
  i2782.hashCode = i2783[1]
  i2782.unicode = i2783[2]
  i2782.pivot = new pc.Vec2( i2783[3], i2783[4] )
  request.r(i2783[5], i2783[6], 0, i2782, 'sprite')
  i2782.id = i2783[7]
  i2782.x = i2783[8]
  i2782.y = i2783[9]
  i2782.width = i2783[10]
  i2782.height = i2783[11]
  i2782.xOffset = i2783[12]
  i2782.yOffset = i2783[13]
  i2782.xAdvance = i2783[14]
  i2782.scale = i2783[15]
  return i2782
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2788 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2789 = data
  i2788.m_Name = i2789[0]
  i2788.m_ElementType = i2789[1]
  i2788.m_Unicode = i2789[2]
  i2788.m_GlyphIndex = i2789[3]
  i2788.m_Scale = i2789[4]
  return i2788
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2792 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2793 = data
  request.r(i2793[0], i2793[1], 0, i2792, 'sprite')
  i2792.m_Index = i2793[2]
  i2792.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2793[3], i2792.m_Metrics)
  i2792.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2793[4], i2792.m_GlyphRect)
  i2792.m_Scale = i2793[5]
  i2792.m_AtlasIndex = i2793[6]
  i2792.m_ClassDefinitionType = i2793[7]
  return i2792
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2794 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2795 = data
  var i2797 = i2795[0]
  var i2796 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2797.length; i += 1) {
    i2796.add(request.d('TMPro.TMP_Style', i2797[i + 0]));
  }
  i2794.m_StyleList = i2796
  return i2794
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2800 = root || request.c( 'TMPro.TMP_Style' )
  var i2801 = data
  i2800.m_Name = i2801[0]
  i2800.m_HashCode = i2801[1]
  i2800.m_OpeningDefinition = i2801[2]
  i2800.m_ClosingDefinition = i2801[3]
  i2800.m_OpeningTagArray = i2801[4]
  i2800.m_ClosingTagArray = i2801[5]
  return i2800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2803 = data
  var i2805 = i2803[0]
  var i2804 = []
  for(var i = 0; i < i2805.length; i += 1) {
    i2804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2805[i + 0]) );
  }
  i2802.files = i2804
  i2802.componentToPrefabIds = i2803[1]
  return i2802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2809 = data
  i2808.path = i2809[0]
  request.r(i2809[1], i2809[2], 0, i2808, 'unityObject')
  return i2808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2811 = data
  var i2813 = i2811[0]
  var i2812 = []
  for(var i = 0; i < i2813.length; i += 1) {
    i2812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2813[i + 0]) );
  }
  i2810.scriptsExecutionOrder = i2812
  var i2815 = i2811[1]
  var i2814 = []
  for(var i = 0; i < i2815.length; i += 1) {
    i2814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2815[i + 0]) );
  }
  i2810.sortingLayers = i2814
  var i2817 = i2811[2]
  var i2816 = []
  for(var i = 0; i < i2817.length; i += 1) {
    i2816.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2817[i + 0]) );
  }
  i2810.cullingLayers = i2816
  i2810.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2811[3], i2810.timeSettings)
  i2810.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2811[4], i2810.physicsSettings)
  i2810.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2811[5], i2810.physics2DSettings)
  i2810.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2811[6], i2810.qualitySettings)
  i2810.enableRealtimeShadows = !!i2811[7]
  i2810.enableAutoInstancing = !!i2811[8]
  i2810.enableStaticBatching = !!i2811[9]
  i2810.enableDynamicBatching = !!i2811[10]
  i2810.usePreservativeDynamicBatching = !!i2811[11]
  i2810.lightmapEncodingQuality = i2811[12]
  i2810.desiredColorSpace = i2811[13]
  var i2819 = i2811[14]
  var i2818 = []
  for(var i = 0; i < i2819.length; i += 1) {
    i2818.push( i2819[i + 0] );
  }
  i2810.allTags = i2818
  return i2810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2823 = data
  i2822.name = i2823[0]
  i2822.value = i2823[1]
  return i2822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2827 = data
  i2826.id = i2827[0]
  i2826.name = i2827[1]
  i2826.value = i2827[2]
  return i2826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2831 = data
  i2830.id = i2831[0]
  i2830.name = i2831[1]
  return i2830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2833 = data
  i2832.fixedDeltaTime = i2833[0]
  i2832.maximumDeltaTime = i2833[1]
  i2832.timeScale = i2833[2]
  i2832.maximumParticleTimestep = i2833[3]
  return i2832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2835 = data
  i2834.gravity = new pc.Vec3( i2835[0], i2835[1], i2835[2] )
  i2834.defaultSolverIterations = i2835[3]
  i2834.bounceThreshold = i2835[4]
  i2834.autoSyncTransforms = !!i2835[5]
  i2834.autoSimulation = !!i2835[6]
  var i2837 = i2835[7]
  var i2836 = []
  for(var i = 0; i < i2837.length; i += 1) {
    i2836.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2837[i + 0]) );
  }
  i2834.collisionMatrix = i2836
  return i2834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2841 = data
  i2840.enabled = !!i2841[0]
  i2840.layerId = i2841[1]
  i2840.otherLayerId = i2841[2]
  return i2840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2843 = data
  request.r(i2843[0], i2843[1], 0, i2842, 'material')
  i2842.gravity = new pc.Vec2( i2843[2], i2843[3] )
  i2842.positionIterations = i2843[4]
  i2842.velocityIterations = i2843[5]
  i2842.velocityThreshold = i2843[6]
  i2842.maxLinearCorrection = i2843[7]
  i2842.maxAngularCorrection = i2843[8]
  i2842.maxTranslationSpeed = i2843[9]
  i2842.maxRotationSpeed = i2843[10]
  i2842.baumgarteScale = i2843[11]
  i2842.baumgarteTOIScale = i2843[12]
  i2842.timeToSleep = i2843[13]
  i2842.linearSleepTolerance = i2843[14]
  i2842.angularSleepTolerance = i2843[15]
  i2842.defaultContactOffset = i2843[16]
  i2842.autoSimulation = !!i2843[17]
  i2842.queriesHitTriggers = !!i2843[18]
  i2842.queriesStartInColliders = !!i2843[19]
  i2842.callbacksOnDisable = !!i2843[20]
  i2842.reuseCollisionCallbacks = !!i2843[21]
  i2842.autoSyncTransforms = !!i2843[22]
  var i2845 = i2843[23]
  var i2844 = []
  for(var i = 0; i < i2845.length; i += 1) {
    i2844.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2845[i + 0]) );
  }
  i2842.collisionMatrix = i2844
  return i2842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2849 = data
  i2848.enabled = !!i2849[0]
  i2848.layerId = i2849[1]
  i2848.otherLayerId = i2849[2]
  return i2848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2851 = data
  var i2853 = i2851[0]
  var i2852 = []
  for(var i = 0; i < i2853.length; i += 1) {
    i2852.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2853[i + 0]) );
  }
  i2850.qualityLevels = i2852
  var i2855 = i2851[1]
  var i2854 = []
  for(var i = 0; i < i2855.length; i += 1) {
    i2854.push( i2855[i + 0] );
  }
  i2850.names = i2854
  i2850.shadows = i2851[2]
  i2850.anisotropicFiltering = i2851[3]
  i2850.antiAliasing = i2851[4]
  i2850.lodBias = i2851[5]
  i2850.shadowCascades = i2851[6]
  i2850.shadowDistance = i2851[7]
  i2850.shadowmaskMode = i2851[8]
  i2850.shadowProjection = i2851[9]
  i2850.shadowResolution = i2851[10]
  i2850.softParticles = !!i2851[11]
  i2850.softVegetation = !!i2851[12]
  i2850.activeColorSpace = i2851[13]
  i2850.desiredColorSpace = i2851[14]
  i2850.masterTextureLimit = i2851[15]
  i2850.maxQueuedFrames = i2851[16]
  i2850.particleRaycastBudget = i2851[17]
  i2850.pixelLightCount = i2851[18]
  i2850.realtimeReflectionProbes = !!i2851[19]
  i2850.shadowCascade2Split = i2851[20]
  i2850.shadowCascade4Split = new pc.Vec3( i2851[21], i2851[22], i2851[23] )
  i2850.streamingMipmapsActive = !!i2851[24]
  i2850.vSyncCount = i2851[25]
  i2850.asyncUploadBufferSize = i2851[26]
  i2850.asyncUploadTimeSlice = i2851[27]
  i2850.billboardsFaceCameraPosition = !!i2851[28]
  i2850.shadowNearPlaneOffset = i2851[29]
  i2850.streamingMipmapsMemoryBudget = i2851[30]
  i2850.maximumLODLevel = i2851[31]
  i2850.streamingMipmapsAddAllCameras = !!i2851[32]
  i2850.streamingMipmapsMaxLevelReduction = i2851[33]
  i2850.streamingMipmapsRenderersPerFrame = i2851[34]
  i2850.resolutionScalingFixedDPIFactor = i2851[35]
  i2850.streamingMipmapsMaxFileIORequests = i2851[36]
  i2850.currentQualityLevel = i2851[37]
  return i2850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2861 = data
  i2860.weight = i2861[0]
  i2860.vertices = i2861[1]
  i2860.normals = i2861[2]
  i2860.tangents = i2861[3]
  return i2860
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2862 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2863 = data
  i2862.xPlacement = i2863[0]
  i2862.yPlacement = i2863[1]
  i2862.xAdvance = i2863[2]
  i2862.yAdvance = i2863[3]
  return i2862
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"73":[74],"75":[74],"76":[74],"77":[74],"78":[74],"79":[74],"80":[52],"81":[36],"82":[34],"83":[34],"84":[34],"85":[34],"86":[34],"87":[34],"88":[89],"90":[89],"91":[89],"92":[89],"93":[89],"94":[89],"95":[89],"96":[89],"97":[89],"98":[89],"99":[89],"100":[89],"101":[89],"102":[36],"103":[17],"104":[105],"106":[105],"19":[18],"44":[50],"35":[34],"107":[21],"108":[18],"109":[26,18],"110":[17],"111":[26,18],"112":[18],"113":[18],"114":[17,18],"31":[18,26],"115":[116],"117":[116],"118":[116],"119":[18],"120":[18],"23":[19],"24":[26,18],"121":[18],"21":[19],"122":[18],"123":[18],"124":[18],"125":[18],"126":[18],"127":[18],"128":[18],"40":[18],"129":[18],"130":[26,18],"131":[18],"132":[18],"133":[18],"134":[18],"135":[26,18],"136":[18],"137":[54],"138":[54],"55":[54],"139":[54],"140":[36],"141":[36]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.MonoBehaviour","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.BoxCollider","HiddenMonster","UnityEngine.GameObject","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","UnityEngine.Sprite","ScaleYoyo","GameButton","HideButton","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.MeshCollider","UnityEngine.Rigidbody","MovingPlatform","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","UnityEngine.UI.Mask","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","UnityEngine.Animator","FM3rdInput","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEditor.Animations.AnimatorController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.AudioSource","PlayableAudio","LunaController","PointerHand","UnityEngine.SpriteRenderer","ShineBurst","ScreenTransition","MorphHuntStory","ControlsTutorial","UnityEngine.Light","Billboard","UnityEngine.Cubemap","MonsterSO","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AutoCanvasScaler","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "FSAHM_V12";

Deserializers.lunaInitializationTime = "12/14/2026 03:46:39";

Deserializers.lunaDaysRunning = "0.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_FSAHM_V14_HoaiTT";

Deserializers.lunaAppID = "42700";

Deserializers.projectId = "83b351e714daeb74c83c822ea4d255be";

Deserializers.packagesInfo = "com.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1642";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4142";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.FSAHM_V12";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "bc874a54-26e2-468c-a503-b7caef39a29e";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

