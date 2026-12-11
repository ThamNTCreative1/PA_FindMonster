var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2202 = root || request.c( 'UnityEngine.JointSpring' )
  var i2203 = data
  i2202.spring = i2203[0]
  i2202.damper = i2203[1]
  i2202.targetPosition = i2203[2]
  return i2202
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2204 = root || request.c( 'UnityEngine.JointMotor' )
  var i2205 = data
  i2204.m_TargetVelocity = i2205[0]
  i2204.m_Force = i2205[1]
  i2204.m_FreeSpin = i2205[2]
  return i2204
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2206 = root || request.c( 'UnityEngine.JointLimits' )
  var i2207 = data
  i2206.m_Min = i2207[0]
  i2206.m_Max = i2207[1]
  i2206.m_Bounciness = i2207[2]
  i2206.m_BounceMinVelocity = i2207[3]
  i2206.m_ContactDistance = i2207[4]
  i2206.minBounce = i2207[5]
  i2206.maxBounce = i2207[6]
  return i2206
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2208 = root || request.c( 'UnityEngine.JointDrive' )
  var i2209 = data
  i2208.m_PositionSpring = i2209[0]
  i2208.m_PositionDamper = i2209[1]
  i2208.m_MaximumForce = i2209[2]
  i2208.m_UseAcceleration = i2209[3]
  return i2208
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2210 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2211 = data
  i2210.m_Spring = i2211[0]
  i2210.m_Damper = i2211[1]
  return i2210
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2212 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2213 = data
  i2212.m_Limit = i2213[0]
  i2212.m_Bounciness = i2213[1]
  i2212.m_ContactDistance = i2213[2]
  return i2212
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2214 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2215 = data
  i2214.m_ExtremumSlip = i2215[0]
  i2214.m_ExtremumValue = i2215[1]
  i2214.m_AsymptoteSlip = i2215[2]
  i2214.m_AsymptoteValue = i2215[3]
  i2214.m_Stiffness = i2215[4]
  return i2214
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2216 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2217 = data
  i2216.m_LowerAngle = i2217[0]
  i2216.m_UpperAngle = i2217[1]
  return i2216
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2218 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2219 = data
  i2218.m_MotorSpeed = i2219[0]
  i2218.m_MaximumMotorTorque = i2219[1]
  return i2218
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2220 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2221 = data
  i2220.m_DampingRatio = i2221[0]
  i2220.m_Frequency = i2221[1]
  i2220.m_Angle = i2221[2]
  return i2220
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2222 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2223 = data
  i2222.m_LowerTranslation = i2223[0]
  i2222.m_UpperTranslation = i2223[1]
  return i2222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2224 = root || new pc.UnityMaterial()
  var i2225 = data
  i2224.name = i2225[0]
  request.r(i2225[1], i2225[2], 0, i2224, 'shader')
  i2224.renderQueue = i2225[3]
  i2224.enableInstancing = !!i2225[4]
  var i2227 = i2225[5]
  var i2226 = []
  for(var i = 0; i < i2227.length; i += 1) {
    i2226.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2227[i + 0]) );
  }
  i2224.floatParameters = i2226
  var i2229 = i2225[6]
  var i2228 = []
  for(var i = 0; i < i2229.length; i += 1) {
    i2228.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2229[i + 0]) );
  }
  i2224.colorParameters = i2228
  var i2231 = i2225[7]
  var i2230 = []
  for(var i = 0; i < i2231.length; i += 1) {
    i2230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2231[i + 0]) );
  }
  i2224.vectorParameters = i2230
  var i2233 = i2225[8]
  var i2232 = []
  for(var i = 0; i < i2233.length; i += 1) {
    i2232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2233[i + 0]) );
  }
  i2224.textureParameters = i2232
  var i2235 = i2225[9]
  var i2234 = []
  for(var i = 0; i < i2235.length; i += 1) {
    i2234.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2235[i + 0]) );
  }
  i2224.materialFlags = i2234
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2239 = data
  i2238.name = i2239[0]
  i2238.value = i2239[1]
  return i2238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2243 = data
  i2242.name = i2243[0]
  i2242.value = new pc.Color(i2243[1], i2243[2], i2243[3], i2243[4])
  return i2242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2247 = data
  i2246.name = i2247[0]
  i2246.value = new pc.Vec4( i2247[1], i2247[2], i2247[3], i2247[4] )
  return i2246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2251 = data
  i2250.name = i2251[0]
  request.r(i2251[1], i2251[2], 0, i2250, 'value')
  return i2250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2255 = data
  i2254.name = i2255[0]
  i2254.enabled = !!i2255[1]
  return i2254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2257 = data
  i2256.name = i2257[0]
  i2256.width = i2257[1]
  i2256.height = i2257[2]
  i2256.mipmapCount = i2257[3]
  i2256.anisoLevel = i2257[4]
  i2256.filterMode = i2257[5]
  i2256.hdr = !!i2257[6]
  i2256.format = i2257[7]
  i2256.wrapMode = i2257[8]
  i2256.alphaIsTransparency = !!i2257[9]
  i2256.alphaSource = i2257[10]
  i2256.graphicsFormat = i2257[11]
  i2256.sRGBTexture = !!i2257[12]
  i2256.desiredColorSpace = i2257[13]
  i2256.wrapU = i2257[14]
  i2256.wrapV = i2257[15]
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2259 = data
  i2258.name = i2259[0]
  i2258.halfPrecision = !!i2259[1]
  i2258.useSimplification = !!i2259[2]
  i2258.useUInt32IndexFormat = !!i2259[3]
  i2258.vertexCount = i2259[4]
  i2258.aabb = i2259[5]
  var i2261 = i2259[6]
  var i2260 = []
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.push( !!i2261[i + 0] );
  }
  i2258.streams = i2260
  i2258.vertices = i2259[7]
  var i2263 = i2259[8]
  var i2262 = []
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2263[i + 0]) );
  }
  i2258.subMeshes = i2262
  var i2265 = i2259[9]
  var i2264 = []
  for(var i = 0; i < i2265.length; i += 16) {
    i2264.push( new pc.Mat4().setData(i2265[i + 0], i2265[i + 1], i2265[i + 2], i2265[i + 3],  i2265[i + 4], i2265[i + 5], i2265[i + 6], i2265[i + 7],  i2265[i + 8], i2265[i + 9], i2265[i + 10], i2265[i + 11],  i2265[i + 12], i2265[i + 13], i2265[i + 14], i2265[i + 15]) );
  }
  i2258.bindposes = i2264
  var i2267 = i2259[10]
  var i2266 = []
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2267[i + 0]) );
  }
  i2258.blendShapes = i2266
  return i2258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2273 = data
  i2272.triangles = i2273[0]
  return i2272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2279 = data
  i2278.name = i2279[0]
  var i2281 = i2279[1]
  var i2280 = []
  for(var i = 0; i < i2281.length; i += 1) {
    i2280.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2281[i + 0]) );
  }
  i2278.frames = i2280
  return i2278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2283 = data
  i2282.position = new pc.Vec3( i2283[0], i2283[1], i2283[2] )
  i2282.scale = new pc.Vec3( i2283[3], i2283[4], i2283[5] )
  i2282.rotation = new pc.Quat(i2283[6], i2283[7], i2283[8], i2283[9])
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2285 = data
  i2284.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2285[0], i2284.main)
  i2284.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2285[1], i2284.colorBySpeed)
  i2284.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2285[2], i2284.colorOverLifetime)
  i2284.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2285[3], i2284.emission)
  i2284.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2285[4], i2284.rotationBySpeed)
  i2284.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2285[5], i2284.rotationOverLifetime)
  i2284.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2285[6], i2284.shape)
  i2284.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2285[7], i2284.sizeBySpeed)
  i2284.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2285[8], i2284.sizeOverLifetime)
  i2284.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2285[9], i2284.textureSheetAnimation)
  i2284.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2285[10], i2284.velocityOverLifetime)
  i2284.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2285[11], i2284.noise)
  i2284.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2285[12], i2284.inheritVelocity)
  i2284.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2285[13], i2284.forceOverLifetime)
  i2284.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2285[14], i2284.limitVelocityOverLifetime)
  i2284.useAutoRandomSeed = !!i2285[15]
  i2284.randomSeed = i2285[16]
  return i2284
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2286 = root || new pc.ParticleSystemMain()
  var i2287 = data
  i2286.duration = i2287[0]
  i2286.loop = !!i2287[1]
  i2286.prewarm = !!i2287[2]
  i2286.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[3], i2286.startDelay)
  i2286.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[4], i2286.startLifetime)
  i2286.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[5], i2286.startSpeed)
  i2286.startSize3D = !!i2287[6]
  i2286.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[7], i2286.startSizeX)
  i2286.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[8], i2286.startSizeY)
  i2286.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[9], i2286.startSizeZ)
  i2286.startRotation3D = !!i2287[10]
  i2286.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[11], i2286.startRotationX)
  i2286.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[12], i2286.startRotationY)
  i2286.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[13], i2286.startRotationZ)
  i2286.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2287[14], i2286.startColor)
  i2286.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2287[15], i2286.gravityModifier)
  i2286.simulationSpace = i2287[16]
  request.r(i2287[17], i2287[18], 0, i2286, 'customSimulationSpace')
  i2286.simulationSpeed = i2287[19]
  i2286.useUnscaledTime = !!i2287[20]
  i2286.scalingMode = i2287[21]
  i2286.playOnAwake = !!i2287[22]
  i2286.maxParticles = i2287[23]
  i2286.emitterVelocityMode = i2287[24]
  i2286.stopAction = i2287[25]
  return i2286
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2288 = root || new pc.MinMaxCurve()
  var i2289 = data
  i2288.mode = i2289[0]
  i2288.curveMin = new pc.AnimationCurve( { keys_flow: i2289[1] } )
  i2288.curveMax = new pc.AnimationCurve( { keys_flow: i2289[2] } )
  i2288.curveMultiplier = i2289[3]
  i2288.constantMin = i2289[4]
  i2288.constantMax = i2289[5]
  return i2288
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2290 = root || new pc.MinMaxGradient()
  var i2291 = data
  i2290.mode = i2291[0]
  i2290.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2291[1], i2290.gradientMin)
  i2290.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2291[2], i2290.gradientMax)
  i2290.colorMin = new pc.Color(i2291[3], i2291[4], i2291[5], i2291[6])
  i2290.colorMax = new pc.Color(i2291[7], i2291[8], i2291[9], i2291[10])
  return i2290
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2293 = data
  i2292.mode = i2293[0]
  var i2295 = i2293[1]
  var i2294 = []
  for(var i = 0; i < i2295.length; i += 1) {
    i2294.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2295[i + 0]) );
  }
  i2292.colorKeys = i2294
  var i2297 = i2293[2]
  var i2296 = []
  for(var i = 0; i < i2297.length; i += 1) {
    i2296.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2297[i + 0]) );
  }
  i2292.alphaKeys = i2296
  return i2292
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2298 = root || new pc.ParticleSystemColorBySpeed()
  var i2299 = data
  i2298.enabled = !!i2299[0]
  i2298.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2299[1], i2298.color)
  i2298.range = new pc.Vec2( i2299[2], i2299[3] )
  return i2298
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2303 = data
  i2302.color = new pc.Color(i2303[0], i2303[1], i2303[2], i2303[3])
  i2302.time = i2303[4]
  return i2302
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2306 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2307 = data
  i2306.alpha = i2307[0]
  i2306.time = i2307[1]
  return i2306
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2308 = root || new pc.ParticleSystemColorOverLifetime()
  var i2309 = data
  i2308.enabled = !!i2309[0]
  i2308.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2309[1], i2308.color)
  return i2308
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2310 = root || new pc.ParticleSystemEmitter()
  var i2311 = data
  i2310.enabled = !!i2311[0]
  i2310.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2311[1], i2310.rateOverTime)
  i2310.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2311[2], i2310.rateOverDistance)
  var i2313 = i2311[3]
  var i2312 = []
  for(var i = 0; i < i2313.length; i += 1) {
    i2312.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2313[i + 0]) );
  }
  i2310.bursts = i2312
  return i2310
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2316 = root || new pc.ParticleSystemBurst()
  var i2317 = data
  i2316.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2317[0], i2316.count)
  i2316.cycleCount = i2317[1]
  i2316.minCount = i2317[2]
  i2316.maxCount = i2317[3]
  i2316.repeatInterval = i2317[4]
  i2316.time = i2317[5]
  return i2316
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2318 = root || new pc.ParticleSystemRotationBySpeed()
  var i2319 = data
  i2318.enabled = !!i2319[0]
  i2318.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2319[1], i2318.x)
  i2318.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2319[2], i2318.y)
  i2318.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2319[3], i2318.z)
  i2318.separateAxes = !!i2319[4]
  i2318.range = new pc.Vec2( i2319[5], i2319[6] )
  return i2318
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2320 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2321 = data
  i2320.enabled = !!i2321[0]
  i2320.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[1], i2320.x)
  i2320.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[2], i2320.y)
  i2320.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[3], i2320.z)
  i2320.separateAxes = !!i2321[4]
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2322 = root || new pc.ParticleSystemShape()
  var i2323 = data
  i2322.enabled = !!i2323[0]
  i2322.shapeType = i2323[1]
  i2322.randomDirectionAmount = i2323[2]
  i2322.sphericalDirectionAmount = i2323[3]
  i2322.randomPositionAmount = i2323[4]
  i2322.alignToDirection = !!i2323[5]
  i2322.radius = i2323[6]
  i2322.radiusMode = i2323[7]
  i2322.radiusSpread = i2323[8]
  i2322.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2323[9], i2322.radiusSpeed)
  i2322.radiusThickness = i2323[10]
  i2322.angle = i2323[11]
  i2322.length = i2323[12]
  i2322.boxThickness = new pc.Vec3( i2323[13], i2323[14], i2323[15] )
  i2322.meshShapeType = i2323[16]
  request.r(i2323[17], i2323[18], 0, i2322, 'mesh')
  request.r(i2323[19], i2323[20], 0, i2322, 'meshRenderer')
  request.r(i2323[21], i2323[22], 0, i2322, 'skinnedMeshRenderer')
  i2322.useMeshMaterialIndex = !!i2323[23]
  i2322.meshMaterialIndex = i2323[24]
  i2322.useMeshColors = !!i2323[25]
  i2322.normalOffset = i2323[26]
  i2322.arc = i2323[27]
  i2322.arcMode = i2323[28]
  i2322.arcSpread = i2323[29]
  i2322.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2323[30], i2322.arcSpeed)
  i2322.donutRadius = i2323[31]
  i2322.position = new pc.Vec3( i2323[32], i2323[33], i2323[34] )
  i2322.rotation = new pc.Vec3( i2323[35], i2323[36], i2323[37] )
  i2322.scale = new pc.Vec3( i2323[38], i2323[39], i2323[40] )
  return i2322
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2324 = root || new pc.ParticleSystemSizeBySpeed()
  var i2325 = data
  i2324.enabled = !!i2325[0]
  i2324.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2325[1], i2324.x)
  i2324.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2325[2], i2324.y)
  i2324.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2325[3], i2324.z)
  i2324.separateAxes = !!i2325[4]
  i2324.range = new pc.Vec2( i2325[5], i2325[6] )
  return i2324
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2326 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2327 = data
  i2326.enabled = !!i2327[0]
  i2326.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[1], i2326.x)
  i2326.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[2], i2326.y)
  i2326.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[3], i2326.z)
  i2326.separateAxes = !!i2327[4]
  return i2326
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2328 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2329 = data
  i2328.enabled = !!i2329[0]
  i2328.mode = i2329[1]
  i2328.animation = i2329[2]
  i2328.numTilesX = i2329[3]
  i2328.numTilesY = i2329[4]
  i2328.useRandomRow = !!i2329[5]
  i2328.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2329[6], i2328.frameOverTime)
  i2328.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2329[7], i2328.startFrame)
  i2328.cycleCount = i2329[8]
  i2328.rowIndex = i2329[9]
  i2328.flipU = i2329[10]
  i2328.flipV = i2329[11]
  i2328.spriteCount = i2329[12]
  var i2331 = i2329[13]
  var i2330 = []
  for(var i = 0; i < i2331.length; i += 2) {
  request.r(i2331[i + 0], i2331[i + 1], 2, i2330, '')
  }
  i2328.sprites = i2330
  return i2328
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2334 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2335 = data
  i2334.enabled = !!i2335[0]
  i2334.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[1], i2334.x)
  i2334.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[2], i2334.y)
  i2334.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[3], i2334.z)
  i2334.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[4], i2334.radial)
  i2334.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[5], i2334.speedModifier)
  i2334.space = i2335[6]
  i2334.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[7], i2334.orbitalX)
  i2334.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[8], i2334.orbitalY)
  i2334.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[9], i2334.orbitalZ)
  i2334.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[10], i2334.orbitalOffsetX)
  i2334.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[11], i2334.orbitalOffsetY)
  i2334.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2335[12], i2334.orbitalOffsetZ)
  return i2334
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2336 = root || new pc.ParticleSystemNoise()
  var i2337 = data
  i2336.enabled = !!i2337[0]
  i2336.separateAxes = !!i2337[1]
  i2336.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[2], i2336.strengthX)
  i2336.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[3], i2336.strengthY)
  i2336.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[4], i2336.strengthZ)
  i2336.frequency = i2337[5]
  i2336.damping = !!i2337[6]
  i2336.octaveCount = i2337[7]
  i2336.octaveMultiplier = i2337[8]
  i2336.octaveScale = i2337[9]
  i2336.quality = i2337[10]
  i2336.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[11], i2336.scrollSpeed)
  i2336.scrollSpeedMultiplier = i2337[12]
  i2336.remapEnabled = !!i2337[13]
  i2336.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[14], i2336.remapX)
  i2336.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[15], i2336.remapY)
  i2336.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[16], i2336.remapZ)
  i2336.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[17], i2336.positionAmount)
  i2336.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[18], i2336.rotationAmount)
  i2336.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[19], i2336.sizeAmount)
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2338 = root || new pc.ParticleSystemInheritVelocity()
  var i2339 = data
  i2338.enabled = !!i2339[0]
  i2338.mode = i2339[1]
  i2338.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[2], i2338.curve)
  return i2338
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2340 = root || new pc.ParticleSystemForceOverLifetime()
  var i2341 = data
  i2340.enabled = !!i2341[0]
  i2340.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2341[1], i2340.x)
  i2340.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2341[2], i2340.y)
  i2340.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2341[3], i2340.z)
  i2340.space = i2341[4]
  i2340.randomized = !!i2341[5]
  return i2340
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2342 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2343 = data
  i2342.enabled = !!i2343[0]
  i2342.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[1], i2342.limit)
  i2342.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[2], i2342.limitX)
  i2342.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[3], i2342.limitY)
  i2342.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[4], i2342.limitZ)
  i2342.dampen = i2343[5]
  i2342.separateAxes = !!i2343[6]
  i2342.space = i2343[7]
  i2342.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[8], i2342.drag)
  i2342.multiplyDragByParticleSize = !!i2343[9]
  i2342.multiplyDragByParticleVelocity = !!i2343[10]
  return i2342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2345 = data
  request.r(i2345[0], i2345[1], 0, i2344, 'mesh')
  i2344.meshCount = i2345[2]
  i2344.activeVertexStreamsCount = i2345[3]
  i2344.alignment = i2345[4]
  i2344.renderMode = i2345[5]
  i2344.sortMode = i2345[6]
  i2344.lengthScale = i2345[7]
  i2344.velocityScale = i2345[8]
  i2344.cameraVelocityScale = i2345[9]
  i2344.normalDirection = i2345[10]
  i2344.sortingFudge = i2345[11]
  i2344.minParticleSize = i2345[12]
  i2344.maxParticleSize = i2345[13]
  i2344.pivot = new pc.Vec3( i2345[14], i2345[15], i2345[16] )
  request.r(i2345[17], i2345[18], 0, i2344, 'trailMaterial')
  i2344.applyActiveColorSpace = !!i2345[19]
  i2344.enabled = !!i2345[20]
  request.r(i2345[21], i2345[22], 0, i2344, 'sharedMaterial')
  var i2347 = i2345[23]
  var i2346 = []
  for(var i = 0; i < i2347.length; i += 2) {
  request.r(i2347[i + 0], i2347[i + 1], 2, i2346, '')
  }
  i2344.sharedMaterials = i2346
  i2344.receiveShadows = !!i2345[24]
  i2344.shadowCastingMode = i2345[25]
  i2344.sortingLayerID = i2345[26]
  i2344.sortingOrder = i2345[27]
  i2344.lightmapIndex = i2345[28]
  i2344.lightmapSceneIndex = i2345[29]
  i2344.lightmapScaleOffset = new pc.Vec4( i2345[30], i2345[31], i2345[32], i2345[33] )
  i2344.lightProbeUsage = i2345[34]
  i2344.reflectionProbeUsage = i2345[35]
  return i2344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2351 = data
  i2350.name = i2351[0]
  i2350.tagId = i2351[1]
  i2350.enabled = !!i2351[2]
  i2350.isStatic = !!i2351[3]
  i2350.layer = i2351[4]
  return i2350
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i2352 = root || request.c( 'FindMonsterManager' )
  var i2353 = data
  request.r(i2353[0], i2353[1], 0, i2352, 'database')
  var i2355 = i2353[2]
  var i2354 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2355.length; i += 2) {
  request.r(i2355[i + 0], i2355[i + 1], 1, i2354, '')
  }
  i2352.listRespawn = i2354
  request.r(i2353[3], i2353[4], 0, i2352, 'playerTransform')
  request.r(i2353[5], i2353[6], 0, i2352, 'targetTutorial')
  request.r(i2353[7], i2353[8], 0, i2352, 'arrowTut')
  var i2357 = i2353[9]
  var i2356 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i2357.length; i += 2) {
  request.r(i2357[i + 0], i2357[i + 1], 1, i2356, '')
  }
  i2352.monsters = i2356
  i2352.playerTouchSize = new pc.Vec3( i2353[10], i2353[11], i2353[12] )
  request.r(i2353[13], i2353[14], 0, i2352, 'hiddenMonsterPanel')
  return i2352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i2362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i2363 = data
  i2362.textureMode = i2363[0]
  i2362.alignment = i2363[1]
  i2362.widthCurve = new pc.AnimationCurve( { keys_flow: i2363[2] } )
  i2362.colorGradient = i2363[3] ? new pc.ColorGradient(i2363[3][0], i2363[3][1], i2363[3][2]) : null
  var i2365 = i2363[4]
  var i2364 = []
  for(var i = 0; i < i2365.length; i += 3) {
    i2364.push( new pc.Vec3( i2365[i + 0], i2365[i + 1], i2365[i + 2] ) );
  }
  i2362.positions = i2364
  i2362.positionCount = i2363[5]
  i2362.widthMultiplier = i2363[6]
  i2362.startWidth = i2363[7]
  i2362.endWidth = i2363[8]
  i2362.numCornerVertices = i2363[9]
  i2362.numCapVertices = i2363[10]
  i2362.useWorldSpace = !!i2363[11]
  i2362.loop = !!i2363[12]
  i2362.startColor = new pc.Color(i2363[13], i2363[14], i2363[15], i2363[16])
  i2362.endColor = new pc.Color(i2363[17], i2363[18], i2363[19], i2363[20])
  i2362.generateLightingData = !!i2363[21]
  i2362.enabled = !!i2363[22]
  request.r(i2363[23], i2363[24], 0, i2362, 'sharedMaterial')
  var i2367 = i2363[25]
  var i2366 = []
  for(var i = 0; i < i2367.length; i += 2) {
  request.r(i2367[i + 0], i2367[i + 1], 2, i2366, '')
  }
  i2362.sharedMaterials = i2366
  i2362.receiveShadows = !!i2363[26]
  i2362.shadowCastingMode = i2363[27]
  i2362.sortingLayerID = i2363[28]
  i2362.sortingOrder = i2363[29]
  i2362.lightmapIndex = i2363[30]
  i2362.lightmapSceneIndex = i2363[31]
  i2362.lightmapScaleOffset = new pc.Vec4( i2363[32], i2363[33], i2363[34], i2363[35] )
  i2362.lightProbeUsage = i2363[36]
  i2362.reflectionProbeUsage = i2363[37]
  return i2362
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i2370 = root || request.c( 'TurtorialArrow' )
  var i2371 = data
  request.r(i2371[0], i2371[1], 0, i2370, 'lineRenderer')
  i2370.offset = new pc.Vec3( i2371[2], i2371[3], i2371[4] )
  i2370.planetSegments = i2371[5]
  return i2370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2373 = data
  request.r(i2373[0], i2373[1], 0, i2372, 'animatorController')
  request.r(i2373[2], i2373[3], 0, i2372, 'avatar')
  i2372.updateMode = i2373[4]
  i2372.hasTransformHierarchy = !!i2373[5]
  i2372.applyRootMotion = !!i2373[6]
  var i2375 = i2373[7]
  var i2374 = []
  for(var i = 0; i < i2375.length; i += 2) {
  request.r(i2375[i + 0], i2375[i + 1], 2, i2374, '')
  }
  i2372.humanBones = i2374
  i2372.enabled = !!i2373[8]
  return i2372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2379 = data
  request.r(i2379[0], i2379[1], 0, i2378, 'clip')
  request.r(i2379[2], i2379[3], 0, i2378, 'outputAudioMixerGroup')
  i2378.playOnAwake = !!i2379[4]
  i2378.loop = !!i2379[5]
  i2378.time = i2379[6]
  i2378.volume = i2379[7]
  i2378.pitch = i2379[8]
  i2378.enabled = !!i2379[9]
  return i2378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2381 = data
  request.r(i2381[0], i2381[1], 0, i2380, 'sharedMesh')
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2383 = data
  request.r(i2383[0], i2383[1], 0, i2382, 'additionalVertexStreams')
  i2382.enabled = !!i2383[2]
  request.r(i2383[3], i2383[4], 0, i2382, 'sharedMaterial')
  var i2385 = i2383[5]
  var i2384 = []
  for(var i = 0; i < i2385.length; i += 2) {
  request.r(i2385[i + 0], i2385[i + 1], 2, i2384, '')
  }
  i2382.sharedMaterials = i2384
  i2382.receiveShadows = !!i2383[6]
  i2382.shadowCastingMode = i2383[7]
  i2382.sortingLayerID = i2383[8]
  i2382.sortingOrder = i2383[9]
  i2382.lightmapIndex = i2383[10]
  i2382.lightmapSceneIndex = i2383[11]
  i2382.lightmapScaleOffset = new pc.Vec4( i2383[12], i2383[13], i2383[14], i2383[15] )
  i2382.lightProbeUsage = i2383[16]
  i2382.reflectionProbeUsage = i2383[17]
  return i2382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2387 = data
  i2386.color = new pc.Color(i2387[0], i2387[1], i2387[2], i2387[3])
  request.r(i2387[4], i2387[5], 0, i2386, 'sprite')
  i2386.flipX = !!i2387[6]
  i2386.flipY = !!i2387[7]
  i2386.drawMode = i2387[8]
  i2386.size = new pc.Vec2( i2387[9], i2387[10] )
  i2386.tileMode = i2387[11]
  i2386.adaptiveModeThreshold = i2387[12]
  i2386.maskInteraction = i2387[13]
  i2386.spriteSortPoint = i2387[14]
  i2386.enabled = !!i2387[15]
  request.r(i2387[16], i2387[17], 0, i2386, 'sharedMaterial')
  var i2389 = i2387[18]
  var i2388 = []
  for(var i = 0; i < i2389.length; i += 2) {
  request.r(i2389[i + 0], i2389[i + 1], 2, i2388, '')
  }
  i2386.sharedMaterials = i2388
  i2386.receiveShadows = !!i2387[19]
  i2386.shadowCastingMode = i2387[20]
  i2386.sortingLayerID = i2387[21]
  i2386.sortingOrder = i2387[22]
  i2386.lightmapIndex = i2387[23]
  i2386.lightmapSceneIndex = i2387[24]
  i2386.lightmapScaleOffset = new pc.Vec4( i2387[25], i2387[26], i2387[27], i2387[28] )
  i2386.lightProbeUsage = i2387[29]
  i2386.reflectionProbeUsage = i2387[30]
  return i2386
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2391 = data
  i2390.pivot = new pc.Vec2( i2391[0], i2391[1] )
  i2390.anchorMin = new pc.Vec2( i2391[2], i2391[3] )
  i2390.anchorMax = new pc.Vec2( i2391[4], i2391[5] )
  i2390.sizeDelta = new pc.Vec2( i2391[6], i2391[7] )
  i2390.anchoredPosition3D = new pc.Vec3( i2391[8], i2391[9], i2391[10] )
  i2390.rotation = new pc.Quat(i2391[11], i2391[12], i2391[13], i2391[14])
  i2390.scale = new pc.Vec3( i2391[15], i2391[16], i2391[17] )
  return i2390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2393 = data
  i2392.planeDistance = i2393[0]
  i2392.referencePixelsPerUnit = i2393[1]
  i2392.isFallbackOverlay = !!i2393[2]
  i2392.renderMode = i2393[3]
  i2392.renderOrder = i2393[4]
  i2392.sortingLayerName = i2393[5]
  i2392.sortingOrder = i2393[6]
  i2392.scaleFactor = i2393[7]
  request.r(i2393[8], i2393[9], 0, i2392, 'worldCamera')
  i2392.overrideSorting = !!i2393[10]
  i2392.pixelPerfect = !!i2393[11]
  i2392.targetDisplay = i2393[12]
  i2392.overridePixelPerfect = !!i2393[13]
  i2392.enabled = !!i2393[14]
  return i2392
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2394 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2395 = data
  i2394.m_UiScaleMode = i2395[0]
  i2394.m_ReferencePixelsPerUnit = i2395[1]
  i2394.m_ScaleFactor = i2395[2]
  i2394.m_ReferenceResolution = new pc.Vec2( i2395[3], i2395[4] )
  i2394.m_ScreenMatchMode = i2395[5]
  i2394.m_MatchWidthOrHeight = i2395[6]
  i2394.m_PhysicalUnit = i2395[7]
  i2394.m_FallbackScreenDPI = i2395[8]
  i2394.m_DefaultSpriteDPI = i2395[9]
  i2394.m_DynamicPixelsPerUnit = i2395[10]
  i2394.m_PresetInfoIsWorld = !!i2395[11]
  return i2394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2397 = data
  i2396.m_Alpha = i2397[0]
  i2396.m_Interactable = !!i2397[1]
  i2396.m_BlocksRaycasts = !!i2397[2]
  i2396.m_IgnoreParentGroups = !!i2397[3]
  i2396.enabled = !!i2397[4]
  return i2396
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2398 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2399 = data
  i2398.m_IgnoreReversedGraphics = !!i2399[0]
  i2398.m_BlockingObjects = i2399[1]
  i2398.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2399[2] )
  return i2398
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i2400 = root || request.c( 'HiddenMonsterPanel' )
  var i2401 = data
  request.r(i2401[0], i2401[1], 0, i2400, 'icon')
  i2400.openSound = request.d('FMAudio', i2401[2], i2400.openSound)
  request.r(i2401[3], i2401[4], 0, i2400, 'popRoot')
  i2400.popDuration = i2401[5]
  return i2400
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i2402 = root || request.c( 'FMAudio' )
  var i2403 = data
  request.r(i2403[0], i2403[1], 0, i2402, 'clip')
  i2402.channel = i2403[2]
  i2402.volume = i2403[3]
  return i2402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2405 = data
  i2404.cullTransparentMesh = !!i2405[0]
  return i2404
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2406 = root || request.c( 'UnityEngine.UI.Image' )
  var i2407 = data
  request.r(i2407[0], i2407[1], 0, i2406, 'm_Sprite')
  i2406.m_Type = i2407[2]
  i2406.m_PreserveAspect = !!i2407[3]
  i2406.m_FillCenter = !!i2407[4]
  i2406.m_FillMethod = i2407[5]
  i2406.m_FillAmount = i2407[6]
  i2406.m_FillClockwise = !!i2407[7]
  i2406.m_FillOrigin = i2407[8]
  i2406.m_UseSpriteMesh = !!i2407[9]
  i2406.m_PixelsPerUnitMultiplier = i2407[10]
  request.r(i2407[11], i2407[12], 0, i2406, 'm_Material')
  i2406.m_Maskable = !!i2407[13]
  i2406.m_Color = new pc.Color(i2407[14], i2407[15], i2407[16], i2407[17])
  i2406.m_RaycastTarget = !!i2407[18]
  i2406.m_RaycastPadding = new pc.Vec4( i2407[19], i2407[20], i2407[21], i2407[22] )
  return i2406
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i2408 = root || request.c( 'ScaleYoyo' )
  var i2409 = data
  i2408.delay = i2409[0]
  i2408.duration = i2409[1]
  i2408.easeType = i2409[2]
  i2408.loops = i2409[3]
  i2408.loopType = i2409[4]
  i2408.animationType = i2409[5]
  i2408.endValueV3 = new pc.Vec3( i2409[6], i2409[7], i2409[8] )
  i2408.isRelative = !!i2409[9]
  i2408.autoPlay = !!i2409[10]
  return i2408
}

Deserializers["GameButton"] = function (request, data, root) {
  var i2410 = root || request.c( 'GameButton' )
  var i2411 = data
  request.r(i2411[0], i2411[1], 0, i2410, 'background')
  request.r(i2411[2], i2411[3], 0, i2410, 'icon')
  request.r(i2411[4], i2411[5], 0, i2410, 'title')
  i2410.scale = new pc.Vec3( i2411[6], i2411[7], i2411[8] )
  i2410.pressAudio = request.d('FMAudio', i2411[9], i2410.pressAudio)
  i2410.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2411[10], i2410.m_OnClick)
  i2410.m_Navigation = request.d('UnityEngine.UI.Navigation', i2411[11], i2410.m_Navigation)
  i2410.m_Transition = i2411[12]
  i2410.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2411[13], i2410.m_Colors)
  i2410.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2411[14], i2410.m_SpriteState)
  i2410.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2411[15], i2410.m_AnimationTriggers)
  i2410.m_Interactable = !!i2411[16]
  request.r(i2411[17], i2411[18], 0, i2410, 'm_TargetGraphic')
  return i2410
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2412 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2413 = data
  i2412.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2413[0], i2412.m_PersistentCalls)
  return i2412
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2414 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2415 = data
  var i2417 = i2415[0]
  var i2416 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2417.length; i += 1) {
    i2416.add(request.d('UnityEngine.Events.PersistentCall', i2417[i + 0]));
  }
  i2414.m_Calls = i2416
  return i2414
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2420 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2421 = data
  request.r(i2421[0], i2421[1], 0, i2420, 'm_Target')
  i2420.m_TargetAssemblyTypeName = i2421[2]
  i2420.m_MethodName = i2421[3]
  i2420.m_Mode = i2421[4]
  i2420.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2421[5], i2420.m_Arguments)
  i2420.m_CallState = i2421[6]
  return i2420
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2422 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2423 = data
  i2422.m_Mode = i2423[0]
  i2422.m_WrapAround = !!i2423[1]
  request.r(i2423[2], i2423[3], 0, i2422, 'm_SelectOnUp')
  request.r(i2423[4], i2423[5], 0, i2422, 'm_SelectOnDown')
  request.r(i2423[6], i2423[7], 0, i2422, 'm_SelectOnLeft')
  request.r(i2423[8], i2423[9], 0, i2422, 'm_SelectOnRight')
  return i2422
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2424 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2425 = data
  i2424.m_NormalColor = new pc.Color(i2425[0], i2425[1], i2425[2], i2425[3])
  i2424.m_HighlightedColor = new pc.Color(i2425[4], i2425[5], i2425[6], i2425[7])
  i2424.m_PressedColor = new pc.Color(i2425[8], i2425[9], i2425[10], i2425[11])
  i2424.m_SelectedColor = new pc.Color(i2425[12], i2425[13], i2425[14], i2425[15])
  i2424.m_DisabledColor = new pc.Color(i2425[16], i2425[17], i2425[18], i2425[19])
  i2424.m_ColorMultiplier = i2425[20]
  i2424.m_FadeDuration = i2425[21]
  return i2424
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2426 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2427 = data
  request.r(i2427[0], i2427[1], 0, i2426, 'm_HighlightedSprite')
  request.r(i2427[2], i2427[3], 0, i2426, 'm_PressedSprite')
  request.r(i2427[4], i2427[5], 0, i2426, 'm_SelectedSprite')
  request.r(i2427[6], i2427[7], 0, i2426, 'm_DisabledSprite')
  return i2426
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2428 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2429 = data
  i2428.m_NormalTrigger = i2429[0]
  i2428.m_HighlightedTrigger = i2429[1]
  i2428.m_PressedTrigger = i2429[2]
  i2428.m_SelectedTrigger = i2429[3]
  i2428.m_DisabledTrigger = i2429[4]
  return i2428
}

Deserializers["HideButton"] = function (request, data, root) {
  var i2430 = root || request.c( 'HideButton' )
  var i2431 = data
  return i2430
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2432 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2433 = data
  request.r(i2433[0], i2433[1], 0, i2432, 'm_ObjectArgument')
  i2432.m_ObjectArgumentAssemblyTypeName = i2433[2]
  i2432.m_IntArgument = i2433[3]
  i2432.m_FloatArgument = i2433[4]
  i2432.m_StringArgument = i2433[5]
  i2432.m_BoolArgument = !!i2433[6]
  return i2432
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2434 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2435 = data
  i2434.m_hasFontAssetChanged = !!i2435[0]
  request.r(i2435[1], i2435[2], 0, i2434, 'm_baseMaterial')
  i2434.m_maskOffset = new pc.Vec4( i2435[3], i2435[4], i2435[5], i2435[6] )
  i2434.m_text = i2435[7]
  i2434.m_isRightToLeft = !!i2435[8]
  request.r(i2435[9], i2435[10], 0, i2434, 'm_fontAsset')
  request.r(i2435[11], i2435[12], 0, i2434, 'm_sharedMaterial')
  var i2437 = i2435[13]
  var i2436 = []
  for(var i = 0; i < i2437.length; i += 2) {
  request.r(i2437[i + 0], i2437[i + 1], 2, i2436, '')
  }
  i2434.m_fontSharedMaterials = i2436
  request.r(i2435[14], i2435[15], 0, i2434, 'm_fontMaterial')
  var i2439 = i2435[16]
  var i2438 = []
  for(var i = 0; i < i2439.length; i += 2) {
  request.r(i2439[i + 0], i2439[i + 1], 2, i2438, '')
  }
  i2434.m_fontMaterials = i2438
  i2434.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2435[17], i2435[18], i2435[19], i2435[20])
  i2434.m_fontColor = new pc.Color(i2435[21], i2435[22], i2435[23], i2435[24])
  i2434.m_enableVertexGradient = !!i2435[25]
  i2434.m_colorMode = i2435[26]
  i2434.m_fontColorGradient = request.d('TMPro.VertexGradient', i2435[27], i2434.m_fontColorGradient)
  request.r(i2435[28], i2435[29], 0, i2434, 'm_fontColorGradientPreset')
  request.r(i2435[30], i2435[31], 0, i2434, 'm_spriteAsset')
  i2434.m_tintAllSprites = !!i2435[32]
  request.r(i2435[33], i2435[34], 0, i2434, 'm_StyleSheet')
  i2434.m_TextStyleHashCode = i2435[35]
  i2434.m_overrideHtmlColors = !!i2435[36]
  i2434.m_faceColor = UnityEngine.Color32.ConstructColor(i2435[37], i2435[38], i2435[39], i2435[40])
  i2434.m_fontSize = i2435[41]
  i2434.m_fontSizeBase = i2435[42]
  i2434.m_fontWeight = i2435[43]
  i2434.m_enableAutoSizing = !!i2435[44]
  i2434.m_fontSizeMin = i2435[45]
  i2434.m_fontSizeMax = i2435[46]
  i2434.m_fontStyle = i2435[47]
  i2434.m_HorizontalAlignment = i2435[48]
  i2434.m_VerticalAlignment = i2435[49]
  i2434.m_textAlignment = i2435[50]
  i2434.m_characterSpacing = i2435[51]
  i2434.m_characterHorizontalScale = i2435[52]
  i2434.m_wordSpacing = i2435[53]
  i2434.m_lineSpacing = i2435[54]
  i2434.m_lineSpacingMax = i2435[55]
  i2434.m_paragraphSpacing = i2435[56]
  i2434.m_charWidthMaxAdj = i2435[57]
  i2434.m_TextWrappingMode = i2435[58]
  i2434.m_wordWrappingRatios = i2435[59]
  i2434.m_overflowMode = i2435[60]
  request.r(i2435[61], i2435[62], 0, i2434, 'm_linkedTextComponent')
  request.r(i2435[63], i2435[64], 0, i2434, 'parentLinkedComponent')
  i2434.m_enableKerning = !!i2435[65]
  var i2441 = i2435[66]
  var i2440 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2441.length; i += 1) {
    i2440.add(i2441[i + 0]);
  }
  i2434.m_ActiveFontFeatures = i2440
  i2434.m_enableExtraPadding = !!i2435[67]
  i2434.checkPaddingRequired = !!i2435[68]
  i2434.m_isRichText = !!i2435[69]
  i2434.m_parseCtrlCharacters = !!i2435[70]
  i2434.m_isOrthographic = !!i2435[71]
  i2434.m_isCullingEnabled = !!i2435[72]
  i2434.m_horizontalMapping = i2435[73]
  i2434.m_verticalMapping = i2435[74]
  i2434.m_uvLineOffset = i2435[75]
  i2434.m_geometrySortingOrder = i2435[76]
  i2434.m_IsTextObjectScaleStatic = !!i2435[77]
  i2434.m_VertexBufferAutoSizeReduction = !!i2435[78]
  i2434.m_useMaxVisibleDescender = !!i2435[79]
  i2434.m_pageToDisplay = i2435[80]
  i2434.m_margin = new pc.Vec4( i2435[81], i2435[82], i2435[83], i2435[84] )
  i2434.m_isUsingLegacyAnimationComponent = !!i2435[85]
  i2434.m_isVolumetricText = !!i2435[86]
  request.r(i2435[87], i2435[88], 0, i2434, 'm_Material')
  i2434.m_EmojiFallbackSupport = !!i2435[89]
  i2434.m_Maskable = !!i2435[90]
  i2434.m_Color = new pc.Color(i2435[91], i2435[92], i2435[93], i2435[94])
  i2434.m_RaycastTarget = !!i2435[95]
  i2434.m_RaycastPadding = new pc.Vec4( i2435[96], i2435[97], i2435[98], i2435[99] )
  return i2434
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2442 = root || request.c( 'TMPro.VertexGradient' )
  var i2443 = data
  i2442.topLeft = new pc.Color(i2443[0], i2443[1], i2443[2], i2443[3])
  i2442.topRight = new pc.Color(i2443[4], i2443[5], i2443[6], i2443[7])
  i2442.bottomLeft = new pc.Color(i2443[8], i2443[9], i2443[10], i2443[11])
  i2442.bottomRight = new pc.Color(i2443[12], i2443[13], i2443[14], i2443[15])
  return i2442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2447 = data
  request.r(i2447[0], i2447[1], 0, i2446, 'sharedMesh')
  i2446.convex = !!i2447[2]
  i2446.enabled = !!i2447[3]
  i2446.isTrigger = !!i2447[4]
  request.r(i2447[5], i2447[6], 0, i2446, 'material')
  return i2446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2448 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2449 = data
  i2448.center = new pc.Vec3( i2449[0], i2449[1], i2449[2] )
  i2448.size = new pc.Vec3( i2449[3], i2449[4], i2449[5] )
  i2448.enabled = !!i2449[6]
  i2448.isTrigger = !!i2449[7]
  request.r(i2449[8], i2449[9], 0, i2448, 'material')
  return i2448
}

Deserializers["SolidBox"] = function (request, data, root) {
  var i2450 = root || request.c( 'SolidBox' )
  var i2451 = data
  i2450.liftOntoTop = i2451[0]
  return i2450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i2452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i2453 = data
  i2452.mass = i2453[0]
  i2452.drag = i2453[1]
  i2452.angularDrag = i2453[2]
  i2452.useGravity = !!i2453[3]
  i2452.isKinematic = !!i2453[4]
  i2452.constraints = i2453[5]
  i2452.maxAngularVelocity = i2453[6]
  i2452.collisionDetectionMode = i2453[7]
  i2452.interpolation = i2453[8]
  return i2452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i2454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i2455 = data
  i2454.center = new pc.Vec3( i2455[0], i2455[1], i2455[2] )
  i2454.radius = i2455[3]
  i2454.height = i2455[4]
  i2454.direction = i2455[5]
  i2454.enabled = !!i2455[6]
  i2454.isTrigger = !!i2455[7]
  request.r(i2455[8], i2455[9], 0, i2454, 'material')
  return i2454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2457 = data
  i2456.type = i2457[0]
  i2456.color = new pc.Color(i2457[1], i2457[2], i2457[3], i2457[4])
  i2456.cullingMask = i2457[5]
  i2456.intensity = i2457[6]
  i2456.range = i2457[7]
  i2456.spotAngle = i2457[8]
  i2456.shadows = i2457[9]
  i2456.shadowNormalBias = i2457[10]
  i2456.shadowBias = i2457[11]
  i2456.shadowStrength = i2457[12]
  i2456.shadowResolution = i2457[13]
  i2456.lightmapBakeType = i2457[14]
  i2456.renderMode = i2457[15]
  request.r(i2457[16], i2457[17], 0, i2456, 'cookie')
  i2456.cookieSize = i2457[18]
  i2456.shadowNearPlane = i2457[19]
  i2456.occlusionMaskChannel = i2457[20]
  i2456.isBaked = !!i2457[21]
  i2456.mixedLightingMode = i2457[22]
  i2456.enabled = !!i2457[23]
  return i2456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2459 = data
  i2458.name = i2459[0]
  i2458.index = i2459[1]
  i2458.startup = !!i2459[2]
  return i2458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2461 = data
  i2460.aspect = i2461[0]
  i2460.orthographic = !!i2461[1]
  i2460.orthographicSize = i2461[2]
  i2460.backgroundColor = new pc.Color(i2461[3], i2461[4], i2461[5], i2461[6])
  i2460.nearClipPlane = i2461[7]
  i2460.farClipPlane = i2461[8]
  i2460.fieldOfView = i2461[9]
  i2460.depth = i2461[10]
  i2460.clearFlags = i2461[11]
  i2460.cullingMask = i2461[12]
  i2460.rect = i2461[13]
  request.r(i2461[14], i2461[15], 0, i2460, 'targetTexture')
  i2460.usePhysicalProperties = !!i2461[16]
  i2460.focalLength = i2461[17]
  i2460.sensorSize = new pc.Vec2( i2461[18], i2461[19] )
  i2460.lensShift = new pc.Vec2( i2461[20], i2461[21] )
  i2460.gateFit = i2461[22]
  i2460.commandBufferCount = i2461[23]
  i2460.cameraType = i2461[24]
  i2460.enabled = !!i2461[25]
  return i2460
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i2462 = root || request.c( 'ScreenDeltaInputSystem' )
  var i2463 = data
  return i2462
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i2464 = root || request.c( 'MonsterProgressBar' )
  var i2465 = data
  i2464.countSceneMonsters = !!i2465[0]
  i2464.startFound = i2465[1]
  i2464.total = i2465[2]
  request.r(i2465[3], i2465[4], 0, i2464, 'fill')
  request.r(i2465[5], i2465[6], 0, i2464, 'countText')
  request.r(i2465[7], i2465[8], 0, i2464, 'icon')
  i2464.fillSpeed = i2465[9]
  return i2464
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2466 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2467 = data
  i2466.m_ShowMaskGraphic = !!i2467[0]
  return i2466
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i2468 = root || request.c( 'StoryTextView' )
  var i2469 = data
  request.r(i2469[0], i2469[1], 0, i2468, 'label')
  i2468.popDuration = i2469[2]
  i2468.pulseAmount = i2469[3]
  i2468.pulseSpeed = i2469[4]
  i2468.fadeDuration = i2469[5]
  return i2468
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2470 = root || request.c( 'UnityEngine.UI.Button' )
  var i2471 = data
  i2470.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2471[0], i2470.m_OnClick)
  i2470.m_Navigation = request.d('UnityEngine.UI.Navigation', i2471[1], i2470.m_Navigation)
  i2470.m_Transition = i2471[2]
  i2470.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2471[3], i2470.m_Colors)
  i2470.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2471[4], i2470.m_SpriteState)
  i2470.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2471[5], i2470.m_AnimationTriggers)
  i2470.m_Interactable = !!i2471[6]
  request.r(i2471[7], i2471[8], 0, i2470, 'm_TargetGraphic')
  return i2470
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i2472 = root || request.c( 'JumpButton' )
  var i2473 = data
  request.r(i2473[0], i2473[1], 0, i2472, 'character')
  return i2472
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i2474 = root || request.c( 'PlayableJoystick' )
  var i2475 = data
  i2474.handleRange = i2475[0]
  i2474.deadZone = i2475[1]
  i2474.floating = !!i2475[2]
  request.r(i2475[3], i2475[4], 0, i2474, 'background')
  request.r(i2475[5], i2475[6], 0, i2474, 'knob')
  return i2474
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i2476 = root || request.c( 'FMCharacter' )
  var i2477 = data
  request.r(i2477[0], i2477[1], 0, i2476, 'planetTransform')
  request.r(i2477[2], i2477[3], 0, i2476, 'animator')
  request.r(i2477[4], i2477[5], 0, i2476, 'joystick')
  i2476._rotationRate = i2477[6]
  i2476._maxWalkSpeed = i2477[7]
  i2476._maxAcceleration = i2477[8]
  i2476._brakingDecelerationWalking = i2477[9]
  i2476._airControl = i2477[10]
  i2476._jumpImpulse = i2477[11]
  i2476._gravity = new pc.Vec3( i2477[12], i2477[13], i2477[14] )
  i2476._gravityScale = i2477[15]
  request.r(i2477[16], i2477[17], 0, i2476, '_camera')
  i2476.jumpSound = request.d('FMAudio', i2477[18], i2476.jumpSound)
  i2476.stepHeight = i2477[19]
  i2476.sceneryLayers = UnityEngine.LayerMask.FromIntegerValue( i2477[20] )
  return i2476
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i2478 = root || request.c( 'FM3rdInput' )
  var i2479 = data
  request.r(i2479[0], i2479[1], 0, i2478, 'followTarget')
  i2478.followDistance = i2479[2]
  i2478.followMinDistance = i2479[3]
  i2478.followMaxDistance = i2479[4]
  i2478.maxPitch = i2479[5]
  i2478.minPitch = i2479[6]
  i2478.invertLook = !!i2479[7]
  i2478.lookSensitivity = new pc.Vec2( i2479[8], i2479[9] )
  request.r(i2479[10], i2479[11], 0, i2478, 'planetTransform')
  i2478.cameraDistance = i2479[12]
  i2478.cameraRadius = i2479[13]
  i2478.cameraReturnSpeed = i2479[14]
  request.r(i2479[15], i2479[16], 0, i2478, 'cam')
  request.r(i2479[17], i2479[18], 0, i2478, 'lookArea')
  i2478.extraRoll = i2479[19]
  i2478.autoReturnDelay = i2479[20]
  i2478.autoReturnSpeed = i2479[21]
  i2478.defaultPitch = i2479[22]
  i2478.enableAutoReturn = !!i2479[23]
  i2478.forwardSpeedMultiplier = i2479[24]
  i2478.backwardSpeedMultiplier = i2479[25]
  return i2478
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i2480 = root || request.c( 'FindMonsterPlayerControl' )
  var i2481 = data
  request.r(i2481[0], i2481[1], 0, i2480, 'playerSO')
  request.r(i2481[2], i2481[3], 0, i2480, 'playerBase')
  request.r(i2481[4], i2481[5], 0, i2480, 'morphRoot')
  request.r(i2481[6], i2481[7], 0, i2480, 'poopFx')
  request.r(i2481[8], i2481[9], 0, i2480, 'poopRoot')
  request.r(i2481[10], i2481[11], 0, i2480, 'trailSpeed')
  i2480.popSound = request.d('FMAudio', i2481[12], i2480.popSound)
  i2480.respawnBelowY = i2481[13]
  return i2480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i2482 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i2483 = data
  i2482.enabled = !!i2483[0]
  i2482.center = new pc.Vec3( i2483[1], i2483[2], i2483[3] )
  i2482.radius = i2483[4]
  i2482.height = i2483[5]
  i2482.minMoveDistance = i2483[6]
  i2482.skinWidth = i2483[7]
  i2482.enableOverlapRecovery = !!i2483[8]
  return i2482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2485 = data
  request.r(i2485[0], i2485[1], 0, i2484, 'sharedMesh')
  var i2487 = i2485[2]
  var i2486 = []
  for(var i = 0; i < i2487.length; i += 2) {
  request.r(i2487[i + 0], i2487[i + 1], 2, i2486, '')
  }
  i2484.bones = i2486
  i2484.updateWhenOffscreen = !!i2485[3]
  i2484.localBounds = i2485[4]
  request.r(i2485[5], i2485[6], 0, i2484, 'rootBone')
  var i2489 = i2485[7]
  var i2488 = []
  for(var i = 0; i < i2489.length; i += 1) {
    i2488.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2489[i + 0]) );
  }
  i2484.blendShapesWeights = i2488
  i2484.enabled = !!i2485[8]
  request.r(i2485[9], i2485[10], 0, i2484, 'sharedMaterial')
  var i2491 = i2485[11]
  var i2490 = []
  for(var i = 0; i < i2491.length; i += 2) {
  request.r(i2491[i + 0], i2491[i + 1], 2, i2490, '')
  }
  i2484.sharedMaterials = i2490
  i2484.receiveShadows = !!i2485[12]
  i2484.shadowCastingMode = i2485[13]
  i2484.sortingLayerID = i2485[14]
  i2484.sortingOrder = i2485[15]
  i2484.lightmapIndex = i2485[16]
  i2484.lightmapSceneIndex = i2485[17]
  i2484.lightmapScaleOffset = new pc.Vec4( i2485[18], i2485[19], i2485[20], i2485[21] )
  i2484.lightProbeUsage = i2485[22]
  i2484.reflectionProbeUsage = i2485[23]
  return i2484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2495 = data
  i2494.weight = i2495[0]
  return i2494
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i2496 = root || request.c( 'CharacterFootstep' )
  var i2497 = data
  request.r(i2497[0], i2497[1], 0, i2496, 'ecmCharacter')
  i2496.audioSource = request.d('FMAudio', i2497[2], i2496.audioSource)
  i2496.speed = i2497[3]
  return i2496
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2498 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2499 = data
  request.r(i2499[0], i2499[1], 0, i2498, 'm_FirstSelected')
  i2498.m_sendNavigationEvents = !!i2499[2]
  i2498.m_DragThreshold = i2499[3]
  return i2498
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2500 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2501 = data
  i2500.m_HorizontalAxis = i2501[0]
  i2500.m_VerticalAxis = i2501[1]
  i2500.m_SubmitButton = i2501[2]
  i2500.m_CancelButton = i2501[3]
  i2500.m_InputActionsPerSecond = i2501[4]
  i2500.m_RepeatDelay = i2501[5]
  i2500.m_ForceModuleActive = !!i2501[6]
  i2500.m_SendPointerHoverToParent = !!i2501[7]
  return i2500
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i2502 = root || request.c( 'PlayableAudio' )
  var i2503 = data
  request.r(i2503[0], i2503[1], 0, i2502, 'source')
  request.r(i2503[2], i2503[3], 0, i2502, 'buttonClick')
  return i2502
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2504 = root || request.c( 'LunaController' )
  var i2505 = data
  i2504.LimitTimePlay = !!i2505[0]
  i2504.TimePlay = i2505[1]
  i2504.LimitClick = !!i2505[2]
  i2504.MaxClick = i2505[3]
  request.r(i2505[4], i2505[5], 0, i2504, 'BGM')
  request.r(i2505[6], i2505[7], 0, i2504, 'musicSource')
  i2504.musicVolume = i2505[8]
  var i2507 = i2505[9]
  var i2506 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2507.length; i += 2) {
  request.r(i2507[i + 0], i2507[i + 1], 1, i2506, '')
  }
  i2504.CTA = i2506
  request.r(i2505[10], i2505[11], 0, i2504, 'endCard')
  request.r(i2505[12], i2505[13], 0, i2504, 'clickLimitCard')
  return i2504
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i2510 = root || request.c( 'PointerHand' )
  var i2511 = data
  request.r(i2511[0], i2511[1], 0, i2510, 'pivot')
  request.r(i2511[2], i2511[3], 0, i2510, 'visual')
  request.r(i2511[4], i2511[5], 0, i2510, 'ripple')
  i2510.height = i2511[6]
  i2510.fingerDirection = new pc.Vec2( i2511[7], i2511[8] )
  i2510.cycle = i2511[9]
  i2510.pause = i2511[10]
  i2510.liftDistance = i2511[11]
  i2510.rippleScale = i2511[12]
  i2510.appearDuration = i2511[13]
  return i2510
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i2512 = root || request.c( 'ShineBurst' )
  var i2513 = data
  request.r(i2513[0], i2513[1], 0, i2512, 'sprite')
  i2512.duration = i2513[2]
  i2512.startScale = i2513[3]
  i2512.endScale = i2513[4]
  return i2512
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i2514 = root || request.c( 'ScreenTransition' )
  var i2515 = data
  request.r(i2515[0], i2515[1], 0, i2514, 'overlay')
  request.r(i2515[2], i2515[3], 0, i2514, 'glow')
  request.r(i2515[4], i2515[5], 0, i2514, 'swirl')
  request.r(i2515[6], i2515[7], 0, i2514, 'swirlInner')
  request.r(i2515[8], i2515[9], 0, i2514, 'flash')
  var i2517 = i2515[10]
  var i2516 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2517.length; i += 2) {
  request.r(i2517[i + 0], i2517[i + 1], 1, i2516, '')
  }
  i2514.sparkles = i2516
  request.r(i2515[11], i2515[12], 0, i2514, 'vortex')
  var i2519 = i2515[13]
  var i2518 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2519.length; i += 2) {
  request.r(i2519[i + 0], i2519[i + 1], 1, i2518, '')
  }
  i2514.vortexArms = i2518
  i2514.coverDuration = i2515[14]
  i2514.holdDuration = i2515[15]
  i2514.revealDuration = i2515[16]
  i2514.swirlSpeed = i2515[17]
  i2514.swirlMaxScale = i2515[18]
  i2514.sparkleRadius = i2515[19]
  i2514.sparkleInnerRadius = i2515[20]
  i2514.overlayPulseColor = new pc.Color(i2515[21], i2515[22], i2515[23], i2515[24])
  i2514.vortexSpeed = i2515[25]
  i2514.sparkleSpin = i2515[26]
  request.r(i2515[27], i2515[28], 0, i2514, 'warpCamera')
  i2514.warpFov = i2515[29]
  request.r(i2515[30], i2515[31], 0, i2514, 'cameraRig')
  i2514.rollDegrees = i2515[32]
  return i2514
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i2522 = root || request.c( 'MorphHuntStory' )
  var i2523 = data
  request.r(i2523[0], i2523[1], 0, i2522, 'player')
  request.r(i2523[2], i2523[3], 0, i2522, 'look')
  var i2525 = i2523[4]
  var i2524 = []
  for(var i = 0; i < i2525.length; i += 2) {
  request.r(i2525[i + 0], i2525[i + 1], 2, i2524, '')
  }
  i2522.morphs = i2524
  var i2527 = i2523[5]
  var i2526 = []
  for(var i = 0; i < i2527.length; i += 2) {
  request.r(i2527[i + 0], i2527[i + 1], 2, i2526, '')
  }
  i2522.finalIcons = i2526
  request.r(i2523[6], i2523[7], 0, i2522, 'startLookAt')
  i2522.startPitch = i2523[8]
  request.r(i2523[9], i2523[10], 0, i2522, 'hand')
  i2522.handOffset = new pc.Vec3( i2523[11], i2523[12], i2523[13] )
  request.r(i2523[14], i2523[15], 0, i2522, 'storyText')
  request.r(i2523[16], i2523[17], 0, i2522, 'unlockText')
  request.r(i2523[18], i2523[19], 0, i2522, 'shine')
  request.r(i2523[20], i2523[21], 0, i2522, 'finalPanel')
  request.r(i2523[22], i2523[23], 0, i2522, 'snow')
  var i2529 = i2523[24]
  var i2528 = []
  for(var i = 0; i < i2529.length; i += 2) {
  request.r(i2529[i + 0], i2529[i + 1], 2, i2528, '')
  }
  i2522.confetti = i2528
  i2522.introText = i2523[25]
  i2522.unlockedFormat = i2523[26]
  i2522.introDelay = i2523[27]
  i2522.handHideDistance = i2523[28]
  i2522.finalDuration = i2523[29]
  return i2522
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i2536 = root || request.c( 'PlayableFrame' )
  var i2537 = data
  request.r(i2537[0], i2537[1], 0, i2536, 'popRoot')
  i2536.popDuration = i2537[2]
  return i2536
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i2538 = root || request.c( 'ControlsTutorial' )
  var i2539 = data
  request.r(i2539[0], i2539[1], 0, i2538, 'player')
  request.r(i2539[2], i2539[3], 0, i2538, 'look')
  request.r(i2539[4], i2539[5], 0, i2538, 'hand')
  request.r(i2539[6], i2539[7], 0, i2538, 'text')
  request.r(i2539[8], i2539[9], 0, i2538, 'viewFrom')
  request.r(i2539[10], i2539[11], 0, i2538, 'viewTo')
  request.r(i2539[12], i2539[13], 0, i2538, 'joystickRing')
  request.r(i2539[14], i2539[15], 0, i2538, 'jumpButton')
  i2538.viewText = i2539[16]
  i2538.moveText = i2539[17]
  i2538.jumpText = i2539[18]
  i2538.lookDegrees = i2539[19]
  i2538.moveDistance = i2539[20]
  i2538.jumps = i2539[21]
  i2538.jumpStep = !!i2539[22]
  i2538.startDelay = i2539[23]
  i2538.stepGap = i2539[24]
  i2538.swipeDuration = i2539[25]
  i2538.joystickSwipe = i2539[26]
  return i2538
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i2540 = root || request.c( 'HiddenMonster' )
  var i2541 = data
  request.r(i2541[0], i2541[1], 0, i2540, 'checkMark')
  request.r(i2541[2], i2541[3], 0, i2540, 'claimFx')
  return i2540
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i2542 = root || request.c( 'BarrelFailWatcher' )
  var i2543 = data
  request.r(i2543[0], i2543[1], 0, i2542, 'player')
  request.r(i2543[2], i2543[3], 0, i2542, 'target')
  i2542.zoneCenter = new pc.Vec3( i2543[4], i2543[5], i2543[6] )
  i2542.zoneSize = new pc.Vec3( i2543[7], i2543[8], i2543[9] )
  i2542.floorY = i2543[10]
  i2542.floorTolerance = i2543[11]
  i2542.minRise = i2543[12]
  i2542.voidY = i2543[13]
  request.r(i2543[14], i2543[15], 0, i2542, 'failText')
  i2542.message = i2543[16]
  i2542.showDuration = i2543[17]
  i2542.failSound = request.d('FMAudio', i2543[18], i2542.failSound)
  return i2542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2545 = data
  i2544.ambientIntensity = i2545[0]
  i2544.reflectionIntensity = i2545[1]
  i2544.ambientMode = i2545[2]
  i2544.ambientLight = new pc.Color(i2545[3], i2545[4], i2545[5], i2545[6])
  i2544.ambientSkyColor = new pc.Color(i2545[7], i2545[8], i2545[9], i2545[10])
  i2544.ambientGroundColor = new pc.Color(i2545[11], i2545[12], i2545[13], i2545[14])
  i2544.ambientEquatorColor = new pc.Color(i2545[15], i2545[16], i2545[17], i2545[18])
  i2544.fogColor = new pc.Color(i2545[19], i2545[20], i2545[21], i2545[22])
  i2544.fogEndDistance = i2545[23]
  i2544.fogStartDistance = i2545[24]
  i2544.fogDensity = i2545[25]
  i2544.fog = !!i2545[26]
  request.r(i2545[27], i2545[28], 0, i2544, 'skybox')
  i2544.fogMode = i2545[29]
  var i2547 = i2545[30]
  var i2546 = []
  for(var i = 0; i < i2547.length; i += 1) {
    i2546.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2547[i + 0]) );
  }
  i2544.lightmaps = i2546
  i2544.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2545[31], i2544.lightProbes)
  i2544.lightmapsMode = i2545[32]
  i2544.mixedBakeMode = i2545[33]
  i2544.environmentLightingMode = i2545[34]
  i2544.ambientProbe = new pc.SphericalHarmonicsL2(i2545[35])
  request.r(i2545[36], i2545[37], 0, i2544, 'customReflection')
  request.r(i2545[38], i2545[39], 0, i2544, 'defaultReflection')
  i2544.defaultReflectionMode = i2545[40]
  i2544.defaultReflectionResolution = i2545[41]
  i2544.sunLightObjectId = i2545[42]
  i2544.pixelLightCount = i2545[43]
  i2544.defaultReflectionHDR = !!i2545[44]
  i2544.hasLightDataAsset = !!i2545[45]
  i2544.hasManualGenerate = !!i2545[46]
  return i2544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2551 = data
  request.r(i2551[0], i2551[1], 0, i2550, 'lightmapColor')
  request.r(i2551[2], i2551[3], 0, i2550, 'lightmapDirection')
  request.r(i2551[4], i2551[5], 0, i2550, 'shadowMask')
  return i2550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2552 = root || new UnityEngine.LightProbes()
  var i2553 = data
  return i2552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2559 = data
  var i2561 = i2559[0]
  var i2560 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2561.length; i += 1) {
    i2560.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2561[i + 0]));
  }
  i2558.ShaderCompilationErrors = i2560
  i2558.name = i2559[1]
  i2558.guid = i2559[2]
  var i2563 = i2559[3]
  var i2562 = []
  for(var i = 0; i < i2563.length; i += 1) {
    i2562.push( i2563[i + 0] );
  }
  i2558.shaderDefinedKeywords = i2562
  var i2565 = i2559[4]
  var i2564 = []
  for(var i = 0; i < i2565.length; i += 1) {
    i2564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2565[i + 0]) );
  }
  i2558.passes = i2564
  var i2567 = i2559[5]
  var i2566 = []
  for(var i = 0; i < i2567.length; i += 1) {
    i2566.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2567[i + 0]) );
  }
  i2558.usePasses = i2566
  var i2569 = i2559[6]
  var i2568 = []
  for(var i = 0; i < i2569.length; i += 1) {
    i2568.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2569[i + 0]) );
  }
  i2558.defaultParameterValues = i2568
  request.r(i2559[7], i2559[8], 0, i2558, 'unityFallbackShader')
  i2558.readDepth = !!i2559[9]
  i2558.hasDepthOnlyPass = !!i2559[10]
  i2558.isCreatedByShaderGraph = !!i2559[11]
  i2558.disableBatching = !!i2559[12]
  i2558.compiled = !!i2559[13]
  return i2558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2573 = data
  i2572.shaderName = i2573[0]
  i2572.errorMessage = i2573[1]
  return i2572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2578 = root || new pc.UnityShaderPass()
  var i2579 = data
  i2578.id = i2579[0]
  i2578.subShaderIndex = i2579[1]
  i2578.name = i2579[2]
  i2578.passType = i2579[3]
  i2578.grabPassTextureName = i2579[4]
  i2578.usePass = !!i2579[5]
  i2578.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[6], i2578.zTest)
  i2578.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[7], i2578.zWrite)
  i2578.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[8], i2578.culling)
  i2578.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2579[9], i2578.blending)
  i2578.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2579[10], i2578.alphaBlending)
  i2578.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[11], i2578.colorWriteMask)
  i2578.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[12], i2578.offsetUnits)
  i2578.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[13], i2578.offsetFactor)
  i2578.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[14], i2578.stencilRef)
  i2578.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[15], i2578.stencilReadMask)
  i2578.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[16], i2578.stencilWriteMask)
  i2578.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2579[17], i2578.stencilOp)
  i2578.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2579[18], i2578.stencilOpFront)
  i2578.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2579[19], i2578.stencilOpBack)
  var i2581 = i2579[20]
  var i2580 = []
  for(var i = 0; i < i2581.length; i += 1) {
    i2580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2581[i + 0]) );
  }
  i2578.tags = i2580
  var i2583 = i2579[21]
  var i2582 = []
  for(var i = 0; i < i2583.length; i += 1) {
    i2582.push( i2583[i + 0] );
  }
  i2578.passDefinedKeywords = i2582
  var i2585 = i2579[22]
  var i2584 = []
  for(var i = 0; i < i2585.length; i += 1) {
    i2584.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2585[i + 0]) );
  }
  i2578.passDefinedKeywordGroups = i2584
  var i2587 = i2579[23]
  var i2586 = []
  for(var i = 0; i < i2587.length; i += 1) {
    i2586.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2587[i + 0]) );
  }
  i2578.variants = i2586
  var i2589 = i2579[24]
  var i2588 = []
  for(var i = 0; i < i2589.length; i += 1) {
    i2588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2589[i + 0]) );
  }
  i2578.excludedVariants = i2588
  i2578.hasDepthReader = !!i2579[25]
  return i2578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2591 = data
  i2590.val = i2591[0]
  i2590.name = i2591[1]
  return i2590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2593 = data
  i2592.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2593[0], i2592.src)
  i2592.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2593[1], i2592.dst)
  i2592.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2593[2], i2592.op)
  return i2592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2595 = data
  i2594.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2595[0], i2594.pass)
  i2594.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2595[1], i2594.fail)
  i2594.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2595[2], i2594.zFail)
  i2594.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2595[3], i2594.comp)
  return i2594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2599 = data
  i2598.name = i2599[0]
  i2598.value = i2599[1]
  return i2598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2603 = data
  var i2605 = i2603[0]
  var i2604 = []
  for(var i = 0; i < i2605.length; i += 1) {
    i2604.push( i2605[i + 0] );
  }
  i2602.keywords = i2604
  i2602.hasDiscard = !!i2603[1]
  return i2602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2609 = data
  i2608.passId = i2609[0]
  i2608.subShaderIndex = i2609[1]
  var i2611 = i2609[2]
  var i2610 = []
  for(var i = 0; i < i2611.length; i += 1) {
    i2610.push( i2611[i + 0] );
  }
  i2608.keywords = i2610
  i2608.vertexProgram = i2609[3]
  i2608.fragmentProgram = i2609[4]
  i2608.exportedForWebGl2 = !!i2609[5]
  i2608.readDepth = !!i2609[6]
  return i2608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2615 = data
  request.r(i2615[0], i2615[1], 0, i2614, 'shader')
  i2614.pass = i2615[2]
  return i2614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2619 = data
  i2618.name = i2619[0]
  i2618.type = i2619[1]
  i2618.value = new pc.Vec4( i2619[2], i2619[3], i2619[4], i2619[5] )
  i2618.textureValue = i2619[6]
  i2618.shaderPropertyFlag = i2619[7]
  return i2618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2621 = data
  i2620.name = i2621[0]
  request.r(i2621[1], i2621[2], 0, i2620, 'texture')
  i2620.aabb = i2621[3]
  i2620.vertices = i2621[4]
  i2620.triangles = i2621[5]
  i2620.textureRect = UnityEngine.Rect.MinMaxRect(i2621[6], i2621[7], i2621[8], i2621[9])
  i2620.packedRect = UnityEngine.Rect.MinMaxRect(i2621[10], i2621[11], i2621[12], i2621[13])
  i2620.border = new pc.Vec4( i2621[14], i2621[15], i2621[16], i2621[17] )
  i2620.transparency = i2621[18]
  i2620.bounds = i2621[19]
  i2620.pixelsPerUnit = i2621[20]
  i2620.textureWidth = i2621[21]
  i2620.textureHeight = i2621[22]
  i2620.nativeSize = new pc.Vec2( i2621[23], i2621[24] )
  i2620.pivot = new pc.Vec2( i2621[25], i2621[26] )
  i2620.textureRectOffset = new pc.Vec2( i2621[27], i2621[28] )
  return i2620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2623 = data
  i2622.name = i2623[0]
  return i2622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2625 = data
  i2624.name = i2625[0]
  i2624.wrapMode = i2625[1]
  i2624.isLooping = !!i2625[2]
  i2624.length = i2625[3]
  var i2627 = i2625[4]
  var i2626 = []
  for(var i = 0; i < i2627.length; i += 1) {
    i2626.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2627[i + 0]) );
  }
  i2624.curves = i2626
  var i2629 = i2625[5]
  var i2628 = []
  for(var i = 0; i < i2629.length; i += 1) {
    i2628.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2629[i + 0]) );
  }
  i2624.events = i2628
  i2624.halfPrecision = !!i2625[6]
  i2624._frameRate = i2625[7]
  i2624.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2625[8], i2624.localBounds)
  i2624.hasMuscleCurves = !!i2625[9]
  var i2631 = i2625[10]
  var i2630 = []
  for(var i = 0; i < i2631.length; i += 1) {
    i2630.push( i2631[i + 0] );
  }
  i2624.clipMuscleConstant = i2630
  i2624.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2625[11], i2624.clipBindingConstant)
  return i2624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2635 = data
  i2634.path = i2635[0]
  i2634.hash = i2635[1]
  i2634.componentType = i2635[2]
  i2634.property = i2635[3]
  i2634.keys = i2635[4]
  var i2637 = i2635[5]
  var i2636 = []
  for(var i = 0; i < i2637.length; i += 1) {
    i2636.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2637[i + 0]) );
  }
  i2634.objectReferenceKeys = i2636
  return i2634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2641 = data
  i2640.time = i2641[0]
  request.r(i2641[1], i2641[2], 0, i2640, 'value')
  return i2640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2645 = data
  i2644.functionName = i2645[0]
  i2644.floatParameter = i2645[1]
  i2644.intParameter = i2645[2]
  i2644.stringParameter = i2645[3]
  request.r(i2645[4], i2645[5], 0, i2644, 'objectReferenceParameter')
  i2644.time = i2645[6]
  return i2644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2647 = data
  i2646.center = new pc.Vec3( i2647[0], i2647[1], i2647[2] )
  i2646.extends = new pc.Vec3( i2647[3], i2647[4], i2647[5] )
  return i2646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2651 = data
  var i2653 = i2651[0]
  var i2652 = []
  for(var i = 0; i < i2653.length; i += 1) {
    i2652.push( i2653[i + 0] );
  }
  i2650.genericBindings = i2652
  var i2655 = i2651[1]
  var i2654 = []
  for(var i = 0; i < i2655.length; i += 1) {
    i2654.push( i2655[i + 0] );
  }
  i2650.pptrCurveMapping = i2654
  return i2650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i2656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i2657 = data
  i2656.name = i2657[0]
  i2656.blendParameter = i2657[1]
  i2656.blendParameterY = i2657[2]
  i2656.blendType = i2657[3]
  var i2659 = i2657[4]
  var i2658 = []
  for(var i = 0; i < i2659.length; i += 1) {
    i2658.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i2659[i + 0]) );
  }
  i2656.children = i2658
  i2656.useAutomaticThresholds = !!i2657[5]
  i2656.minThreshold = i2657[6]
  i2656.maxThreshold = i2657[7]
  return i2656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i2662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i2663 = data
  request.r(i2663[0], i2663[1], 0, i2662, 'motion')
  i2662.threshold = i2663[2]
  i2662.position = new pc.Vec2( i2663[3], i2663[4] )
  i2662.timeScale = i2663[5]
  i2662.cycleOffset = i2663[6]
  i2662.directBlendParameter = i2663[7]
  i2662.mirror = !!i2663[8]
  return i2662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2665 = data
  i2664.name = i2665[0]
  var i2667 = i2665[1]
  var i2666 = []
  for(var i = 0; i < i2667.length; i += 1) {
    i2666.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2667[i + 0]) );
  }
  i2664.layers = i2666
  var i2669 = i2665[2]
  var i2668 = []
  for(var i = 0; i < i2669.length; i += 1) {
    i2668.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2669[i + 0]) );
  }
  i2664.parameters = i2668
  i2664.animationClips = i2665[3]
  i2664.avatarUnsupported = i2665[4]
  return i2664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2673 = data
  i2672.name = i2673[0]
  i2672.defaultWeight = i2673[1]
  i2672.blendingMode = i2673[2]
  i2672.avatarMask = i2673[3]
  i2672.syncedLayerIndex = i2673[4]
  i2672.syncedLayerAffectsTiming = !!i2673[5]
  i2672.syncedLayers = i2673[6]
  i2672.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2673[7], i2672.stateMachine)
  return i2672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2675 = data
  i2674.id = i2675[0]
  i2674.name = i2675[1]
  i2674.path = i2675[2]
  var i2677 = i2675[3]
  var i2676 = []
  for(var i = 0; i < i2677.length; i += 1) {
    i2676.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2677[i + 0]) );
  }
  i2674.states = i2676
  var i2679 = i2675[4]
  var i2678 = []
  for(var i = 0; i < i2679.length; i += 1) {
    i2678.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2679[i + 0]) );
  }
  i2674.machines = i2678
  var i2681 = i2675[5]
  var i2680 = []
  for(var i = 0; i < i2681.length; i += 1) {
    i2680.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2681[i + 0]) );
  }
  i2674.entryStateTransitions = i2680
  var i2683 = i2675[6]
  var i2682 = []
  for(var i = 0; i < i2683.length; i += 1) {
    i2682.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2683[i + 0]) );
  }
  i2674.exitStateTransitions = i2682
  var i2685 = i2675[7]
  var i2684 = []
  for(var i = 0; i < i2685.length; i += 1) {
    i2684.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2685[i + 0]) );
  }
  i2674.anyStateTransitions = i2684
  i2674.defaultStateId = i2675[8]
  return i2674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2689 = data
  i2688.id = i2689[0]
  i2688.name = i2689[1]
  i2688.cycleOffset = i2689[2]
  i2688.cycleOffsetParameter = i2689[3]
  i2688.cycleOffsetParameterActive = !!i2689[4]
  i2688.mirror = !!i2689[5]
  i2688.mirrorParameter = i2689[6]
  i2688.mirrorParameterActive = !!i2689[7]
  i2688.motionId = i2689[8]
  i2688.nameHash = i2689[9]
  i2688.fullPathHash = i2689[10]
  i2688.speed = i2689[11]
  i2688.speedParameter = i2689[12]
  i2688.speedParameterActive = !!i2689[13]
  i2688.tag = i2689[14]
  i2688.tagHash = i2689[15]
  i2688.writeDefaultValues = !!i2689[16]
  var i2691 = i2689[17]
  var i2690 = []
  for(var i = 0; i < i2691.length; i += 2) {
  request.r(i2691[i + 0], i2691[i + 1], 2, i2690, '')
  }
  i2688.behaviours = i2690
  var i2693 = i2689[18]
  var i2692 = []
  for(var i = 0; i < i2693.length; i += 1) {
    i2692.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2693[i + 0]) );
  }
  i2688.transitions = i2692
  return i2688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2699 = data
  i2698.fullPath = i2699[0]
  i2698.canTransitionToSelf = !!i2699[1]
  i2698.duration = i2699[2]
  i2698.exitTime = i2699[3]
  i2698.hasExitTime = !!i2699[4]
  i2698.hasFixedDuration = !!i2699[5]
  i2698.interruptionSource = i2699[6]
  i2698.offset = i2699[7]
  i2698.orderedInterruption = !!i2699[8]
  i2698.destinationStateId = i2699[9]
  i2698.isExit = !!i2699[10]
  i2698.mute = !!i2699[11]
  i2698.solo = !!i2699[12]
  var i2701 = i2699[13]
  var i2700 = []
  for(var i = 0; i < i2701.length; i += 1) {
    i2700.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2701[i + 0]) );
  }
  i2698.conditions = i2700
  return i2698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2705 = data
  i2704.mode = i2705[0]
  i2704.parameter = i2705[1]
  i2704.threshold = i2705[2]
  return i2704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2711 = data
  i2710.destinationStateId = i2711[0]
  i2710.isExit = !!i2711[1]
  i2710.mute = !!i2711[2]
  i2710.solo = !!i2711[3]
  var i2713 = i2711[4]
  var i2712 = []
  for(var i = 0; i < i2713.length; i += 1) {
    i2712.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2713[i + 0]) );
  }
  i2710.conditions = i2712
  return i2710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2717 = data
  i2716.defaultBool = !!i2717[0]
  i2716.defaultFloat = i2717[1]
  i2716.defaultInt = i2717[2]
  i2716.name = i2717[3]
  i2716.nameHash = i2717[4]
  i2716.type = i2717[5]
  return i2716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i2718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i2719 = data
  i2718.name = i2719[0]
  request.r(i2719[1], i2719[2], 0, i2718, '_runtimeAnimatorController')
  var i2721 = i2719[3]
  var i2720 = []
  for(var i = 0; i < i2721.length; i += 2) {
  request.r(i2721[i + 0], i2721[i + 1], 2, i2720, '')
  }
  i2718._originalAnimationClips = i2720
  var i2723 = i2719[4]
  var i2722 = []
  for(var i = 0; i < i2723.length; i += 2) {
  request.r(i2723[i + 0], i2723[i + 1], 2, i2722, '')
  }
  i2718._overrideAnimationClips = i2722
  var i2725 = i2719[5]
  var i2724 = []
  for(var i = 0; i < i2725.length; i += 2) {
  request.r(i2725[i + 0], i2725[i + 1], 2, i2724, '')
  }
  i2718._animationClips = i2724
  var i2727 = i2719[6]
  var i2726 = []
  for(var i = 0; i < i2727.length; i += 1) {
    i2726.push( request.d('UnityEngine.AnimationClipPair', i2727[i + 0]) );
  }
  i2718._animationClipPairs = i2726
  return i2718
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i2732 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i2733 = data
  request.r(i2733[0], i2733[1], 0, i2732, 'originalClip')
  request.r(i2733[2], i2733[3], 0, i2732, 'overrideClip')
  return i2732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2735 = data
  i2734.name = i2735[0]
  i2734.bytes64 = i2735[1]
  i2734.data = i2735[2]
  return i2734
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2736 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2737 = data
  i2736.normalStyle = i2737[0]
  i2736.normalSpacingOffset = i2737[1]
  i2736.boldStyle = i2737[2]
  i2736.boldSpacing = i2737[3]
  i2736.italicStyle = i2737[4]
  i2736.tabSize = i2737[5]
  request.r(i2737[6], i2737[7], 0, i2736, 'atlas')
  i2736.m_SourceFontFileGUID = i2737[8]
  i2736.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2737[9], i2736.m_CreationSettings)
  request.r(i2737[10], i2737[11], 0, i2736, 'm_SourceFontFile')
  i2736.m_SourceFontFilePath = i2737[12]
  i2736.m_AtlasPopulationMode = i2737[13]
  i2736.InternalDynamicOS = !!i2737[14]
  var i2739 = i2737[15]
  var i2738 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2739.length; i += 1) {
    i2738.add(request.d('UnityEngine.TextCore.Glyph', i2739[i + 0]));
  }
  i2736.m_GlyphTable = i2738
  var i2741 = i2737[16]
  var i2740 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2741.length; i += 1) {
    i2740.add(request.d('TMPro.TMP_Character', i2741[i + 0]));
  }
  i2736.m_CharacterTable = i2740
  var i2743 = i2737[17]
  var i2742 = []
  for(var i = 0; i < i2743.length; i += 2) {
  request.r(i2743[i + 0], i2743[i + 1], 2, i2742, '')
  }
  i2736.m_AtlasTextures = i2742
  i2736.m_AtlasTextureIndex = i2737[18]
  i2736.m_IsMultiAtlasTexturesEnabled = !!i2737[19]
  i2736.m_GetFontFeatures = !!i2737[20]
  i2736.m_ClearDynamicDataOnBuild = !!i2737[21]
  i2736.m_AtlasWidth = i2737[22]
  i2736.m_AtlasHeight = i2737[23]
  i2736.m_AtlasPadding = i2737[24]
  i2736.m_AtlasRenderMode = i2737[25]
  var i2745 = i2737[26]
  var i2744 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2745.length; i += 1) {
    i2744.add(request.d('UnityEngine.TextCore.GlyphRect', i2745[i + 0]));
  }
  i2736.m_UsedGlyphRects = i2744
  var i2747 = i2737[27]
  var i2746 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2747.length; i += 1) {
    i2746.add(request.d('UnityEngine.TextCore.GlyphRect', i2747[i + 0]));
  }
  i2736.m_FreeGlyphRects = i2746
  i2736.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2737[28], i2736.m_FontFeatureTable)
  i2736.m_ShouldReimportFontFeatures = !!i2737[29]
  var i2749 = i2737[30]
  var i2748 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2749.length; i += 2) {
  request.r(i2749[i + 0], i2749[i + 1], 1, i2748, '')
  }
  i2736.m_FallbackFontAssetTable = i2748
  var i2751 = i2737[31]
  var i2750 = []
  for(var i = 0; i < i2751.length; i += 1) {
    i2750.push( request.d('TMPro.TMP_FontWeightPair', i2751[i + 0]) );
  }
  i2736.m_FontWeightTable = i2750
  var i2753 = i2737[32]
  var i2752 = []
  for(var i = 0; i < i2753.length; i += 1) {
    i2752.push( request.d('TMPro.TMP_FontWeightPair', i2753[i + 0]) );
  }
  i2736.fontWeights = i2752
  i2736.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2737[33], i2736.m_fontInfo)
  var i2755 = i2737[34]
  var i2754 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2755.length; i += 1) {
    i2754.add(request.d('TMPro.TMP_Glyph', i2755[i + 0]));
  }
  i2736.m_glyphInfoList = i2754
  i2736.m_KerningTable = request.d('TMPro.KerningTable', i2737[35], i2736.m_KerningTable)
  var i2757 = i2737[36]
  var i2756 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2757.length; i += 2) {
  request.r(i2757[i + 0], i2757[i + 1], 1, i2756, '')
  }
  i2736.fallbackFontAssets = i2756
  i2736.m_Version = i2737[37]
  i2736.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2737[38], i2736.m_FaceInfo)
  request.r(i2737[39], i2737[40], 0, i2736, 'm_Material')
  return i2736
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2758 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2759 = data
  i2758.sourceFontFileName = i2759[0]
  i2758.sourceFontFileGUID = i2759[1]
  i2758.faceIndex = i2759[2]
  i2758.pointSizeSamplingMode = i2759[3]
  i2758.pointSize = i2759[4]
  i2758.padding = i2759[5]
  i2758.paddingMode = i2759[6]
  i2758.packingMode = i2759[7]
  i2758.atlasWidth = i2759[8]
  i2758.atlasHeight = i2759[9]
  i2758.characterSetSelectionMode = i2759[10]
  i2758.characterSequence = i2759[11]
  i2758.referencedFontAssetGUID = i2759[12]
  i2758.referencedTextAssetGUID = i2759[13]
  i2758.fontStyle = i2759[14]
  i2758.fontStyleModifier = i2759[15]
  i2758.renderMode = i2759[16]
  i2758.includeFontFeatures = !!i2759[17]
  return i2758
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2762 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2763 = data
  i2762.m_Index = i2763[0]
  i2762.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2763[1], i2762.m_Metrics)
  i2762.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2763[2], i2762.m_GlyphRect)
  i2762.m_Scale = i2763[3]
  i2762.m_AtlasIndex = i2763[4]
  i2762.m_ClassDefinitionType = i2763[5]
  return i2762
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2764 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2765 = data
  i2764.m_Width = i2765[0]
  i2764.m_Height = i2765[1]
  i2764.m_HorizontalBearingX = i2765[2]
  i2764.m_HorizontalBearingY = i2765[3]
  i2764.m_HorizontalAdvance = i2765[4]
  return i2764
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2766 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2767 = data
  i2766.m_X = i2767[0]
  i2766.m_Y = i2767[1]
  i2766.m_Width = i2767[2]
  i2766.m_Height = i2767[3]
  return i2766
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2770 = root || request.c( 'TMPro.TMP_Character' )
  var i2771 = data
  i2770.m_ElementType = i2771[0]
  i2770.m_Unicode = i2771[1]
  i2770.m_GlyphIndex = i2771[2]
  i2770.m_Scale = i2771[3]
  return i2770
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2776 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2777 = data
  var i2779 = i2777[0]
  var i2778 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2779.length; i += 1) {
    i2778.add(request.d('TMPro.MultipleSubstitutionRecord', i2779[i + 0]));
  }
  i2776.m_MultipleSubstitutionRecords = i2778
  var i2781 = i2777[1]
  var i2780 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2781.length; i += 1) {
    i2780.add(request.d('TMPro.LigatureSubstitutionRecord', i2781[i + 0]));
  }
  i2776.m_LigatureSubstitutionRecords = i2780
  var i2783 = i2777[2]
  var i2782 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2783.length; i += 1) {
    i2782.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2783[i + 0]));
  }
  i2776.m_GlyphPairAdjustmentRecords = i2782
  var i2785 = i2777[3]
  var i2784 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2785.length; i += 1) {
    i2784.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2785[i + 0]));
  }
  i2776.m_MarkToBaseAdjustmentRecords = i2784
  var i2787 = i2777[4]
  var i2786 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2787.length; i += 1) {
    i2786.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2787[i + 0]));
  }
  i2776.m_MarkToMarkAdjustmentRecords = i2786
  return i2776
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2790 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2791 = data
  i2790.m_TargetGlyphID = i2791[0]
  i2790.m_SubstituteGlyphIDs = i2791[1]
  return i2790
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2794 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2795 = data
  i2794.m_ComponentGlyphIDs = i2795[0]
  i2794.m_LigatureGlyphID = i2795[1]
  return i2794
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2798 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2799 = data
  i2798.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2799[0], i2798.m_FirstAdjustmentRecord)
  i2798.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2799[1], i2798.m_SecondAdjustmentRecord)
  i2798.m_FeatureLookupFlags = i2799[2]
  return i2798
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2800 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2801 = data
  i2800.m_GlyphIndex = i2801[0]
  i2800.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2801[1], i2800.m_GlyphValueRecord)
  return i2800
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2802 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2803 = data
  i2802.m_XPlacement = i2803[0]
  i2802.m_YPlacement = i2803[1]
  i2802.m_XAdvance = i2803[2]
  i2802.m_YAdvance = i2803[3]
  return i2802
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2806 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2807 = data
  i2806.m_BaseGlyphID = i2807[0]
  i2806.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2807[1], i2806.m_BaseGlyphAnchorPoint)
  i2806.m_MarkGlyphID = i2807[2]
  i2806.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2807[3], i2806.m_MarkPositionAdjustment)
  return i2806
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2808 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2809 = data
  i2808.m_XCoordinate = i2809[0]
  i2808.m_YCoordinate = i2809[1]
  return i2808
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2810 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2811 = data
  i2810.m_XPositionAdjustment = i2811[0]
  i2810.m_YPositionAdjustment = i2811[1]
  return i2810
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2814 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2815 = data
  i2814.m_BaseMarkGlyphID = i2815[0]
  i2814.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2815[1], i2814.m_BaseMarkGlyphAnchorPoint)
  i2814.m_CombiningMarkGlyphID = i2815[2]
  i2814.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2815[3], i2814.m_CombiningMarkPositionAdjustment)
  return i2814
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2820 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2821 = data
  request.r(i2821[0], i2821[1], 0, i2820, 'regularTypeface')
  request.r(i2821[2], i2821[3], 0, i2820, 'italicTypeface')
  return i2820
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2822 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2823 = data
  i2822.Name = i2823[0]
  i2822.PointSize = i2823[1]
  i2822.Scale = i2823[2]
  i2822.CharacterCount = i2823[3]
  i2822.LineHeight = i2823[4]
  i2822.Baseline = i2823[5]
  i2822.Ascender = i2823[6]
  i2822.CapHeight = i2823[7]
  i2822.Descender = i2823[8]
  i2822.CenterLine = i2823[9]
  i2822.SuperscriptOffset = i2823[10]
  i2822.SubscriptOffset = i2823[11]
  i2822.SubSize = i2823[12]
  i2822.Underline = i2823[13]
  i2822.UnderlineThickness = i2823[14]
  i2822.strikethrough = i2823[15]
  i2822.strikethroughThickness = i2823[16]
  i2822.TabWidth = i2823[17]
  i2822.Padding = i2823[18]
  i2822.AtlasWidth = i2823[19]
  i2822.AtlasHeight = i2823[20]
  return i2822
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2826 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2827 = data
  i2826.id = i2827[0]
  i2826.x = i2827[1]
  i2826.y = i2827[2]
  i2826.width = i2827[3]
  i2826.height = i2827[4]
  i2826.xOffset = i2827[5]
  i2826.yOffset = i2827[6]
  i2826.xAdvance = i2827[7]
  i2826.scale = i2827[8]
  return i2826
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2828 = root || request.c( 'TMPro.KerningTable' )
  var i2829 = data
  var i2831 = i2829[0]
  var i2830 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2831.length; i += 1) {
    i2830.add(request.d('TMPro.KerningPair', i2831[i + 0]));
  }
  i2828.kerningPairs = i2830
  return i2828
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2834 = root || request.c( 'TMPro.KerningPair' )
  var i2835 = data
  i2834.xOffset = i2835[0]
  i2834.m_FirstGlyph = i2835[1]
  i2834.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2835[2], i2834.m_FirstGlyphAdjustments)
  i2834.m_SecondGlyph = i2835[3]
  i2834.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2835[4], i2834.m_SecondGlyphAdjustments)
  i2834.m_IgnoreSpacingAdjustments = !!i2835[5]
  return i2834
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2836 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2837 = data
  i2836.m_FaceIndex = i2837[0]
  i2836.m_FamilyName = i2837[1]
  i2836.m_StyleName = i2837[2]
  i2836.m_PointSize = i2837[3]
  i2836.m_Scale = i2837[4]
  i2836.m_UnitsPerEM = i2837[5]
  i2836.m_LineHeight = i2837[6]
  i2836.m_AscentLine = i2837[7]
  i2836.m_CapLine = i2837[8]
  i2836.m_MeanLine = i2837[9]
  i2836.m_Baseline = i2837[10]
  i2836.m_DescentLine = i2837[11]
  i2836.m_SuperscriptOffset = i2837[12]
  i2836.m_SuperscriptSize = i2837[13]
  i2836.m_SubscriptOffset = i2837[14]
  i2836.m_SubscriptSize = i2837[15]
  i2836.m_UnderlineOffset = i2837[16]
  i2836.m_UnderlineThickness = i2837[17]
  i2836.m_StrikethroughOffset = i2837[18]
  i2836.m_StrikethroughThickness = i2837[19]
  i2836.m_TabWidth = i2837[20]
  return i2836
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i2838 = root || request.c( 'PlayerSO' )
  var i2839 = data
  i2838.maxSpeed = i2839[0]
  i2838.jumpImpulse = i2839[1]
  return i2838
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i2840 = root || request.c( 'FindMonsterDatabase' )
  var i2841 = data
  var i2843 = i2841[0]
  var i2842 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i2843.length; i += 2) {
  request.r(i2843[i + 0], i2843[i + 1], 1, i2842, '')
  }
  i2840.database = i2842
  return i2840
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i2846 = root || request.c( 'MonsterSO' )
  var i2847 = data
  i2846.id = i2847[0]
  i2846.displayName = i2847[1]
  request.r(i2847[2], i2847[3], 0, i2846, 'icon')
  request.r(i2847[4], i2847[5], 0, i2846, 'prefab')
  return i2846
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2848 = root || request.c( 'TMPro.TMP_Settings' )
  var i2849 = data
  i2848.assetVersion = i2849[0]
  i2848.m_TextWrappingMode = i2849[1]
  i2848.m_enableKerning = !!i2849[2]
  var i2851 = i2849[3]
  var i2850 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2851.length; i += 1) {
    i2850.add(i2851[i + 0]);
  }
  i2848.m_ActiveFontFeatures = i2850
  i2848.m_enableExtraPadding = !!i2849[4]
  i2848.m_enableTintAllSprites = !!i2849[5]
  i2848.m_enableParseEscapeCharacters = !!i2849[6]
  i2848.m_EnableRaycastTarget = !!i2849[7]
  i2848.m_GetFontFeaturesAtRuntime = !!i2849[8]
  i2848.m_missingGlyphCharacter = i2849[9]
  i2848.m_ClearDynamicDataOnBuild = !!i2849[10]
  i2848.m_warningsDisabled = !!i2849[11]
  request.r(i2849[12], i2849[13], 0, i2848, 'm_defaultFontAsset')
  i2848.m_defaultFontAssetPath = i2849[14]
  i2848.m_defaultFontSize = i2849[15]
  i2848.m_defaultAutoSizeMinRatio = i2849[16]
  i2848.m_defaultAutoSizeMaxRatio = i2849[17]
  i2848.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2849[18], i2849[19] )
  i2848.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2849[20], i2849[21] )
  i2848.m_autoSizeTextContainer = !!i2849[22]
  i2848.m_IsTextObjectScaleStatic = !!i2849[23]
  var i2853 = i2849[24]
  var i2852 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2853.length; i += 2) {
  request.r(i2853[i + 0], i2853[i + 1], 1, i2852, '')
  }
  i2848.m_fallbackFontAssets = i2852
  i2848.m_matchMaterialPreset = !!i2849[25]
  i2848.m_HideSubTextObjects = !!i2849[26]
  request.r(i2849[27], i2849[28], 0, i2848, 'm_defaultSpriteAsset')
  i2848.m_defaultSpriteAssetPath = i2849[29]
  i2848.m_enableEmojiSupport = !!i2849[30]
  i2848.m_MissingCharacterSpriteUnicode = i2849[31]
  var i2855 = i2849[32]
  var i2854 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2855.length; i += 2) {
  request.r(i2855[i + 0], i2855[i + 1], 1, i2854, '')
  }
  i2848.m_EmojiFallbackTextAssets = i2854
  i2848.m_defaultColorGradientPresetsPath = i2849[33]
  request.r(i2849[34], i2849[35], 0, i2848, 'm_defaultStyleSheet')
  i2848.m_StyleSheetsResourcePath = i2849[36]
  request.r(i2849[37], i2849[38], 0, i2848, 'm_leadingCharacters')
  request.r(i2849[39], i2849[40], 0, i2848, 'm_followingCharacters')
  i2848.m_UseModernHangulLineBreakingRules = !!i2849[41]
  return i2848
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2858 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2859 = data
  request.r(i2859[0], i2859[1], 0, i2858, 'spriteSheet')
  var i2861 = i2859[2]
  var i2860 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2861.length; i += 1) {
    i2860.add(request.d('TMPro.TMP_Sprite', i2861[i + 0]));
  }
  i2858.spriteInfoList = i2860
  var i2863 = i2859[3]
  var i2862 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2863.length; i += 2) {
  request.r(i2863[i + 0], i2863[i + 1], 1, i2862, '')
  }
  i2858.fallbackSpriteAssets = i2862
  var i2865 = i2859[4]
  var i2864 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2865.length; i += 1) {
    i2864.add(request.d('TMPro.TMP_SpriteCharacter', i2865[i + 0]));
  }
  i2858.m_SpriteCharacterTable = i2864
  var i2867 = i2859[5]
  var i2866 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2867.length; i += 1) {
    i2866.add(request.d('TMPro.TMP_SpriteGlyph', i2867[i + 0]));
  }
  i2858.m_GlyphTable = i2866
  i2858.m_Version = i2859[6]
  i2858.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2859[7], i2858.m_FaceInfo)
  request.r(i2859[8], i2859[9], 0, i2858, 'm_Material')
  return i2858
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2870 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2871 = data
  i2870.name = i2871[0]
  i2870.hashCode = i2871[1]
  i2870.unicode = i2871[2]
  i2870.pivot = new pc.Vec2( i2871[3], i2871[4] )
  request.r(i2871[5], i2871[6], 0, i2870, 'sprite')
  i2870.id = i2871[7]
  i2870.x = i2871[8]
  i2870.y = i2871[9]
  i2870.width = i2871[10]
  i2870.height = i2871[11]
  i2870.xOffset = i2871[12]
  i2870.yOffset = i2871[13]
  i2870.xAdvance = i2871[14]
  i2870.scale = i2871[15]
  return i2870
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2876 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2877 = data
  i2876.m_Name = i2877[0]
  i2876.m_ElementType = i2877[1]
  i2876.m_Unicode = i2877[2]
  i2876.m_GlyphIndex = i2877[3]
  i2876.m_Scale = i2877[4]
  return i2876
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2880 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2881 = data
  request.r(i2881[0], i2881[1], 0, i2880, 'sprite')
  i2880.m_Index = i2881[2]
  i2880.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2881[3], i2880.m_Metrics)
  i2880.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2881[4], i2880.m_GlyphRect)
  i2880.m_Scale = i2881[5]
  i2880.m_AtlasIndex = i2881[6]
  i2880.m_ClassDefinitionType = i2881[7]
  return i2880
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2882 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2883 = data
  var i2885 = i2883[0]
  var i2884 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2885.length; i += 1) {
    i2884.add(request.d('TMPro.TMP_Style', i2885[i + 0]));
  }
  i2882.m_StyleList = i2884
  return i2882
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2888 = root || request.c( 'TMPro.TMP_Style' )
  var i2889 = data
  i2888.m_Name = i2889[0]
  i2888.m_HashCode = i2889[1]
  i2888.m_OpeningDefinition = i2889[2]
  i2888.m_ClosingDefinition = i2889[3]
  i2888.m_OpeningTagArray = i2889[4]
  i2888.m_ClosingTagArray = i2889[5]
  return i2888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2891 = data
  var i2893 = i2891[0]
  var i2892 = []
  for(var i = 0; i < i2893.length; i += 1) {
    i2892.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2893[i + 0]) );
  }
  i2890.files = i2892
  i2890.componentToPrefabIds = i2891[1]
  return i2890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2897 = data
  i2896.path = i2897[0]
  request.r(i2897[1], i2897[2], 0, i2896, 'unityObject')
  return i2896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2899 = data
  var i2901 = i2899[0]
  var i2900 = []
  for(var i = 0; i < i2901.length; i += 1) {
    i2900.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2901[i + 0]) );
  }
  i2898.scriptsExecutionOrder = i2900
  var i2903 = i2899[1]
  var i2902 = []
  for(var i = 0; i < i2903.length; i += 1) {
    i2902.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2903[i + 0]) );
  }
  i2898.sortingLayers = i2902
  var i2905 = i2899[2]
  var i2904 = []
  for(var i = 0; i < i2905.length; i += 1) {
    i2904.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2905[i + 0]) );
  }
  i2898.cullingLayers = i2904
  i2898.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2899[3], i2898.timeSettings)
  i2898.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2899[4], i2898.physicsSettings)
  i2898.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2899[5], i2898.physics2DSettings)
  i2898.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2899[6], i2898.qualitySettings)
  i2898.enableRealtimeShadows = !!i2899[7]
  i2898.enableAutoInstancing = !!i2899[8]
  i2898.enableStaticBatching = !!i2899[9]
  i2898.enableDynamicBatching = !!i2899[10]
  i2898.usePreservativeDynamicBatching = !!i2899[11]
  i2898.lightmapEncodingQuality = i2899[12]
  i2898.desiredColorSpace = i2899[13]
  var i2907 = i2899[14]
  var i2906 = []
  for(var i = 0; i < i2907.length; i += 1) {
    i2906.push( i2907[i + 0] );
  }
  i2898.allTags = i2906
  return i2898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2911 = data
  i2910.name = i2911[0]
  i2910.value = i2911[1]
  return i2910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2914 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2915 = data
  i2914.id = i2915[0]
  i2914.name = i2915[1]
  i2914.value = i2915[2]
  return i2914
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2919 = data
  i2918.id = i2919[0]
  i2918.name = i2919[1]
  return i2918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2921 = data
  i2920.fixedDeltaTime = i2921[0]
  i2920.maximumDeltaTime = i2921[1]
  i2920.timeScale = i2921[2]
  i2920.maximumParticleTimestep = i2921[3]
  return i2920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2923 = data
  i2922.gravity = new pc.Vec3( i2923[0], i2923[1], i2923[2] )
  i2922.defaultSolverIterations = i2923[3]
  i2922.bounceThreshold = i2923[4]
  i2922.autoSyncTransforms = !!i2923[5]
  i2922.autoSimulation = !!i2923[6]
  var i2925 = i2923[7]
  var i2924 = []
  for(var i = 0; i < i2925.length; i += 1) {
    i2924.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2925[i + 0]) );
  }
  i2922.collisionMatrix = i2924
  return i2922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2929 = data
  i2928.enabled = !!i2929[0]
  i2928.layerId = i2929[1]
  i2928.otherLayerId = i2929[2]
  return i2928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2931 = data
  request.r(i2931[0], i2931[1], 0, i2930, 'material')
  i2930.gravity = new pc.Vec2( i2931[2], i2931[3] )
  i2930.positionIterations = i2931[4]
  i2930.velocityIterations = i2931[5]
  i2930.velocityThreshold = i2931[6]
  i2930.maxLinearCorrection = i2931[7]
  i2930.maxAngularCorrection = i2931[8]
  i2930.maxTranslationSpeed = i2931[9]
  i2930.maxRotationSpeed = i2931[10]
  i2930.baumgarteScale = i2931[11]
  i2930.baumgarteTOIScale = i2931[12]
  i2930.timeToSleep = i2931[13]
  i2930.linearSleepTolerance = i2931[14]
  i2930.angularSleepTolerance = i2931[15]
  i2930.defaultContactOffset = i2931[16]
  i2930.autoSimulation = !!i2931[17]
  i2930.queriesHitTriggers = !!i2931[18]
  i2930.queriesStartInColliders = !!i2931[19]
  i2930.callbacksOnDisable = !!i2931[20]
  i2930.reuseCollisionCallbacks = !!i2931[21]
  i2930.autoSyncTransforms = !!i2931[22]
  var i2933 = i2931[23]
  var i2932 = []
  for(var i = 0; i < i2933.length; i += 1) {
    i2932.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2933[i + 0]) );
  }
  i2930.collisionMatrix = i2932
  return i2930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2937 = data
  i2936.enabled = !!i2937[0]
  i2936.layerId = i2937[1]
  i2936.otherLayerId = i2937[2]
  return i2936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2939 = data
  var i2941 = i2939[0]
  var i2940 = []
  for(var i = 0; i < i2941.length; i += 1) {
    i2940.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2941[i + 0]) );
  }
  i2938.qualityLevels = i2940
  var i2943 = i2939[1]
  var i2942 = []
  for(var i = 0; i < i2943.length; i += 1) {
    i2942.push( i2943[i + 0] );
  }
  i2938.names = i2942
  i2938.shadows = i2939[2]
  i2938.anisotropicFiltering = i2939[3]
  i2938.antiAliasing = i2939[4]
  i2938.lodBias = i2939[5]
  i2938.shadowCascades = i2939[6]
  i2938.shadowDistance = i2939[7]
  i2938.shadowmaskMode = i2939[8]
  i2938.shadowProjection = i2939[9]
  i2938.shadowResolution = i2939[10]
  i2938.softParticles = !!i2939[11]
  i2938.softVegetation = !!i2939[12]
  i2938.activeColorSpace = i2939[13]
  i2938.desiredColorSpace = i2939[14]
  i2938.masterTextureLimit = i2939[15]
  i2938.maxQueuedFrames = i2939[16]
  i2938.particleRaycastBudget = i2939[17]
  i2938.pixelLightCount = i2939[18]
  i2938.realtimeReflectionProbes = !!i2939[19]
  i2938.shadowCascade2Split = i2939[20]
  i2938.shadowCascade4Split = new pc.Vec3( i2939[21], i2939[22], i2939[23] )
  i2938.streamingMipmapsActive = !!i2939[24]
  i2938.vSyncCount = i2939[25]
  i2938.asyncUploadBufferSize = i2939[26]
  i2938.asyncUploadTimeSlice = i2939[27]
  i2938.billboardsFaceCameraPosition = !!i2939[28]
  i2938.shadowNearPlaneOffset = i2939[29]
  i2938.streamingMipmapsMemoryBudget = i2939[30]
  i2938.maximumLODLevel = i2939[31]
  i2938.streamingMipmapsAddAllCameras = !!i2939[32]
  i2938.streamingMipmapsMaxLevelReduction = i2939[33]
  i2938.streamingMipmapsRenderersPerFrame = i2939[34]
  i2938.resolutionScalingFixedDPIFactor = i2939[35]
  i2938.streamingMipmapsMaxFileIORequests = i2939[36]
  i2938.currentQualityLevel = i2939[37]
  return i2938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2949 = data
  i2948.weight = i2949[0]
  i2948.vertices = i2949[1]
  i2948.normals = i2949[2]
  i2948.tangents = i2949[3]
  return i2948
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2950 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2951 = data
  i2950.xPlacement = i2951[0]
  i2950.yPlacement = i2951[1]
  i2950.xAdvance = i2951[2]
  i2950.yAdvance = i2951[3]
  return i2950
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6}}

Deserializers.requiredComponents = {"77":[78],"79":[78],"80":[78],"81":[78],"82":[78],"83":[78],"84":[57],"85":[42],"86":[39],"87":[39],"88":[39],"89":[39],"90":[39],"91":[39],"92":[93],"94":[93],"95":[93],"96":[93],"97":[93],"98":[93],"99":[93],"100":[93],"101":[93],"102":[93],"103":[93],"104":[93],"105":[93],"106":[42],"107":[18],"108":[109],"110":[109],"23":[22],"50":[56],"38":[37],"111":[25],"112":[19],"113":[42],"114":[115],"116":[22],"117":[30,22],"118":[18],"119":[30,22],"120":[22],"121":[22],"122":[18,22],"34":[22,30],"123":[124],"125":[124],"126":[124],"127":[22],"128":[22],"27":[23],"28":[30,22],"129":[22],"25":[23],"130":[22],"131":[22],"132":[22],"133":[22],"134":[22],"135":[22],"136":[22],"46":[22],"137":[22],"138":[30,22],"139":[22],"140":[22],"141":[22],"142":[22],"143":[30,22],"144":[22],"145":[59],"146":[59],"60":[59],"147":[59],"148":[42],"149":[42]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.MonoBehaviour","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonster","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.AudioSource","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.AnimatorOverrideController","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","ScaleYoyo","GameButton","HideButton","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.MeshCollider","UnityEngine.BoxCollider","SolidBox","UnityEngine.Rigidbody","UnityEngine.CapsuleCollider","UnityEngine.Light","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","UnityEngine.UI.Mask","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","FM3rdInput","UnityEngine.GameObject","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableAudio","LunaController","PointerHand","ShineBurst","ScreenTransition","MorphHuntStory","PlayableFrame","ControlsTutorial","BarrelFailWatcher","UnityEditor.Animations.BlendTree","UnityEngine.AnimationClip","MonsterSO","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AutoCanvasScaler","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SBFM_V10";

Deserializers.lunaInitializationTime = "12/07/2026 10:26:15";

Deserializers.lunaDaysRunning = "0.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_SBFM_V12_HoaiTT";

Deserializers.lunaAppID = "41535";

Deserializers.projectId = "615cdf55e9a014a459946a20d8336191";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1649";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4205";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.SBFM_V10";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "b4a69e75-95e0-47ff-b511-8126d97b2df4";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

