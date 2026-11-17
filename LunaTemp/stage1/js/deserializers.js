var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2190 = root || request.c( 'UnityEngine.JointSpring' )
  var i2191 = data
  i2190.spring = i2191[0]
  i2190.damper = i2191[1]
  i2190.targetPosition = i2191[2]
  return i2190
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2192 = root || request.c( 'UnityEngine.JointMotor' )
  var i2193 = data
  i2192.m_TargetVelocity = i2193[0]
  i2192.m_Force = i2193[1]
  i2192.m_FreeSpin = i2193[2]
  return i2192
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2194 = root || request.c( 'UnityEngine.JointLimits' )
  var i2195 = data
  i2194.m_Min = i2195[0]
  i2194.m_Max = i2195[1]
  i2194.m_Bounciness = i2195[2]
  i2194.m_BounceMinVelocity = i2195[3]
  i2194.m_ContactDistance = i2195[4]
  i2194.minBounce = i2195[5]
  i2194.maxBounce = i2195[6]
  return i2194
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2196 = root || request.c( 'UnityEngine.JointDrive' )
  var i2197 = data
  i2196.m_PositionSpring = i2197[0]
  i2196.m_PositionDamper = i2197[1]
  i2196.m_MaximumForce = i2197[2]
  i2196.m_UseAcceleration = i2197[3]
  return i2196
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2198 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2199 = data
  i2198.m_Spring = i2199[0]
  i2198.m_Damper = i2199[1]
  return i2198
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2200 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2201 = data
  i2200.m_Limit = i2201[0]
  i2200.m_Bounciness = i2201[1]
  i2200.m_ContactDistance = i2201[2]
  return i2200
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2202 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2203 = data
  i2202.m_ExtremumSlip = i2203[0]
  i2202.m_ExtremumValue = i2203[1]
  i2202.m_AsymptoteSlip = i2203[2]
  i2202.m_AsymptoteValue = i2203[3]
  i2202.m_Stiffness = i2203[4]
  return i2202
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2204 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2205 = data
  i2204.m_LowerAngle = i2205[0]
  i2204.m_UpperAngle = i2205[1]
  return i2204
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2206 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2207 = data
  i2206.m_MotorSpeed = i2207[0]
  i2206.m_MaximumMotorTorque = i2207[1]
  return i2206
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2208 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2209 = data
  i2208.m_DampingRatio = i2209[0]
  i2208.m_Frequency = i2209[1]
  i2208.m_Angle = i2209[2]
  return i2208
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2210 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2211 = data
  i2210.m_LowerTranslation = i2211[0]
  i2210.m_UpperTranslation = i2211[1]
  return i2210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2213 = data
  i2212.position = new pc.Vec3( i2213[0], i2213[1], i2213[2] )
  i2212.scale = new pc.Vec3( i2213[3], i2213[4], i2213[5] )
  i2212.rotation = new pc.Quat(i2213[6], i2213[7], i2213[8], i2213[9])
  return i2212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2215 = data
  request.r(i2215[0], i2215[1], 0, i2214, 'additionalVertexStreams')
  i2214.enabled = !!i2215[2]
  request.r(i2215[3], i2215[4], 0, i2214, 'sharedMaterial')
  var i2217 = i2215[5]
  var i2216 = []
  for(var i = 0; i < i2217.length; i += 2) {
  request.r(i2217[i + 0], i2217[i + 1], 2, i2216, '')
  }
  i2214.sharedMaterials = i2216
  i2214.receiveShadows = !!i2215[6]
  i2214.shadowCastingMode = i2215[7]
  i2214.sortingLayerID = i2215[8]
  i2214.sortingOrder = i2215[9]
  i2214.lightmapIndex = i2215[10]
  i2214.lightmapSceneIndex = i2215[11]
  i2214.lightmapScaleOffset = new pc.Vec4( i2215[12], i2215[13], i2215[14], i2215[15] )
  i2214.lightProbeUsage = i2215[16]
  i2214.reflectionProbeUsage = i2215[17]
  return i2214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2221 = data
  request.r(i2221[0], i2221[1], 0, i2220, 'sharedMesh')
  return i2220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2223 = data
  request.r(i2223[0], i2223[1], 0, i2222, 'sharedMesh')
  i2222.convex = !!i2223[2]
  i2222.enabled = !!i2223[3]
  i2222.isTrigger = !!i2223[4]
  request.r(i2223[5], i2223[6], 0, i2222, 'material')
  return i2222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2225 = data
  i2224.name = i2225[0]
  i2224.tagId = i2225[1]
  i2224.enabled = !!i2225[2]
  i2224.isStatic = !!i2225[3]
  i2224.layer = i2225[4]
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2227 = data
  i2226.center = new pc.Vec3( i2227[0], i2227[1], i2227[2] )
  i2226.size = new pc.Vec3( i2227[3], i2227[4], i2227[5] )
  i2226.enabled = !!i2227[6]
  i2226.isTrigger = !!i2227[7]
  request.r(i2227[8], i2227[9], 0, i2226, 'material')
  return i2226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2228 = root || new pc.UnityMaterial()
  var i2229 = data
  i2228.name = i2229[0]
  request.r(i2229[1], i2229[2], 0, i2228, 'shader')
  i2228.renderQueue = i2229[3]
  i2228.enableInstancing = !!i2229[4]
  var i2231 = i2229[5]
  var i2230 = []
  for(var i = 0; i < i2231.length; i += 1) {
    i2230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2231[i + 0]) );
  }
  i2228.floatParameters = i2230
  var i2233 = i2229[6]
  var i2232 = []
  for(var i = 0; i < i2233.length; i += 1) {
    i2232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2233[i + 0]) );
  }
  i2228.colorParameters = i2232
  var i2235 = i2229[7]
  var i2234 = []
  for(var i = 0; i < i2235.length; i += 1) {
    i2234.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2235[i + 0]) );
  }
  i2228.vectorParameters = i2234
  var i2237 = i2229[8]
  var i2236 = []
  for(var i = 0; i < i2237.length; i += 1) {
    i2236.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2237[i + 0]) );
  }
  i2228.textureParameters = i2236
  var i2239 = i2229[9]
  var i2238 = []
  for(var i = 0; i < i2239.length; i += 1) {
    i2238.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2239[i + 0]) );
  }
  i2228.materialFlags = i2238
  return i2228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2243 = data
  i2242.name = i2243[0]
  i2242.value = i2243[1]
  return i2242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2247 = data
  i2246.name = i2247[0]
  i2246.value = new pc.Color(i2247[1], i2247[2], i2247[3], i2247[4])
  return i2246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2251 = data
  i2250.name = i2251[0]
  i2250.value = new pc.Vec4( i2251[1], i2251[2], i2251[3], i2251[4] )
  return i2250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2255 = data
  i2254.name = i2255[0]
  request.r(i2255[1], i2255[2], 0, i2254, 'value')
  return i2254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2259 = data
  i2258.name = i2259[0]
  i2258.enabled = !!i2259[1]
  return i2258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2261 = data
  i2260.name = i2261[0]
  i2260.width = i2261[1]
  i2260.height = i2261[2]
  i2260.mipmapCount = i2261[3]
  i2260.anisoLevel = i2261[4]
  i2260.filterMode = i2261[5]
  i2260.hdr = !!i2261[6]
  i2260.format = i2261[7]
  i2260.wrapMode = i2261[8]
  i2260.alphaIsTransparency = !!i2261[9]
  i2260.alphaSource = i2261[10]
  i2260.graphicsFormat = i2261[11]
  i2260.sRGBTexture = !!i2261[12]
  i2260.desiredColorSpace = i2261[13]
  i2260.wrapU = i2261[14]
  i2260.wrapV = i2261[15]
  return i2260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2263 = data
  i2262.name = i2263[0]
  i2262.halfPrecision = !!i2263[1]
  i2262.useSimplification = !!i2263[2]
  i2262.useUInt32IndexFormat = !!i2263[3]
  i2262.vertexCount = i2263[4]
  i2262.aabb = i2263[5]
  var i2265 = i2263[6]
  var i2264 = []
  for(var i = 0; i < i2265.length; i += 1) {
    i2264.push( !!i2265[i + 0] );
  }
  i2262.streams = i2264
  i2262.vertices = i2263[7]
  var i2267 = i2263[8]
  var i2266 = []
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2267[i + 0]) );
  }
  i2262.subMeshes = i2266
  var i2269 = i2263[9]
  var i2268 = []
  for(var i = 0; i < i2269.length; i += 16) {
    i2268.push( new pc.Mat4().setData(i2269[i + 0], i2269[i + 1], i2269[i + 2], i2269[i + 3],  i2269[i + 4], i2269[i + 5], i2269[i + 6], i2269[i + 7],  i2269[i + 8], i2269[i + 9], i2269[i + 10], i2269[i + 11],  i2269[i + 12], i2269[i + 13], i2269[i + 14], i2269[i + 15]) );
  }
  i2262.bindposes = i2268
  var i2271 = i2263[10]
  var i2270 = []
  for(var i = 0; i < i2271.length; i += 1) {
    i2270.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2271[i + 0]) );
  }
  i2262.blendShapes = i2270
  return i2262
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2277 = data
  i2276.triangles = i2277[0]
  return i2276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2283 = data
  i2282.name = i2283[0]
  var i2285 = i2283[1]
  var i2284 = []
  for(var i = 0; i < i2285.length; i += 1) {
    i2284.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2285[i + 0]) );
  }
  i2282.frames = i2284
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2287 = data
  i2286.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2287[0], i2286.main)
  i2286.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2287[1], i2286.colorBySpeed)
  i2286.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2287[2], i2286.colorOverLifetime)
  i2286.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2287[3], i2286.emission)
  i2286.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2287[4], i2286.rotationBySpeed)
  i2286.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2287[5], i2286.rotationOverLifetime)
  i2286.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2287[6], i2286.shape)
  i2286.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2287[7], i2286.sizeBySpeed)
  i2286.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2287[8], i2286.sizeOverLifetime)
  i2286.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2287[9], i2286.textureSheetAnimation)
  i2286.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2287[10], i2286.velocityOverLifetime)
  i2286.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2287[11], i2286.noise)
  i2286.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2287[12], i2286.inheritVelocity)
  i2286.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2287[13], i2286.forceOverLifetime)
  i2286.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2287[14], i2286.limitVelocityOverLifetime)
  i2286.useAutoRandomSeed = !!i2287[15]
  i2286.randomSeed = i2287[16]
  return i2286
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2288 = root || new pc.ParticleSystemMain()
  var i2289 = data
  i2288.duration = i2289[0]
  i2288.loop = !!i2289[1]
  i2288.prewarm = !!i2289[2]
  i2288.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[3], i2288.startDelay)
  i2288.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[4], i2288.startLifetime)
  i2288.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[5], i2288.startSpeed)
  i2288.startSize3D = !!i2289[6]
  i2288.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[7], i2288.startSizeX)
  i2288.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[8], i2288.startSizeY)
  i2288.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[9], i2288.startSizeZ)
  i2288.startRotation3D = !!i2289[10]
  i2288.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[11], i2288.startRotationX)
  i2288.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[12], i2288.startRotationY)
  i2288.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[13], i2288.startRotationZ)
  i2288.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2289[14], i2288.startColor)
  i2288.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2289[15], i2288.gravityModifier)
  i2288.simulationSpace = i2289[16]
  request.r(i2289[17], i2289[18], 0, i2288, 'customSimulationSpace')
  i2288.simulationSpeed = i2289[19]
  i2288.useUnscaledTime = !!i2289[20]
  i2288.scalingMode = i2289[21]
  i2288.playOnAwake = !!i2289[22]
  i2288.maxParticles = i2289[23]
  i2288.emitterVelocityMode = i2289[24]
  i2288.stopAction = i2289[25]
  return i2288
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2290 = root || new pc.MinMaxCurve()
  var i2291 = data
  i2290.mode = i2291[0]
  i2290.curveMin = new pc.AnimationCurve( { keys_flow: i2291[1] } )
  i2290.curveMax = new pc.AnimationCurve( { keys_flow: i2291[2] } )
  i2290.curveMultiplier = i2291[3]
  i2290.constantMin = i2291[4]
  i2290.constantMax = i2291[5]
  return i2290
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2292 = root || new pc.MinMaxGradient()
  var i2293 = data
  i2292.mode = i2293[0]
  i2292.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2293[1], i2292.gradientMin)
  i2292.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2293[2], i2292.gradientMax)
  i2292.colorMin = new pc.Color(i2293[3], i2293[4], i2293[5], i2293[6])
  i2292.colorMax = new pc.Color(i2293[7], i2293[8], i2293[9], i2293[10])
  return i2292
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2295 = data
  i2294.mode = i2295[0]
  var i2297 = i2295[1]
  var i2296 = []
  for(var i = 0; i < i2297.length; i += 1) {
    i2296.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2297[i + 0]) );
  }
  i2294.colorKeys = i2296
  var i2299 = i2295[2]
  var i2298 = []
  for(var i = 0; i < i2299.length; i += 1) {
    i2298.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2299[i + 0]) );
  }
  i2294.alphaKeys = i2298
  return i2294
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2300 = root || new pc.ParticleSystemColorBySpeed()
  var i2301 = data
  i2300.enabled = !!i2301[0]
  i2300.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2301[1], i2300.color)
  i2300.range = new pc.Vec2( i2301[2], i2301[3] )
  return i2300
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2305 = data
  i2304.color = new pc.Color(i2305[0], i2305[1], i2305[2], i2305[3])
  i2304.time = i2305[4]
  return i2304
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2309 = data
  i2308.alpha = i2309[0]
  i2308.time = i2309[1]
  return i2308
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2310 = root || new pc.ParticleSystemColorOverLifetime()
  var i2311 = data
  i2310.enabled = !!i2311[0]
  i2310.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2311[1], i2310.color)
  return i2310
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2312 = root || new pc.ParticleSystemEmitter()
  var i2313 = data
  i2312.enabled = !!i2313[0]
  i2312.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2313[1], i2312.rateOverTime)
  i2312.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2313[2], i2312.rateOverDistance)
  var i2315 = i2313[3]
  var i2314 = []
  for(var i = 0; i < i2315.length; i += 1) {
    i2314.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2315[i + 0]) );
  }
  i2312.bursts = i2314
  return i2312
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2318 = root || new pc.ParticleSystemBurst()
  var i2319 = data
  i2318.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2319[0], i2318.count)
  i2318.cycleCount = i2319[1]
  i2318.minCount = i2319[2]
  i2318.maxCount = i2319[3]
  i2318.repeatInterval = i2319[4]
  i2318.time = i2319[5]
  return i2318
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2320 = root || new pc.ParticleSystemRotationBySpeed()
  var i2321 = data
  i2320.enabled = !!i2321[0]
  i2320.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[1], i2320.x)
  i2320.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[2], i2320.y)
  i2320.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2321[3], i2320.z)
  i2320.separateAxes = !!i2321[4]
  i2320.range = new pc.Vec2( i2321[5], i2321[6] )
  return i2320
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2322 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2323 = data
  i2322.enabled = !!i2323[0]
  i2322.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2323[1], i2322.x)
  i2322.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2323[2], i2322.y)
  i2322.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2323[3], i2322.z)
  i2322.separateAxes = !!i2323[4]
  return i2322
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2324 = root || new pc.ParticleSystemShape()
  var i2325 = data
  i2324.enabled = !!i2325[0]
  i2324.shapeType = i2325[1]
  i2324.randomDirectionAmount = i2325[2]
  i2324.sphericalDirectionAmount = i2325[3]
  i2324.randomPositionAmount = i2325[4]
  i2324.alignToDirection = !!i2325[5]
  i2324.radius = i2325[6]
  i2324.radiusMode = i2325[7]
  i2324.radiusSpread = i2325[8]
  i2324.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2325[9], i2324.radiusSpeed)
  i2324.radiusThickness = i2325[10]
  i2324.angle = i2325[11]
  i2324.length = i2325[12]
  i2324.boxThickness = new pc.Vec3( i2325[13], i2325[14], i2325[15] )
  i2324.meshShapeType = i2325[16]
  request.r(i2325[17], i2325[18], 0, i2324, 'mesh')
  request.r(i2325[19], i2325[20], 0, i2324, 'meshRenderer')
  request.r(i2325[21], i2325[22], 0, i2324, 'skinnedMeshRenderer')
  i2324.useMeshMaterialIndex = !!i2325[23]
  i2324.meshMaterialIndex = i2325[24]
  i2324.useMeshColors = !!i2325[25]
  i2324.normalOffset = i2325[26]
  i2324.arc = i2325[27]
  i2324.arcMode = i2325[28]
  i2324.arcSpread = i2325[29]
  i2324.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2325[30], i2324.arcSpeed)
  i2324.donutRadius = i2325[31]
  i2324.position = new pc.Vec3( i2325[32], i2325[33], i2325[34] )
  i2324.rotation = new pc.Vec3( i2325[35], i2325[36], i2325[37] )
  i2324.scale = new pc.Vec3( i2325[38], i2325[39], i2325[40] )
  return i2324
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2326 = root || new pc.ParticleSystemSizeBySpeed()
  var i2327 = data
  i2326.enabled = !!i2327[0]
  i2326.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[1], i2326.x)
  i2326.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[2], i2326.y)
  i2326.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2327[3], i2326.z)
  i2326.separateAxes = !!i2327[4]
  i2326.range = new pc.Vec2( i2327[5], i2327[6] )
  return i2326
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2328 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2329 = data
  i2328.enabled = !!i2329[0]
  i2328.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2329[1], i2328.x)
  i2328.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2329[2], i2328.y)
  i2328.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2329[3], i2328.z)
  i2328.separateAxes = !!i2329[4]
  return i2328
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2330 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2331 = data
  i2330.enabled = !!i2331[0]
  i2330.mode = i2331[1]
  i2330.animation = i2331[2]
  i2330.numTilesX = i2331[3]
  i2330.numTilesY = i2331[4]
  i2330.useRandomRow = !!i2331[5]
  i2330.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2331[6], i2330.frameOverTime)
  i2330.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2331[7], i2330.startFrame)
  i2330.cycleCount = i2331[8]
  i2330.rowIndex = i2331[9]
  i2330.flipU = i2331[10]
  i2330.flipV = i2331[11]
  i2330.spriteCount = i2331[12]
  var i2333 = i2331[13]
  var i2332 = []
  for(var i = 0; i < i2333.length; i += 2) {
  request.r(i2333[i + 0], i2333[i + 1], 2, i2332, '')
  }
  i2330.sprites = i2332
  return i2330
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2336 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2337 = data
  i2336.enabled = !!i2337[0]
  i2336.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[1], i2336.x)
  i2336.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[2], i2336.y)
  i2336.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[3], i2336.z)
  i2336.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[4], i2336.radial)
  i2336.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[5], i2336.speedModifier)
  i2336.space = i2337[6]
  i2336.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[7], i2336.orbitalX)
  i2336.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[8], i2336.orbitalY)
  i2336.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[9], i2336.orbitalZ)
  i2336.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[10], i2336.orbitalOffsetX)
  i2336.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[11], i2336.orbitalOffsetY)
  i2336.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2337[12], i2336.orbitalOffsetZ)
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2338 = root || new pc.ParticleSystemNoise()
  var i2339 = data
  i2338.enabled = !!i2339[0]
  i2338.separateAxes = !!i2339[1]
  i2338.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[2], i2338.strengthX)
  i2338.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[3], i2338.strengthY)
  i2338.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[4], i2338.strengthZ)
  i2338.frequency = i2339[5]
  i2338.damping = !!i2339[6]
  i2338.octaveCount = i2339[7]
  i2338.octaveMultiplier = i2339[8]
  i2338.octaveScale = i2339[9]
  i2338.quality = i2339[10]
  i2338.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[11], i2338.scrollSpeed)
  i2338.scrollSpeedMultiplier = i2339[12]
  i2338.remapEnabled = !!i2339[13]
  i2338.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[14], i2338.remapX)
  i2338.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[15], i2338.remapY)
  i2338.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[16], i2338.remapZ)
  i2338.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[17], i2338.positionAmount)
  i2338.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[18], i2338.rotationAmount)
  i2338.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2339[19], i2338.sizeAmount)
  return i2338
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2340 = root || new pc.ParticleSystemInheritVelocity()
  var i2341 = data
  i2340.enabled = !!i2341[0]
  i2340.mode = i2341[1]
  i2340.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2341[2], i2340.curve)
  return i2340
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2342 = root || new pc.ParticleSystemForceOverLifetime()
  var i2343 = data
  i2342.enabled = !!i2343[0]
  i2342.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[1], i2342.x)
  i2342.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[2], i2342.y)
  i2342.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2343[3], i2342.z)
  i2342.space = i2343[4]
  i2342.randomized = !!i2343[5]
  return i2342
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2344 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2345 = data
  i2344.enabled = !!i2345[0]
  i2344.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2345[1], i2344.limit)
  i2344.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2345[2], i2344.limitX)
  i2344.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2345[3], i2344.limitY)
  i2344.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2345[4], i2344.limitZ)
  i2344.dampen = i2345[5]
  i2344.separateAxes = !!i2345[6]
  i2344.space = i2345[7]
  i2344.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2345[8], i2344.drag)
  i2344.multiplyDragByParticleSize = !!i2345[9]
  i2344.multiplyDragByParticleVelocity = !!i2345[10]
  return i2344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2347 = data
  request.r(i2347[0], i2347[1], 0, i2346, 'mesh')
  i2346.meshCount = i2347[2]
  i2346.activeVertexStreamsCount = i2347[3]
  i2346.alignment = i2347[4]
  i2346.renderMode = i2347[5]
  i2346.sortMode = i2347[6]
  i2346.lengthScale = i2347[7]
  i2346.velocityScale = i2347[8]
  i2346.cameraVelocityScale = i2347[9]
  i2346.normalDirection = i2347[10]
  i2346.sortingFudge = i2347[11]
  i2346.minParticleSize = i2347[12]
  i2346.maxParticleSize = i2347[13]
  i2346.pivot = new pc.Vec3( i2347[14], i2347[15], i2347[16] )
  request.r(i2347[17], i2347[18], 0, i2346, 'trailMaterial')
  i2346.applyActiveColorSpace = !!i2347[19]
  i2346.enabled = !!i2347[20]
  request.r(i2347[21], i2347[22], 0, i2346, 'sharedMaterial')
  var i2349 = i2347[23]
  var i2348 = []
  for(var i = 0; i < i2349.length; i += 2) {
  request.r(i2349[i + 0], i2349[i + 1], 2, i2348, '')
  }
  i2346.sharedMaterials = i2348
  i2346.receiveShadows = !!i2347[24]
  i2346.shadowCastingMode = i2347[25]
  i2346.sortingLayerID = i2347[26]
  i2346.sortingOrder = i2347[27]
  i2346.lightmapIndex = i2347[28]
  i2346.lightmapSceneIndex = i2347[29]
  i2346.lightmapScaleOffset = new pc.Vec4( i2347[30], i2347[31], i2347[32], i2347[33] )
  i2346.lightProbeUsage = i2347[34]
  i2346.reflectionProbeUsage = i2347[35]
  return i2346
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i2350 = root || request.c( 'FindMonsterManager' )
  var i2351 = data
  request.r(i2351[0], i2351[1], 0, i2350, 'database')
  var i2353 = i2351[2]
  var i2352 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2353.length; i += 2) {
  request.r(i2353[i + 0], i2353[i + 1], 1, i2352, '')
  }
  i2350.listRespawn = i2352
  request.r(i2351[3], i2351[4], 0, i2350, 'playerTransform')
  request.r(i2351[5], i2351[6], 0, i2350, 'targetTutorial')
  request.r(i2351[7], i2351[8], 0, i2350, 'arrowTut')
  i2350.guideToNext = !!i2351[9]
  var i2355 = i2351[10]
  var i2354 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i2355.length; i += 2) {
  request.r(i2355[i + 0], i2355[i + 1], 1, i2354, '')
  }
  i2350.monsters = i2354
  i2350.playerTouchSize = new pc.Vec3( i2351[11], i2351[12], i2351[13] )
  request.r(i2351[14], i2351[15], 0, i2350, 'hiddenMonsterPanel')
  return i2350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i2360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i2361 = data
  i2360.textureMode = i2361[0]
  i2360.alignment = i2361[1]
  i2360.widthCurve = new pc.AnimationCurve( { keys_flow: i2361[2] } )
  i2360.colorGradient = i2361[3] ? new pc.ColorGradient(i2361[3][0], i2361[3][1], i2361[3][2]) : null
  var i2363 = i2361[4]
  var i2362 = []
  for(var i = 0; i < i2363.length; i += 3) {
    i2362.push( new pc.Vec3( i2363[i + 0], i2363[i + 1], i2363[i + 2] ) );
  }
  i2360.positions = i2362
  i2360.positionCount = i2361[5]
  i2360.widthMultiplier = i2361[6]
  i2360.startWidth = i2361[7]
  i2360.endWidth = i2361[8]
  i2360.numCornerVertices = i2361[9]
  i2360.numCapVertices = i2361[10]
  i2360.useWorldSpace = !!i2361[11]
  i2360.loop = !!i2361[12]
  i2360.startColor = new pc.Color(i2361[13], i2361[14], i2361[15], i2361[16])
  i2360.endColor = new pc.Color(i2361[17], i2361[18], i2361[19], i2361[20])
  i2360.generateLightingData = !!i2361[21]
  i2360.enabled = !!i2361[22]
  request.r(i2361[23], i2361[24], 0, i2360, 'sharedMaterial')
  var i2365 = i2361[25]
  var i2364 = []
  for(var i = 0; i < i2365.length; i += 2) {
  request.r(i2365[i + 0], i2365[i + 1], 2, i2364, '')
  }
  i2360.sharedMaterials = i2364
  i2360.receiveShadows = !!i2361[26]
  i2360.shadowCastingMode = i2361[27]
  i2360.sortingLayerID = i2361[28]
  i2360.sortingOrder = i2361[29]
  i2360.lightmapIndex = i2361[30]
  i2360.lightmapSceneIndex = i2361[31]
  i2360.lightmapScaleOffset = new pc.Vec4( i2361[32], i2361[33], i2361[34], i2361[35] )
  i2360.lightProbeUsage = i2361[36]
  i2360.reflectionProbeUsage = i2361[37]
  return i2360
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i2368 = root || request.c( 'TurtorialArrow' )
  var i2369 = data
  request.r(i2369[0], i2369[1], 0, i2368, 'lineRenderer')
  i2368.offset = new pc.Vec3( i2369[2], i2369[3], i2369[4] )
  i2368.planetSegments = i2369[5]
  return i2368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2371 = data
  request.r(i2371[0], i2371[1], 0, i2370, 'animatorController')
  request.r(i2371[2], i2371[3], 0, i2370, 'avatar')
  i2370.updateMode = i2371[4]
  i2370.hasTransformHierarchy = !!i2371[5]
  i2370.applyRootMotion = !!i2371[6]
  var i2373 = i2371[7]
  var i2372 = []
  for(var i = 0; i < i2373.length; i += 2) {
  request.r(i2373[i + 0], i2373[i + 1], 2, i2372, '')
  }
  i2370.humanBones = i2372
  i2370.enabled = !!i2371[8]
  return i2370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2377 = data
  request.r(i2377[0], i2377[1], 0, i2376, 'clip')
  request.r(i2377[2], i2377[3], 0, i2376, 'outputAudioMixerGroup')
  i2376.playOnAwake = !!i2377[4]
  i2376.loop = !!i2377[5]
  i2376.time = i2377[6]
  i2376.volume = i2377[7]
  i2376.pitch = i2377[8]
  i2376.enabled = !!i2377[9]
  return i2376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2378 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2379 = data
  i2378.pivot = new pc.Vec2( i2379[0], i2379[1] )
  i2378.anchorMin = new pc.Vec2( i2379[2], i2379[3] )
  i2378.anchorMax = new pc.Vec2( i2379[4], i2379[5] )
  i2378.sizeDelta = new pc.Vec2( i2379[6], i2379[7] )
  i2378.anchoredPosition3D = new pc.Vec3( i2379[8], i2379[9], i2379[10] )
  i2378.rotation = new pc.Quat(i2379[11], i2379[12], i2379[13], i2379[14])
  i2378.scale = new pc.Vec3( i2379[15], i2379[16], i2379[17] )
  return i2378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2381 = data
  i2380.planeDistance = i2381[0]
  i2380.referencePixelsPerUnit = i2381[1]
  i2380.isFallbackOverlay = !!i2381[2]
  i2380.renderMode = i2381[3]
  i2380.renderOrder = i2381[4]
  i2380.sortingLayerName = i2381[5]
  i2380.sortingOrder = i2381[6]
  i2380.scaleFactor = i2381[7]
  request.r(i2381[8], i2381[9], 0, i2380, 'worldCamera')
  i2380.overrideSorting = !!i2381[10]
  i2380.pixelPerfect = !!i2381[11]
  i2380.targetDisplay = i2381[12]
  i2380.overridePixelPerfect = !!i2381[13]
  i2380.enabled = !!i2381[14]
  return i2380
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2382 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2383 = data
  i2382.m_UiScaleMode = i2383[0]
  i2382.m_ReferencePixelsPerUnit = i2383[1]
  i2382.m_ScaleFactor = i2383[2]
  i2382.m_ReferenceResolution = new pc.Vec2( i2383[3], i2383[4] )
  i2382.m_ScreenMatchMode = i2383[5]
  i2382.m_MatchWidthOrHeight = i2383[6]
  i2382.m_PhysicalUnit = i2383[7]
  i2382.m_FallbackScreenDPI = i2383[8]
  i2382.m_DefaultSpriteDPI = i2383[9]
  i2382.m_DynamicPixelsPerUnit = i2383[10]
  i2382.m_PresetInfoIsWorld = !!i2383[11]
  return i2382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2385 = data
  i2384.m_Alpha = i2385[0]
  i2384.m_Interactable = !!i2385[1]
  i2384.m_BlocksRaycasts = !!i2385[2]
  i2384.m_IgnoreParentGroups = !!i2385[3]
  i2384.enabled = !!i2385[4]
  return i2384
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2386 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2387 = data
  i2386.m_IgnoreReversedGraphics = !!i2387[0]
  i2386.m_BlockingObjects = i2387[1]
  i2386.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2387[2] )
  return i2386
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i2388 = root || request.c( 'HiddenMonsterPanel' )
  var i2389 = data
  request.r(i2389[0], i2389[1], 0, i2388, 'icon')
  request.r(i2389[2], i2389[3], 0, i2388, 'nameText')
  request.r(i2389[4], i2389[5], 0, i2388, 'rarityText')
  request.r(i2389[6], i2389[7], 0, i2388, 'card')
  i2388.openSound = request.d('FMAudio', i2389[8], i2388.openSound)
  i2388.autoHide = i2389[9]
  request.r(i2389[10], i2389[11], 0, i2388, 'tutorFinger')
  request.r(i2389[12], i2389[13], 0, i2388, 'popRoot')
  i2388.popDuration = i2389[14]
  return i2388
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i2390 = root || request.c( 'FMAudio' )
  var i2391 = data
  request.r(i2391[0], i2391[1], 0, i2390, 'clip')
  i2390.channel = i2391[2]
  i2390.volume = i2391[3]
  return i2390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2393 = data
  i2392.cullTransparentMesh = !!i2393[0]
  return i2392
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2394 = root || request.c( 'UnityEngine.UI.Image' )
  var i2395 = data
  request.r(i2395[0], i2395[1], 0, i2394, 'm_Sprite')
  i2394.m_Type = i2395[2]
  i2394.m_PreserveAspect = !!i2395[3]
  i2394.m_FillCenter = !!i2395[4]
  i2394.m_FillMethod = i2395[5]
  i2394.m_FillAmount = i2395[6]
  i2394.m_FillClockwise = !!i2395[7]
  i2394.m_FillOrigin = i2395[8]
  i2394.m_UseSpriteMesh = !!i2395[9]
  i2394.m_PixelsPerUnitMultiplier = i2395[10]
  request.r(i2395[11], i2395[12], 0, i2394, 'm_Material')
  i2394.m_Maskable = !!i2395[13]
  i2394.m_Color = new pc.Color(i2395[14], i2395[15], i2395[16], i2395[17])
  i2394.m_RaycastTarget = !!i2395[18]
  i2394.m_RaycastPadding = new pc.Vec4( i2395[19], i2395[20], i2395[21], i2395[22] )
  return i2394
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2396 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2397 = data
  i2396.m_hasFontAssetChanged = !!i2397[0]
  request.r(i2397[1], i2397[2], 0, i2396, 'm_baseMaterial')
  i2396.m_maskOffset = new pc.Vec4( i2397[3], i2397[4], i2397[5], i2397[6] )
  i2396.m_text = i2397[7]
  i2396.m_isRightToLeft = !!i2397[8]
  request.r(i2397[9], i2397[10], 0, i2396, 'm_fontAsset')
  request.r(i2397[11], i2397[12], 0, i2396, 'm_sharedMaterial')
  var i2399 = i2397[13]
  var i2398 = []
  for(var i = 0; i < i2399.length; i += 2) {
  request.r(i2399[i + 0], i2399[i + 1], 2, i2398, '')
  }
  i2396.m_fontSharedMaterials = i2398
  request.r(i2397[14], i2397[15], 0, i2396, 'm_fontMaterial')
  var i2401 = i2397[16]
  var i2400 = []
  for(var i = 0; i < i2401.length; i += 2) {
  request.r(i2401[i + 0], i2401[i + 1], 2, i2400, '')
  }
  i2396.m_fontMaterials = i2400
  i2396.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2397[17], i2397[18], i2397[19], i2397[20])
  i2396.m_fontColor = new pc.Color(i2397[21], i2397[22], i2397[23], i2397[24])
  i2396.m_enableVertexGradient = !!i2397[25]
  i2396.m_colorMode = i2397[26]
  i2396.m_fontColorGradient = request.d('TMPro.VertexGradient', i2397[27], i2396.m_fontColorGradient)
  request.r(i2397[28], i2397[29], 0, i2396, 'm_fontColorGradientPreset')
  request.r(i2397[30], i2397[31], 0, i2396, 'm_spriteAsset')
  i2396.m_tintAllSprites = !!i2397[32]
  request.r(i2397[33], i2397[34], 0, i2396, 'm_StyleSheet')
  i2396.m_TextStyleHashCode = i2397[35]
  i2396.m_overrideHtmlColors = !!i2397[36]
  i2396.m_faceColor = UnityEngine.Color32.ConstructColor(i2397[37], i2397[38], i2397[39], i2397[40])
  i2396.m_fontSize = i2397[41]
  i2396.m_fontSizeBase = i2397[42]
  i2396.m_fontWeight = i2397[43]
  i2396.m_enableAutoSizing = !!i2397[44]
  i2396.m_fontSizeMin = i2397[45]
  i2396.m_fontSizeMax = i2397[46]
  i2396.m_fontStyle = i2397[47]
  i2396.m_HorizontalAlignment = i2397[48]
  i2396.m_VerticalAlignment = i2397[49]
  i2396.m_textAlignment = i2397[50]
  i2396.m_characterSpacing = i2397[51]
  i2396.m_characterHorizontalScale = i2397[52]
  i2396.m_wordSpacing = i2397[53]
  i2396.m_lineSpacing = i2397[54]
  i2396.m_lineSpacingMax = i2397[55]
  i2396.m_paragraphSpacing = i2397[56]
  i2396.m_charWidthMaxAdj = i2397[57]
  i2396.m_TextWrappingMode = i2397[58]
  i2396.m_wordWrappingRatios = i2397[59]
  i2396.m_overflowMode = i2397[60]
  request.r(i2397[61], i2397[62], 0, i2396, 'm_linkedTextComponent')
  request.r(i2397[63], i2397[64], 0, i2396, 'parentLinkedComponent')
  i2396.m_enableKerning = !!i2397[65]
  var i2403 = i2397[66]
  var i2402 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2403.length; i += 1) {
    i2402.add(i2403[i + 0]);
  }
  i2396.m_ActiveFontFeatures = i2402
  i2396.m_enableExtraPadding = !!i2397[67]
  i2396.checkPaddingRequired = !!i2397[68]
  i2396.m_isRichText = !!i2397[69]
  i2396.m_parseCtrlCharacters = !!i2397[70]
  i2396.m_isOrthographic = !!i2397[71]
  i2396.m_isCullingEnabled = !!i2397[72]
  i2396.m_horizontalMapping = i2397[73]
  i2396.m_verticalMapping = i2397[74]
  i2396.m_uvLineOffset = i2397[75]
  i2396.m_geometrySortingOrder = i2397[76]
  i2396.m_IsTextObjectScaleStatic = !!i2397[77]
  i2396.m_VertexBufferAutoSizeReduction = !!i2397[78]
  i2396.m_useMaxVisibleDescender = !!i2397[79]
  i2396.m_pageToDisplay = i2397[80]
  i2396.m_margin = new pc.Vec4( i2397[81], i2397[82], i2397[83], i2397[84] )
  i2396.m_isUsingLegacyAnimationComponent = !!i2397[85]
  i2396.m_isVolumetricText = !!i2397[86]
  request.r(i2397[87], i2397[88], 0, i2396, 'm_Material')
  i2396.m_EmojiFallbackSupport = !!i2397[89]
  i2396.m_Maskable = !!i2397[90]
  i2396.m_Color = new pc.Color(i2397[91], i2397[92], i2397[93], i2397[94])
  i2396.m_RaycastTarget = !!i2397[95]
  i2396.m_RaycastPadding = new pc.Vec4( i2397[96], i2397[97], i2397[98], i2397[99] )
  return i2396
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2404 = root || request.c( 'TMPro.VertexGradient' )
  var i2405 = data
  i2404.topLeft = new pc.Color(i2405[0], i2405[1], i2405[2], i2405[3])
  i2404.topRight = new pc.Color(i2405[4], i2405[5], i2405[6], i2405[7])
  i2404.bottomLeft = new pc.Color(i2405[8], i2405[9], i2405[10], i2405[11])
  i2404.bottomRight = new pc.Color(i2405[12], i2405[13], i2405[14], i2405[15])
  return i2404
}

Deserializers["UIRays"] = function (request, data, root) {
  var i2408 = root || request.c( 'UIRays' )
  var i2409 = data
  var i2411 = i2409[0]
  var i2410 = []
  for(var i = 0; i < i2411.length; i += 2) {
  request.r(i2411[i + 0], i2411[i + 1], 2, i2410, '')
  }
  i2408.rays = i2410
  i2408.lifetime = i2409[1]
  i2408.rate = i2409[2]
  i2408.startScale = i2409[3]
  i2408.maxAlpha = i2409[4]
  return i2408
}

Deserializers["GameButton"] = function (request, data, root) {
  var i2414 = root || request.c( 'GameButton' )
  var i2415 = data
  request.r(i2415[0], i2415[1], 0, i2414, 'background')
  request.r(i2415[2], i2415[3], 0, i2414, 'icon')
  request.r(i2415[4], i2415[5], 0, i2414, 'title')
  i2414.scale = new pc.Vec3( i2415[6], i2415[7], i2415[8] )
  i2414.pressAudio = request.d('FMAudio', i2415[9], i2414.pressAudio)
  i2414.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2415[10], i2414.m_OnClick)
  i2414.m_Navigation = request.d('UnityEngine.UI.Navigation', i2415[11], i2414.m_Navigation)
  i2414.m_Transition = i2415[12]
  i2414.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2415[13], i2414.m_Colors)
  i2414.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2415[14], i2414.m_SpriteState)
  i2414.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2415[15], i2414.m_AnimationTriggers)
  i2414.m_Interactable = !!i2415[16]
  request.r(i2415[17], i2415[18], 0, i2414, 'm_TargetGraphic')
  return i2414
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2416 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2417 = data
  i2416.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2417[0], i2416.m_PersistentCalls)
  return i2416
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2418 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2419 = data
  var i2421 = i2419[0]
  var i2420 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2421.length; i += 1) {
    i2420.add(request.d('UnityEngine.Events.PersistentCall', i2421[i + 0]));
  }
  i2418.m_Calls = i2420
  return i2418
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2424 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2425 = data
  request.r(i2425[0], i2425[1], 0, i2424, 'm_Target')
  i2424.m_TargetAssemblyTypeName = i2425[2]
  i2424.m_MethodName = i2425[3]
  i2424.m_Mode = i2425[4]
  i2424.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2425[5], i2424.m_Arguments)
  i2424.m_CallState = i2425[6]
  return i2424
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2426 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2427 = data
  request.r(i2427[0], i2427[1], 0, i2426, 'm_ObjectArgument')
  i2426.m_ObjectArgumentAssemblyTypeName = i2427[2]
  i2426.m_IntArgument = i2427[3]
  i2426.m_FloatArgument = i2427[4]
  i2426.m_StringArgument = i2427[5]
  i2426.m_BoolArgument = !!i2427[6]
  return i2426
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2428 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2429 = data
  i2428.m_Mode = i2429[0]
  i2428.m_WrapAround = !!i2429[1]
  request.r(i2429[2], i2429[3], 0, i2428, 'm_SelectOnUp')
  request.r(i2429[4], i2429[5], 0, i2428, 'm_SelectOnDown')
  request.r(i2429[6], i2429[7], 0, i2428, 'm_SelectOnLeft')
  request.r(i2429[8], i2429[9], 0, i2428, 'm_SelectOnRight')
  return i2428
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2430 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2431 = data
  i2430.m_NormalColor = new pc.Color(i2431[0], i2431[1], i2431[2], i2431[3])
  i2430.m_HighlightedColor = new pc.Color(i2431[4], i2431[5], i2431[6], i2431[7])
  i2430.m_PressedColor = new pc.Color(i2431[8], i2431[9], i2431[10], i2431[11])
  i2430.m_SelectedColor = new pc.Color(i2431[12], i2431[13], i2431[14], i2431[15])
  i2430.m_DisabledColor = new pc.Color(i2431[16], i2431[17], i2431[18], i2431[19])
  i2430.m_ColorMultiplier = i2431[20]
  i2430.m_FadeDuration = i2431[21]
  return i2430
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2432 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2433 = data
  request.r(i2433[0], i2433[1], 0, i2432, 'm_HighlightedSprite')
  request.r(i2433[2], i2433[3], 0, i2432, 'm_PressedSprite')
  request.r(i2433[4], i2433[5], 0, i2432, 'm_SelectedSprite')
  request.r(i2433[6], i2433[7], 0, i2432, 'm_DisabledSprite')
  return i2432
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2434 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2435 = data
  i2434.m_NormalTrigger = i2435[0]
  i2434.m_HighlightedTrigger = i2435[1]
  i2434.m_PressedTrigger = i2435[2]
  i2434.m_SelectedTrigger = i2435[3]
  i2434.m_DisabledTrigger = i2435[4]
  return i2434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i2436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i2437 = data
  i2436.name = i2437[0]
  i2436.atlasId = i2437[1]
  i2436.mipmapCount = i2437[2]
  i2436.hdr = !!i2437[3]
  i2436.size = i2437[4]
  i2436.anisoLevel = i2437[5]
  i2436.filterMode = i2437[6]
  var i2439 = i2437[7]
  var i2438 = []
  for(var i = 0; i < i2439.length; i += 4) {
    i2438.push( UnityEngine.Rect.MinMaxRect(i2439[i + 0], i2439[i + 1], i2439[i + 2], i2439[i + 3]) );
  }
  i2436.rects = i2438
  i2436.wrapU = i2437[8]
  i2436.wrapV = i2437[9]
  return i2436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2443 = data
  i2442.name = i2443[0]
  i2442.index = i2443[1]
  i2442.startup = !!i2443[2]
  return i2442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2445 = data
  i2444.type = i2445[0]
  i2444.color = new pc.Color(i2445[1], i2445[2], i2445[3], i2445[4])
  i2444.cullingMask = i2445[5]
  i2444.intensity = i2445[6]
  i2444.range = i2445[7]
  i2444.spotAngle = i2445[8]
  i2444.shadows = i2445[9]
  i2444.shadowNormalBias = i2445[10]
  i2444.shadowBias = i2445[11]
  i2444.shadowStrength = i2445[12]
  i2444.shadowResolution = i2445[13]
  i2444.lightmapBakeType = i2445[14]
  i2444.renderMode = i2445[15]
  request.r(i2445[16], i2445[17], 0, i2444, 'cookie')
  i2444.cookieSize = i2445[18]
  i2444.shadowNearPlane = i2445[19]
  i2444.occlusionMaskChannel = i2445[20]
  i2444.isBaked = !!i2445[21]
  i2444.mixedLightingMode = i2445[22]
  i2444.enabled = !!i2445[23]
  return i2444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2447 = data
  i2446.aspect = i2447[0]
  i2446.orthographic = !!i2447[1]
  i2446.orthographicSize = i2447[2]
  i2446.backgroundColor = new pc.Color(i2447[3], i2447[4], i2447[5], i2447[6])
  i2446.nearClipPlane = i2447[7]
  i2446.farClipPlane = i2447[8]
  i2446.fieldOfView = i2447[9]
  i2446.depth = i2447[10]
  i2446.clearFlags = i2447[11]
  i2446.cullingMask = i2447[12]
  i2446.rect = i2447[13]
  request.r(i2447[14], i2447[15], 0, i2446, 'targetTexture')
  i2446.usePhysicalProperties = !!i2447[16]
  i2446.focalLength = i2447[17]
  i2446.sensorSize = new pc.Vec2( i2447[18], i2447[19] )
  i2446.lensShift = new pc.Vec2( i2447[20], i2447[21] )
  i2446.gateFit = i2447[22]
  i2446.commandBufferCount = i2447[23]
  i2446.cameraType = i2447[24]
  i2446.enabled = !!i2447[25]
  return i2446
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i2448 = root || request.c( 'ScreenDeltaInputSystem' )
  var i2449 = data
  return i2448
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i2450 = root || request.c( 'MonsterProgressBar' )
  var i2451 = data
  i2450.countSceneMonsters = !!i2451[0]
  i2450.startFound = i2451[1]
  i2450.total = i2451[2]
  request.r(i2451[3], i2451[4], 0, i2450, 'fill')
  request.r(i2451[5], i2451[6], 0, i2450, 'countText')
  request.r(i2451[7], i2451[8], 0, i2450, 'icon')
  i2450.fillSpeed = i2451[9]
  return i2450
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i2452 = root || request.c( 'StoryTextView' )
  var i2453 = data
  request.r(i2453[0], i2453[1], 0, i2452, 'label')
  i2452.popDuration = i2453[2]
  i2452.pulseAmount = i2453[3]
  i2452.pulseSpeed = i2453[4]
  i2452.fadeDuration = i2453[5]
  return i2452
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2454 = root || request.c( 'UnityEngine.UI.Button' )
  var i2455 = data
  i2454.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2455[0], i2454.m_OnClick)
  i2454.m_Navigation = request.d('UnityEngine.UI.Navigation', i2455[1], i2454.m_Navigation)
  i2454.m_Transition = i2455[2]
  i2454.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2455[3], i2454.m_Colors)
  i2454.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2455[4], i2454.m_SpriteState)
  i2454.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2455[5], i2454.m_AnimationTriggers)
  i2454.m_Interactable = !!i2455[6]
  request.r(i2455[7], i2455[8], 0, i2454, 'm_TargetGraphic')
  return i2454
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i2456 = root || request.c( 'JumpButton' )
  var i2457 = data
  request.r(i2457[0], i2457[1], 0, i2456, 'character')
  return i2456
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i2458 = root || request.c( 'PlayableJoystick' )
  var i2459 = data
  i2458.handleRange = i2459[0]
  i2458.deadZone = i2459[1]
  i2458.floating = !!i2459[2]
  request.r(i2459[3], i2459[4], 0, i2458, 'background')
  request.r(i2459[5], i2459[6], 0, i2458, 'knob')
  return i2458
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i2460 = root || request.c( 'FMCharacter' )
  var i2461 = data
  request.r(i2461[0], i2461[1], 0, i2460, 'planetTransform')
  request.r(i2461[2], i2461[3], 0, i2460, 'animator')
  request.r(i2461[4], i2461[5], 0, i2460, 'joystick')
  i2460._rotationRate = i2461[6]
  i2460._maxWalkSpeed = i2461[7]
  i2460._maxAcceleration = i2461[8]
  i2460._brakingDecelerationWalking = i2461[9]
  i2460._airControl = i2461[10]
  i2460._jumpImpulse = i2461[11]
  i2460._gravity = new pc.Vec3( i2461[12], i2461[13], i2461[14] )
  i2460._gravityScale = i2461[15]
  request.r(i2461[16], i2461[17], 0, i2460, '_camera')
  i2460.jumpSound = request.d('FMAudio', i2461[18], i2460.jumpSound)
  i2460.stepHeight = i2461[19]
  i2460.wallNormalY = i2461[20]
  return i2460
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i2462 = root || request.c( 'FM3rdInput' )
  var i2463 = data
  request.r(i2463[0], i2463[1], 0, i2462, 'followTarget')
  i2462.followDistance = i2463[2]
  i2462.followMinDistance = i2463[3]
  i2462.followMaxDistance = i2463[4]
  i2462.maxPitch = i2463[5]
  i2462.minPitch = i2463[6]
  i2462.invertLook = !!i2463[7]
  i2462.lookSensitivity = new pc.Vec2( i2463[8], i2463[9] )
  request.r(i2463[10], i2463[11], 0, i2462, 'planetTransform')
  i2462.cameraDistance = i2463[12]
  i2462.cameraRadius = i2463[13]
  i2462.cameraReturnSpeed = i2463[14]
  request.r(i2463[15], i2463[16], 0, i2462, 'cam')
  request.r(i2463[17], i2463[18], 0, i2462, 'lookArea')
  i2462.extraRoll = i2463[19]
  i2462.autoReturnDelay = i2463[20]
  i2462.autoReturnSpeed = i2463[21]
  i2462.defaultPitch = i2463[22]
  i2462.enableAutoReturn = !!i2463[23]
  i2462.forwardSpeedMultiplier = i2463[24]
  i2462.backwardSpeedMultiplier = i2463[25]
  return i2462
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i2464 = root || request.c( 'FindMonsterPlayerControl' )
  var i2465 = data
  request.r(i2465[0], i2465[1], 0, i2464, 'playerSO')
  request.r(i2465[2], i2465[3], 0, i2464, 'playerBase')
  request.r(i2465[4], i2465[5], 0, i2464, 'morphRoot')
  request.r(i2465[6], i2465[7], 0, i2464, 'poopFx')
  request.r(i2465[8], i2465[9], 0, i2464, 'poopRoot')
  request.r(i2465[10], i2465[11], 0, i2464, 'trailSpeed')
  request.r(i2465[12], i2465[13], 0, i2464, 'baseAnimator')
  i2464.popSound = request.d('FMAudio', i2465[14], i2464.popSound)
  return i2464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i2466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i2467 = data
  i2466.enabled = !!i2467[0]
  i2466.center = new pc.Vec3( i2467[1], i2467[2], i2467[3] )
  i2466.radius = i2467[4]
  i2466.height = i2467[5]
  i2466.minMoveDistance = i2467[6]
  i2466.skinWidth = i2467[7]
  i2466.enableOverlapRecovery = !!i2467[8]
  return i2466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2469 = data
  request.r(i2469[0], i2469[1], 0, i2468, 'sharedMesh')
  var i2471 = i2469[2]
  var i2470 = []
  for(var i = 0; i < i2471.length; i += 2) {
  request.r(i2471[i + 0], i2471[i + 1], 2, i2470, '')
  }
  i2468.bones = i2470
  i2468.updateWhenOffscreen = !!i2469[3]
  i2468.localBounds = i2469[4]
  request.r(i2469[5], i2469[6], 0, i2468, 'rootBone')
  var i2473 = i2469[7]
  var i2472 = []
  for(var i = 0; i < i2473.length; i += 1) {
    i2472.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2473[i + 0]) );
  }
  i2468.blendShapesWeights = i2472
  i2468.enabled = !!i2469[8]
  request.r(i2469[9], i2469[10], 0, i2468, 'sharedMaterial')
  var i2475 = i2469[11]
  var i2474 = []
  for(var i = 0; i < i2475.length; i += 2) {
  request.r(i2475[i + 0], i2475[i + 1], 2, i2474, '')
  }
  i2468.sharedMaterials = i2474
  i2468.receiveShadows = !!i2469[12]
  i2468.shadowCastingMode = i2469[13]
  i2468.sortingLayerID = i2469[14]
  i2468.sortingOrder = i2469[15]
  i2468.lightmapIndex = i2469[16]
  i2468.lightmapSceneIndex = i2469[17]
  i2468.lightmapScaleOffset = new pc.Vec4( i2469[18], i2469[19], i2469[20], i2469[21] )
  i2468.lightProbeUsage = i2469[22]
  i2468.reflectionProbeUsage = i2469[23]
  return i2468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2479 = data
  i2478.weight = i2479[0]
  return i2478
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i2480 = root || request.c( 'CharacterFootstep' )
  var i2481 = data
  request.r(i2481[0], i2481[1], 0, i2480, 'ecmCharacter')
  i2480.audioSource = request.d('FMAudio', i2481[2], i2480.audioSource)
  i2480.speed = i2481[3]
  return i2480
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2482 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2483 = data
  request.r(i2483[0], i2483[1], 0, i2482, 'm_FirstSelected')
  i2482.m_sendNavigationEvents = !!i2483[2]
  i2482.m_DragThreshold = i2483[3]
  return i2482
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2484 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2485 = data
  i2484.m_HorizontalAxis = i2485[0]
  i2484.m_VerticalAxis = i2485[1]
  i2484.m_SubmitButton = i2485[2]
  i2484.m_CancelButton = i2485[3]
  i2484.m_InputActionsPerSecond = i2485[4]
  i2484.m_RepeatDelay = i2485[5]
  i2484.m_ForceModuleActive = !!i2485[6]
  i2484.m_SendPointerHoverToParent = !!i2485[7]
  return i2484
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i2486 = root || request.c( 'PlayableAudio' )
  var i2487 = data
  request.r(i2487[0], i2487[1], 0, i2486, 'source')
  request.r(i2487[2], i2487[3], 0, i2486, 'buttonClick')
  return i2486
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2488 = root || request.c( 'LunaController' )
  var i2489 = data
  i2488.LimitTimePlay = !!i2489[0]
  i2488.TimePlay = i2489[1]
  i2488.TypeMorph1 = i2489[2]
  i2488.TypeMorph2 = i2489[3]
  i2488.TypeMorph3 = i2489[4]
  i2488.LimitClick = !!i2489[5]
  i2488.MaxClick = i2489[6]
  request.r(i2489[7], i2489[8], 0, i2488, 'BGM')
  request.r(i2489[9], i2489[10], 0, i2488, 'musicSource')
  i2488.musicVolume = i2489[11]
  var i2491 = i2489[12]
  var i2490 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2491.length; i += 2) {
  request.r(i2491[i + 0], i2491[i + 1], 1, i2490, '')
  }
  i2488.CTA = i2490
  request.r(i2489[13], i2489[14], 0, i2488, 'endUI')
  request.r(i2489[15], i2489[16], 0, i2488, 'endCard')
  return i2488
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i2494 = root || request.c( 'ControlsTutorial' )
  var i2495 = data
  request.r(i2495[0], i2495[1], 0, i2494, 'player')
  request.r(i2495[2], i2495[3], 0, i2494, 'look')
  request.r(i2495[4], i2495[5], 0, i2494, 'hand')
  request.r(i2495[6], i2495[7], 0, i2494, 'text')
  request.r(i2495[8], i2495[9], 0, i2494, 'viewFrom')
  request.r(i2495[10], i2495[11], 0, i2494, 'viewTo')
  request.r(i2495[12], i2495[13], 0, i2494, 'joystickRing')
  request.r(i2495[14], i2495[15], 0, i2494, 'jumpButton')
  i2494.viewText = i2495[16]
  i2494.moveText = i2495[17]
  i2494.jumpText = i2495[18]
  i2494.lookDegrees = i2495[19]
  i2494.moveDistance = i2495[20]
  i2494.jumps = i2495[21]
  i2494.jumpStep = !!i2495[22]
  i2494.startDelay = i2495[23]
  i2494.stepGap = i2495[24]
  i2494.swipeDuration = i2495[25]
  i2494.joystickSwipe = i2495[26]
  return i2494
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i2496 = root || request.c( 'HiddenMonster' )
  var i2497 = data
  request.r(i2497[0], i2497[1], 0, i2496, 'checkMark')
  request.r(i2497[2], i2497[3], 0, i2496, 'claimFx')
  i2496.collectOnTouch = !!i2497[4]
  return i2496
}

Deserializers["Billboard"] = function (request, data, root) {
  var i2498 = root || request.c( 'Billboard' )
  var i2499 = data
  i2498.distanceToBillborad = i2499[0]
  return i2498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2501 = data
  i2500.color = new pc.Color(i2501[0], i2501[1], i2501[2], i2501[3])
  request.r(i2501[4], i2501[5], 0, i2500, 'sprite')
  i2500.flipX = !!i2501[6]
  i2500.flipY = !!i2501[7]
  i2500.drawMode = i2501[8]
  i2500.size = new pc.Vec2( i2501[9], i2501[10] )
  i2500.tileMode = i2501[11]
  i2500.adaptiveModeThreshold = i2501[12]
  i2500.maskInteraction = i2501[13]
  i2500.spriteSortPoint = i2501[14]
  i2500.enabled = !!i2501[15]
  request.r(i2501[16], i2501[17], 0, i2500, 'sharedMaterial')
  var i2503 = i2501[18]
  var i2502 = []
  for(var i = 0; i < i2503.length; i += 2) {
  request.r(i2503[i + 0], i2503[i + 1], 2, i2502, '')
  }
  i2500.sharedMaterials = i2502
  i2500.receiveShadows = !!i2501[19]
  i2500.shadowCastingMode = i2501[20]
  i2500.sortingLayerID = i2501[21]
  i2500.sortingOrder = i2501[22]
  i2500.lightmapIndex = i2501[23]
  i2500.lightmapSceneIndex = i2501[24]
  i2500.lightmapScaleOffset = new pc.Vec4( i2501[25], i2501[26], i2501[27], i2501[28] )
  i2500.lightProbeUsage = i2501[29]
  i2500.reflectionProbeUsage = i2501[30]
  return i2500
}

Deserializers["MorphUnlockedPanel"] = function (request, data, root) {
  var i2504 = root || request.c( 'MorphUnlockedPanel' )
  var i2505 = data
  var i2507 = i2505[0]
  var i2506 = []
  for(var i = 0; i < i2507.length; i += 1) {
    i2506.push( request.d('MorphUnlockedPanel+Card', i2507[i + 0]) );
  }
  i2504.cards = i2506
  request.r(i2505[1], i2505[2], 0, i2504, 'popRoot')
  i2504.popDuration = i2505[3]
  return i2504
}

Deserializers["MorphUnlockedPanel+Card"] = function (request, data, root) {
  var i2510 = root || request.c( 'MorphUnlockedPanel+Card' )
  var i2511 = data
  request.r(i2511[0], i2511[1], 0, i2510, 'background')
  request.r(i2511[2], i2511[3], 0, i2510, 'icon')
  request.r(i2511[4], i2511[5], 0, i2510, 'nameText')
  request.r(i2511[6], i2511[7], 0, i2510, 'rarityText')
  return i2510
}

Deserializers["MorphTapStory"] = function (request, data, root) {
  var i2512 = root || request.c( 'MorphTapStory' )
  var i2513 = data
  request.r(i2513[0], i2513[1], 0, i2512, 'player')
  request.r(i2513[2], i2513[3], 0, i2512, 'look')
  var i2515 = i2513[4]
  var i2514 = []
  for(var i = 0; i < i2515.length; i += 2) {
  request.r(i2515[i + 0], i2515[i + 1], 2, i2514, '')
  }
  i2512.morphs = i2514
  var i2517 = i2513[5]
  var i2516 = []
  for(var i = 0; i < i2517.length; i += 2) {
  request.r(i2517[i + 0], i2517[i + 1], 2, i2516, '')
  }
  i2512.morphOptions = i2516
  request.r(i2513[6], i2513[7], 0, i2512, 'progress')
  request.r(i2513[8], i2513[9], 0, i2512, 'startLookAt')
  i2512.startPitch = i2513[10]
  request.r(i2513[11], i2513[12], 0, i2512, 'storyText')
  request.r(i2513[13], i2513[14], 0, i2512, 'tapPrompt')
  request.r(i2513[15], i2513[16], 0, i2512, 'tapButton')
  request.r(i2513[17], i2513[18], 0, i2512, 'shine')
  i2512.unlockSound = request.d('FMAudio', i2513[19], i2512.unlockSound)
  i2512.showMorphCard = !!i2513[20]
  request.r(i2513[21], i2513[22], 0, i2512, 'finalPanel')
  request.r(i2513[23], i2513[24], 0, i2512, 'finalTitle')
  request.r(i2513[25], i2513[26], 0, i2512, 'confetti')
  i2512.finalSound = request.d('FMAudio', i2513[27], i2512.finalSound)
  i2512.introText = i2513[28]
  i2512.moreText = i2513[29]
  i2512.oneMoreText = i2513[30]
  i2512.finalText = i2513[31]
  i2512.introDelay = i2513[32]
  i2512.tapDistance = i2513[33]
  i2512.tapHeight = i2513[34]
  i2512.shrinkDuration = i2513[35]
  i2512.finalDuration = i2513[36]
  return i2512
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i2522 = root || request.c( 'ScaleYoyo' )
  var i2523 = data
  i2522.delay = i2523[0]
  i2522.duration = i2523[1]
  i2522.easeType = i2523[2]
  i2522.loops = i2523[3]
  i2522.loopType = i2523[4]
  i2522.animationType = i2523[5]
  i2522.endValueV3 = new pc.Vec3( i2523[6], i2523[7], i2523[8] )
  i2522.isRelative = !!i2523[9]
  i2522.autoPlay = !!i2523[10]
  return i2522
}

Deserializers["ConfettiBurst"] = function (request, data, root) {
  var i2524 = root || request.c( 'ConfettiBurst' )
  var i2525 = data
  request.r(i2525[0], i2525[1], 0, i2524, 'area')
  var i2527 = i2525[2]
  var i2526 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2527.length; i += 2) {
  request.r(i2527[i + 0], i2527[i + 1], 1, i2526, '')
  }
  i2524.pieces = i2526
  var i2529 = i2525[3]
  var i2528 = []
  for(var i = 0; i < i2529.length; i += 4) {
    i2528.push( new pc.Color(i2529[i + 0], i2529[i + 1], i2529[i + 2], i2529[i + 3]) );
  }
  i2524.pastel = i2528
  var i2531 = i2525[4]
  var i2530 = []
  for(var i = 0; i < i2531.length; i += 4) {
    i2530.push( new pc.Color(i2531[i + 0], i2531[i + 1], i2531[i + 2], i2531[i + 3]) );
  }
  i2524.vivid = i2530
  i2524.vividChance = i2525[5]
  i2524.speed = new pc.Vec2( i2525[6], i2525[7] )
  i2524.angle = new pc.Vec2( i2525[8], i2525[9] )
  i2524.startHeight = new pc.Vec2( i2525[10], i2525[11] )
  i2524.gravity = i2525[12]
  i2524.drag = i2525[13]
  i2524.lifetime = new pc.Vec2( i2525[14], i2525[15] )
  i2524.fadeTime = i2525[16]
  i2524.spinSpeed = new pc.Vec2( i2525[17], i2525[18] )
  i2524.flipSpeed = new pc.Vec2( i2525[19], i2525[20] )
  return i2524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2537 = data
  i2536.ambientIntensity = i2537[0]
  i2536.reflectionIntensity = i2537[1]
  i2536.ambientMode = i2537[2]
  i2536.ambientLight = new pc.Color(i2537[3], i2537[4], i2537[5], i2537[6])
  i2536.ambientSkyColor = new pc.Color(i2537[7], i2537[8], i2537[9], i2537[10])
  i2536.ambientGroundColor = new pc.Color(i2537[11], i2537[12], i2537[13], i2537[14])
  i2536.ambientEquatorColor = new pc.Color(i2537[15], i2537[16], i2537[17], i2537[18])
  i2536.fogColor = new pc.Color(i2537[19], i2537[20], i2537[21], i2537[22])
  i2536.fogEndDistance = i2537[23]
  i2536.fogStartDistance = i2537[24]
  i2536.fogDensity = i2537[25]
  i2536.fog = !!i2537[26]
  request.r(i2537[27], i2537[28], 0, i2536, 'skybox')
  i2536.fogMode = i2537[29]
  var i2539 = i2537[30]
  var i2538 = []
  for(var i = 0; i < i2539.length; i += 1) {
    i2538.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2539[i + 0]) );
  }
  i2536.lightmaps = i2538
  i2536.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2537[31], i2536.lightProbes)
  i2536.lightmapsMode = i2537[32]
  i2536.mixedBakeMode = i2537[33]
  i2536.environmentLightingMode = i2537[34]
  i2536.ambientProbe = new pc.SphericalHarmonicsL2(i2537[35])
  request.r(i2537[36], i2537[37], 0, i2536, 'customReflection')
  request.r(i2537[38], i2537[39], 0, i2536, 'defaultReflection')
  i2536.defaultReflectionMode = i2537[40]
  i2536.defaultReflectionResolution = i2537[41]
  i2536.sunLightObjectId = i2537[42]
  i2536.pixelLightCount = i2537[43]
  i2536.defaultReflectionHDR = !!i2537[44]
  i2536.hasLightDataAsset = !!i2537[45]
  i2536.hasManualGenerate = !!i2537[46]
  return i2536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2543 = data
  request.r(i2543[0], i2543[1], 0, i2542, 'lightmapColor')
  request.r(i2543[2], i2543[3], 0, i2542, 'lightmapDirection')
  request.r(i2543[4], i2543[5], 0, i2542, 'shadowMask')
  return i2542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2544 = root || new UnityEngine.LightProbes()
  var i2545 = data
  return i2544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2551 = data
  var i2553 = i2551[0]
  var i2552 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2553.length; i += 1) {
    i2552.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2553[i + 0]));
  }
  i2550.ShaderCompilationErrors = i2552
  i2550.name = i2551[1]
  i2550.guid = i2551[2]
  var i2555 = i2551[3]
  var i2554 = []
  for(var i = 0; i < i2555.length; i += 1) {
    i2554.push( i2555[i + 0] );
  }
  i2550.shaderDefinedKeywords = i2554
  var i2557 = i2551[4]
  var i2556 = []
  for(var i = 0; i < i2557.length; i += 1) {
    i2556.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2557[i + 0]) );
  }
  i2550.passes = i2556
  var i2559 = i2551[5]
  var i2558 = []
  for(var i = 0; i < i2559.length; i += 1) {
    i2558.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2559[i + 0]) );
  }
  i2550.usePasses = i2558
  var i2561 = i2551[6]
  var i2560 = []
  for(var i = 0; i < i2561.length; i += 1) {
    i2560.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2561[i + 0]) );
  }
  i2550.defaultParameterValues = i2560
  request.r(i2551[7], i2551[8], 0, i2550, 'unityFallbackShader')
  i2550.readDepth = !!i2551[9]
  i2550.hasDepthOnlyPass = !!i2551[10]
  i2550.isCreatedByShaderGraph = !!i2551[11]
  i2550.disableBatching = !!i2551[12]
  i2550.compiled = !!i2551[13]
  return i2550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2565 = data
  i2564.shaderName = i2565[0]
  i2564.errorMessage = i2565[1]
  return i2564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2570 = root || new pc.UnityShaderPass()
  var i2571 = data
  i2570.id = i2571[0]
  i2570.subShaderIndex = i2571[1]
  i2570.name = i2571[2]
  i2570.passType = i2571[3]
  i2570.grabPassTextureName = i2571[4]
  i2570.usePass = !!i2571[5]
  i2570.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[6], i2570.zTest)
  i2570.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[7], i2570.zWrite)
  i2570.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[8], i2570.culling)
  i2570.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2571[9], i2570.blending)
  i2570.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2571[10], i2570.alphaBlending)
  i2570.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[11], i2570.colorWriteMask)
  i2570.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[12], i2570.offsetUnits)
  i2570.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[13], i2570.offsetFactor)
  i2570.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[14], i2570.stencilRef)
  i2570.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[15], i2570.stencilReadMask)
  i2570.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2571[16], i2570.stencilWriteMask)
  i2570.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2571[17], i2570.stencilOp)
  i2570.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2571[18], i2570.stencilOpFront)
  i2570.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2571[19], i2570.stencilOpBack)
  var i2573 = i2571[20]
  var i2572 = []
  for(var i = 0; i < i2573.length; i += 1) {
    i2572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2573[i + 0]) );
  }
  i2570.tags = i2572
  var i2575 = i2571[21]
  var i2574 = []
  for(var i = 0; i < i2575.length; i += 1) {
    i2574.push( i2575[i + 0] );
  }
  i2570.passDefinedKeywords = i2574
  var i2577 = i2571[22]
  var i2576 = []
  for(var i = 0; i < i2577.length; i += 1) {
    i2576.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2577[i + 0]) );
  }
  i2570.passDefinedKeywordGroups = i2576
  var i2579 = i2571[23]
  var i2578 = []
  for(var i = 0; i < i2579.length; i += 1) {
    i2578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2579[i + 0]) );
  }
  i2570.variants = i2578
  var i2581 = i2571[24]
  var i2580 = []
  for(var i = 0; i < i2581.length; i += 1) {
    i2580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2581[i + 0]) );
  }
  i2570.excludedVariants = i2580
  i2570.hasDepthReader = !!i2571[25]
  return i2570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2583 = data
  i2582.val = i2583[0]
  i2582.name = i2583[1]
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2585 = data
  i2584.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2585[0], i2584.src)
  i2584.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2585[1], i2584.dst)
  i2584.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2585[2], i2584.op)
  return i2584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2587 = data
  i2586.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2587[0], i2586.pass)
  i2586.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2587[1], i2586.fail)
  i2586.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2587[2], i2586.zFail)
  i2586.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2587[3], i2586.comp)
  return i2586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2591 = data
  i2590.name = i2591[0]
  i2590.value = i2591[1]
  return i2590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2595 = data
  var i2597 = i2595[0]
  var i2596 = []
  for(var i = 0; i < i2597.length; i += 1) {
    i2596.push( i2597[i + 0] );
  }
  i2594.keywords = i2596
  i2594.hasDiscard = !!i2595[1]
  return i2594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2601 = data
  i2600.passId = i2601[0]
  i2600.subShaderIndex = i2601[1]
  var i2603 = i2601[2]
  var i2602 = []
  for(var i = 0; i < i2603.length; i += 1) {
    i2602.push( i2603[i + 0] );
  }
  i2600.keywords = i2602
  i2600.vertexProgram = i2601[3]
  i2600.fragmentProgram = i2601[4]
  i2600.exportedForWebGl2 = !!i2601[5]
  i2600.readDepth = !!i2601[6]
  return i2600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2607 = data
  request.r(i2607[0], i2607[1], 0, i2606, 'shader')
  i2606.pass = i2607[2]
  return i2606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2611 = data
  i2610.name = i2611[0]
  i2610.type = i2611[1]
  i2610.value = new pc.Vec4( i2611[2], i2611[3], i2611[4], i2611[5] )
  i2610.textureValue = i2611[6]
  i2610.shaderPropertyFlag = i2611[7]
  return i2610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2613 = data
  i2612.name = i2613[0]
  request.r(i2613[1], i2613[2], 0, i2612, 'texture')
  i2612.aabb = i2613[3]
  i2612.vertices = i2613[4]
  i2612.triangles = i2613[5]
  i2612.textureRect = UnityEngine.Rect.MinMaxRect(i2613[6], i2613[7], i2613[8], i2613[9])
  i2612.packedRect = UnityEngine.Rect.MinMaxRect(i2613[10], i2613[11], i2613[12], i2613[13])
  i2612.border = new pc.Vec4( i2613[14], i2613[15], i2613[16], i2613[17] )
  i2612.transparency = i2613[18]
  i2612.bounds = i2613[19]
  i2612.pixelsPerUnit = i2613[20]
  i2612.textureWidth = i2613[21]
  i2612.textureHeight = i2613[22]
  i2612.nativeSize = new pc.Vec2( i2613[23], i2613[24] )
  i2612.pivot = new pc.Vec2( i2613[25], i2613[26] )
  i2612.textureRectOffset = new pc.Vec2( i2613[27], i2613[28] )
  return i2612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2615 = data
  i2614.name = i2615[0]
  return i2614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2617 = data
  i2616.name = i2617[0]
  i2616.wrapMode = i2617[1]
  i2616.isLooping = !!i2617[2]
  i2616.length = i2617[3]
  var i2619 = i2617[4]
  var i2618 = []
  for(var i = 0; i < i2619.length; i += 1) {
    i2618.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2619[i + 0]) );
  }
  i2616.curves = i2618
  var i2621 = i2617[5]
  var i2620 = []
  for(var i = 0; i < i2621.length; i += 1) {
    i2620.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2621[i + 0]) );
  }
  i2616.events = i2620
  i2616.halfPrecision = !!i2617[6]
  i2616._frameRate = i2617[7]
  i2616.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2617[8], i2616.localBounds)
  i2616.hasMuscleCurves = !!i2617[9]
  var i2623 = i2617[10]
  var i2622 = []
  for(var i = 0; i < i2623.length; i += 1) {
    i2622.push( i2623[i + 0] );
  }
  i2616.clipMuscleConstant = i2622
  i2616.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2617[11], i2616.clipBindingConstant)
  return i2616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2627 = data
  i2626.path = i2627[0]
  i2626.hash = i2627[1]
  i2626.componentType = i2627[2]
  i2626.property = i2627[3]
  i2626.keys = i2627[4]
  var i2629 = i2627[5]
  var i2628 = []
  for(var i = 0; i < i2629.length; i += 1) {
    i2628.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2629[i + 0]) );
  }
  i2626.objectReferenceKeys = i2628
  return i2626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2633 = data
  i2632.time = i2633[0]
  request.r(i2633[1], i2633[2], 0, i2632, 'value')
  return i2632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2636 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2637 = data
  i2636.functionName = i2637[0]
  i2636.floatParameter = i2637[1]
  i2636.intParameter = i2637[2]
  i2636.stringParameter = i2637[3]
  request.r(i2637[4], i2637[5], 0, i2636, 'objectReferenceParameter')
  i2636.time = i2637[6]
  return i2636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2639 = data
  i2638.center = new pc.Vec3( i2639[0], i2639[1], i2639[2] )
  i2638.extends = new pc.Vec3( i2639[3], i2639[4], i2639[5] )
  return i2638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2643 = data
  var i2645 = i2643[0]
  var i2644 = []
  for(var i = 0; i < i2645.length; i += 1) {
    i2644.push( i2645[i + 0] );
  }
  i2642.genericBindings = i2644
  var i2647 = i2643[1]
  var i2646 = []
  for(var i = 0; i < i2647.length; i += 1) {
    i2646.push( i2647[i + 0] );
  }
  i2642.pptrCurveMapping = i2646
  return i2642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2649 = data
  i2648.name = i2649[0]
  var i2651 = i2649[1]
  var i2650 = []
  for(var i = 0; i < i2651.length; i += 1) {
    i2650.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2651[i + 0]) );
  }
  i2648.layers = i2650
  var i2653 = i2649[2]
  var i2652 = []
  for(var i = 0; i < i2653.length; i += 1) {
    i2652.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2653[i + 0]) );
  }
  i2648.parameters = i2652
  i2648.animationClips = i2649[3]
  i2648.avatarUnsupported = i2649[4]
  return i2648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2657 = data
  i2656.name = i2657[0]
  i2656.defaultWeight = i2657[1]
  i2656.blendingMode = i2657[2]
  i2656.avatarMask = i2657[3]
  i2656.syncedLayerIndex = i2657[4]
  i2656.syncedLayerAffectsTiming = !!i2657[5]
  i2656.syncedLayers = i2657[6]
  i2656.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2657[7], i2656.stateMachine)
  return i2656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2659 = data
  i2658.id = i2659[0]
  i2658.name = i2659[1]
  i2658.path = i2659[2]
  var i2661 = i2659[3]
  var i2660 = []
  for(var i = 0; i < i2661.length; i += 1) {
    i2660.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2661[i + 0]) );
  }
  i2658.states = i2660
  var i2663 = i2659[4]
  var i2662 = []
  for(var i = 0; i < i2663.length; i += 1) {
    i2662.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2663[i + 0]) );
  }
  i2658.machines = i2662
  var i2665 = i2659[5]
  var i2664 = []
  for(var i = 0; i < i2665.length; i += 1) {
    i2664.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2665[i + 0]) );
  }
  i2658.entryStateTransitions = i2664
  var i2667 = i2659[6]
  var i2666 = []
  for(var i = 0; i < i2667.length; i += 1) {
    i2666.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2667[i + 0]) );
  }
  i2658.exitStateTransitions = i2666
  var i2669 = i2659[7]
  var i2668 = []
  for(var i = 0; i < i2669.length; i += 1) {
    i2668.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2669[i + 0]) );
  }
  i2658.anyStateTransitions = i2668
  i2658.defaultStateId = i2659[8]
  return i2658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2673 = data
  i2672.id = i2673[0]
  i2672.name = i2673[1]
  i2672.cycleOffset = i2673[2]
  i2672.cycleOffsetParameter = i2673[3]
  i2672.cycleOffsetParameterActive = !!i2673[4]
  i2672.mirror = !!i2673[5]
  i2672.mirrorParameter = i2673[6]
  i2672.mirrorParameterActive = !!i2673[7]
  i2672.motionId = i2673[8]
  i2672.nameHash = i2673[9]
  i2672.fullPathHash = i2673[10]
  i2672.speed = i2673[11]
  i2672.speedParameter = i2673[12]
  i2672.speedParameterActive = !!i2673[13]
  i2672.tag = i2673[14]
  i2672.tagHash = i2673[15]
  i2672.writeDefaultValues = !!i2673[16]
  var i2675 = i2673[17]
  var i2674 = []
  for(var i = 0; i < i2675.length; i += 2) {
  request.r(i2675[i + 0], i2675[i + 1], 2, i2674, '')
  }
  i2672.behaviours = i2674
  var i2677 = i2673[18]
  var i2676 = []
  for(var i = 0; i < i2677.length; i += 1) {
    i2676.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2677[i + 0]) );
  }
  i2672.transitions = i2676
  return i2672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2682 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2683 = data
  i2682.fullPath = i2683[0]
  i2682.canTransitionToSelf = !!i2683[1]
  i2682.duration = i2683[2]
  i2682.exitTime = i2683[3]
  i2682.hasExitTime = !!i2683[4]
  i2682.hasFixedDuration = !!i2683[5]
  i2682.interruptionSource = i2683[6]
  i2682.offset = i2683[7]
  i2682.orderedInterruption = !!i2683[8]
  i2682.destinationStateId = i2683[9]
  i2682.isExit = !!i2683[10]
  i2682.mute = !!i2683[11]
  i2682.solo = !!i2683[12]
  var i2685 = i2683[13]
  var i2684 = []
  for(var i = 0; i < i2685.length; i += 1) {
    i2684.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2685[i + 0]) );
  }
  i2682.conditions = i2684
  return i2682
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2689 = data
  i2688.mode = i2689[0]
  i2688.parameter = i2689[1]
  i2688.threshold = i2689[2]
  return i2688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2695 = data
  i2694.destinationStateId = i2695[0]
  i2694.isExit = !!i2695[1]
  i2694.mute = !!i2695[2]
  i2694.solo = !!i2695[3]
  var i2697 = i2695[4]
  var i2696 = []
  for(var i = 0; i < i2697.length; i += 1) {
    i2696.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2697[i + 0]) );
  }
  i2694.conditions = i2696
  return i2694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2701 = data
  i2700.defaultBool = !!i2701[0]
  i2700.defaultFloat = i2701[1]
  i2700.defaultInt = i2701[2]
  i2700.name = i2701[3]
  i2700.nameHash = i2701[4]
  i2700.type = i2701[5]
  return i2700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2702 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2703 = data
  i2702.name = i2703[0]
  i2702.bytes64 = i2703[1]
  i2702.data = i2703[2]
  return i2702
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2704 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2705 = data
  i2704.normalStyle = i2705[0]
  i2704.normalSpacingOffset = i2705[1]
  i2704.boldStyle = i2705[2]
  i2704.boldSpacing = i2705[3]
  i2704.italicStyle = i2705[4]
  i2704.tabSize = i2705[5]
  request.r(i2705[6], i2705[7], 0, i2704, 'atlas')
  i2704.m_SourceFontFileGUID = i2705[8]
  i2704.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2705[9], i2704.m_CreationSettings)
  request.r(i2705[10], i2705[11], 0, i2704, 'm_SourceFontFile')
  i2704.m_SourceFontFilePath = i2705[12]
  i2704.m_AtlasPopulationMode = i2705[13]
  i2704.InternalDynamicOS = !!i2705[14]
  var i2707 = i2705[15]
  var i2706 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2707.length; i += 1) {
    i2706.add(request.d('UnityEngine.TextCore.Glyph', i2707[i + 0]));
  }
  i2704.m_GlyphTable = i2706
  var i2709 = i2705[16]
  var i2708 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2709.length; i += 1) {
    i2708.add(request.d('TMPro.TMP_Character', i2709[i + 0]));
  }
  i2704.m_CharacterTable = i2708
  var i2711 = i2705[17]
  var i2710 = []
  for(var i = 0; i < i2711.length; i += 2) {
  request.r(i2711[i + 0], i2711[i + 1], 2, i2710, '')
  }
  i2704.m_AtlasTextures = i2710
  i2704.m_AtlasTextureIndex = i2705[18]
  i2704.m_IsMultiAtlasTexturesEnabled = !!i2705[19]
  i2704.m_GetFontFeatures = !!i2705[20]
  i2704.m_ClearDynamicDataOnBuild = !!i2705[21]
  i2704.m_AtlasWidth = i2705[22]
  i2704.m_AtlasHeight = i2705[23]
  i2704.m_AtlasPadding = i2705[24]
  i2704.m_AtlasRenderMode = i2705[25]
  var i2713 = i2705[26]
  var i2712 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2713.length; i += 1) {
    i2712.add(request.d('UnityEngine.TextCore.GlyphRect', i2713[i + 0]));
  }
  i2704.m_UsedGlyphRects = i2712
  var i2715 = i2705[27]
  var i2714 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2715.length; i += 1) {
    i2714.add(request.d('UnityEngine.TextCore.GlyphRect', i2715[i + 0]));
  }
  i2704.m_FreeGlyphRects = i2714
  i2704.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2705[28], i2704.m_FontFeatureTable)
  i2704.m_ShouldReimportFontFeatures = !!i2705[29]
  var i2717 = i2705[30]
  var i2716 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2717.length; i += 2) {
  request.r(i2717[i + 0], i2717[i + 1], 1, i2716, '')
  }
  i2704.m_FallbackFontAssetTable = i2716
  var i2719 = i2705[31]
  var i2718 = []
  for(var i = 0; i < i2719.length; i += 1) {
    i2718.push( request.d('TMPro.TMP_FontWeightPair', i2719[i + 0]) );
  }
  i2704.m_FontWeightTable = i2718
  var i2721 = i2705[32]
  var i2720 = []
  for(var i = 0; i < i2721.length; i += 1) {
    i2720.push( request.d('TMPro.TMP_FontWeightPair', i2721[i + 0]) );
  }
  i2704.fontWeights = i2720
  i2704.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2705[33], i2704.m_fontInfo)
  var i2723 = i2705[34]
  var i2722 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2723.length; i += 1) {
    i2722.add(request.d('TMPro.TMP_Glyph', i2723[i + 0]));
  }
  i2704.m_glyphInfoList = i2722
  i2704.m_KerningTable = request.d('TMPro.KerningTable', i2705[35], i2704.m_KerningTable)
  var i2725 = i2705[36]
  var i2724 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2725.length; i += 2) {
  request.r(i2725[i + 0], i2725[i + 1], 1, i2724, '')
  }
  i2704.fallbackFontAssets = i2724
  i2704.m_Version = i2705[37]
  i2704.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2705[38], i2704.m_FaceInfo)
  request.r(i2705[39], i2705[40], 0, i2704, 'm_Material')
  return i2704
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2726 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2727 = data
  i2726.sourceFontFileName = i2727[0]
  i2726.sourceFontFileGUID = i2727[1]
  i2726.faceIndex = i2727[2]
  i2726.pointSizeSamplingMode = i2727[3]
  i2726.pointSize = i2727[4]
  i2726.padding = i2727[5]
  i2726.paddingMode = i2727[6]
  i2726.packingMode = i2727[7]
  i2726.atlasWidth = i2727[8]
  i2726.atlasHeight = i2727[9]
  i2726.characterSetSelectionMode = i2727[10]
  i2726.characterSequence = i2727[11]
  i2726.referencedFontAssetGUID = i2727[12]
  i2726.referencedTextAssetGUID = i2727[13]
  i2726.fontStyle = i2727[14]
  i2726.fontStyleModifier = i2727[15]
  i2726.renderMode = i2727[16]
  i2726.includeFontFeatures = !!i2727[17]
  return i2726
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2730 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2731 = data
  i2730.m_Index = i2731[0]
  i2730.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2731[1], i2730.m_Metrics)
  i2730.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2731[2], i2730.m_GlyphRect)
  i2730.m_Scale = i2731[3]
  i2730.m_AtlasIndex = i2731[4]
  i2730.m_ClassDefinitionType = i2731[5]
  return i2730
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2732 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2733 = data
  i2732.m_Width = i2733[0]
  i2732.m_Height = i2733[1]
  i2732.m_HorizontalBearingX = i2733[2]
  i2732.m_HorizontalBearingY = i2733[3]
  i2732.m_HorizontalAdvance = i2733[4]
  return i2732
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2734 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2735 = data
  i2734.m_X = i2735[0]
  i2734.m_Y = i2735[1]
  i2734.m_Width = i2735[2]
  i2734.m_Height = i2735[3]
  return i2734
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2738 = root || request.c( 'TMPro.TMP_Character' )
  var i2739 = data
  i2738.m_ElementType = i2739[0]
  i2738.m_Unicode = i2739[1]
  i2738.m_GlyphIndex = i2739[2]
  i2738.m_Scale = i2739[3]
  return i2738
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2744 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2745 = data
  var i2747 = i2745[0]
  var i2746 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2747.length; i += 1) {
    i2746.add(request.d('TMPro.MultipleSubstitutionRecord', i2747[i + 0]));
  }
  i2744.m_MultipleSubstitutionRecords = i2746
  var i2749 = i2745[1]
  var i2748 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2749.length; i += 1) {
    i2748.add(request.d('TMPro.LigatureSubstitutionRecord', i2749[i + 0]));
  }
  i2744.m_LigatureSubstitutionRecords = i2748
  var i2751 = i2745[2]
  var i2750 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2751.length; i += 1) {
    i2750.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2751[i + 0]));
  }
  i2744.m_GlyphPairAdjustmentRecords = i2750
  var i2753 = i2745[3]
  var i2752 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2753.length; i += 1) {
    i2752.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2753[i + 0]));
  }
  i2744.m_MarkToBaseAdjustmentRecords = i2752
  var i2755 = i2745[4]
  var i2754 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2755.length; i += 1) {
    i2754.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2755[i + 0]));
  }
  i2744.m_MarkToMarkAdjustmentRecords = i2754
  return i2744
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2758 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2759 = data
  i2758.m_TargetGlyphID = i2759[0]
  i2758.m_SubstituteGlyphIDs = i2759[1]
  return i2758
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2762 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2763 = data
  i2762.m_ComponentGlyphIDs = i2763[0]
  i2762.m_LigatureGlyphID = i2763[1]
  return i2762
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2766 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2767 = data
  i2766.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2767[0], i2766.m_FirstAdjustmentRecord)
  i2766.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2767[1], i2766.m_SecondAdjustmentRecord)
  i2766.m_FeatureLookupFlags = i2767[2]
  return i2766
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2768 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2769 = data
  i2768.m_GlyphIndex = i2769[0]
  i2768.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2769[1], i2768.m_GlyphValueRecord)
  return i2768
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2770 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2771 = data
  i2770.m_XPlacement = i2771[0]
  i2770.m_YPlacement = i2771[1]
  i2770.m_XAdvance = i2771[2]
  i2770.m_YAdvance = i2771[3]
  return i2770
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2774 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2775 = data
  i2774.m_BaseGlyphID = i2775[0]
  i2774.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2775[1], i2774.m_BaseGlyphAnchorPoint)
  i2774.m_MarkGlyphID = i2775[2]
  i2774.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2775[3], i2774.m_MarkPositionAdjustment)
  return i2774
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2776 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2777 = data
  i2776.m_XCoordinate = i2777[0]
  i2776.m_YCoordinate = i2777[1]
  return i2776
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2778 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2779 = data
  i2778.m_XPositionAdjustment = i2779[0]
  i2778.m_YPositionAdjustment = i2779[1]
  return i2778
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2782 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2783 = data
  i2782.m_BaseMarkGlyphID = i2783[0]
  i2782.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2783[1], i2782.m_BaseMarkGlyphAnchorPoint)
  i2782.m_CombiningMarkGlyphID = i2783[2]
  i2782.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2783[3], i2782.m_CombiningMarkPositionAdjustment)
  return i2782
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2788 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2789 = data
  request.r(i2789[0], i2789[1], 0, i2788, 'regularTypeface')
  request.r(i2789[2], i2789[3], 0, i2788, 'italicTypeface')
  return i2788
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2790 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2791 = data
  i2790.Name = i2791[0]
  i2790.PointSize = i2791[1]
  i2790.Scale = i2791[2]
  i2790.CharacterCount = i2791[3]
  i2790.LineHeight = i2791[4]
  i2790.Baseline = i2791[5]
  i2790.Ascender = i2791[6]
  i2790.CapHeight = i2791[7]
  i2790.Descender = i2791[8]
  i2790.CenterLine = i2791[9]
  i2790.SuperscriptOffset = i2791[10]
  i2790.SubscriptOffset = i2791[11]
  i2790.SubSize = i2791[12]
  i2790.Underline = i2791[13]
  i2790.UnderlineThickness = i2791[14]
  i2790.strikethrough = i2791[15]
  i2790.strikethroughThickness = i2791[16]
  i2790.TabWidth = i2791[17]
  i2790.Padding = i2791[18]
  i2790.AtlasWidth = i2791[19]
  i2790.AtlasHeight = i2791[20]
  return i2790
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2794 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2795 = data
  i2794.id = i2795[0]
  i2794.x = i2795[1]
  i2794.y = i2795[2]
  i2794.width = i2795[3]
  i2794.height = i2795[4]
  i2794.xOffset = i2795[5]
  i2794.yOffset = i2795[6]
  i2794.xAdvance = i2795[7]
  i2794.scale = i2795[8]
  return i2794
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2796 = root || request.c( 'TMPro.KerningTable' )
  var i2797 = data
  var i2799 = i2797[0]
  var i2798 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2799.length; i += 1) {
    i2798.add(request.d('TMPro.KerningPair', i2799[i + 0]));
  }
  i2796.kerningPairs = i2798
  return i2796
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2802 = root || request.c( 'TMPro.KerningPair' )
  var i2803 = data
  i2802.xOffset = i2803[0]
  i2802.m_FirstGlyph = i2803[1]
  i2802.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2803[2], i2802.m_FirstGlyphAdjustments)
  i2802.m_SecondGlyph = i2803[3]
  i2802.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2803[4], i2802.m_SecondGlyphAdjustments)
  i2802.m_IgnoreSpacingAdjustments = !!i2803[5]
  return i2802
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2804 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2805 = data
  i2804.m_FaceIndex = i2805[0]
  i2804.m_FamilyName = i2805[1]
  i2804.m_StyleName = i2805[2]
  i2804.m_PointSize = i2805[3]
  i2804.m_Scale = i2805[4]
  i2804.m_UnitsPerEM = i2805[5]
  i2804.m_LineHeight = i2805[6]
  i2804.m_AscentLine = i2805[7]
  i2804.m_CapLine = i2805[8]
  i2804.m_MeanLine = i2805[9]
  i2804.m_Baseline = i2805[10]
  i2804.m_DescentLine = i2805[11]
  i2804.m_SuperscriptOffset = i2805[12]
  i2804.m_SuperscriptSize = i2805[13]
  i2804.m_SubscriptOffset = i2805[14]
  i2804.m_SubscriptSize = i2805[15]
  i2804.m_UnderlineOffset = i2805[16]
  i2804.m_UnderlineThickness = i2805[17]
  i2804.m_StrikethroughOffset = i2805[18]
  i2804.m_StrikethroughThickness = i2805[19]
  i2804.m_TabWidth = i2805[20]
  return i2804
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i2806 = root || request.c( 'PlayerSO' )
  var i2807 = data
  i2806.maxSpeed = i2807[0]
  i2806.jumpImpulse = i2807[1]
  return i2806
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i2808 = root || request.c( 'FindMonsterDatabase' )
  var i2809 = data
  var i2811 = i2809[0]
  var i2810 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i2811.length; i += 2) {
  request.r(i2811[i + 0], i2811[i + 1], 1, i2810, '')
  }
  i2808.database = i2810
  return i2808
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i2814 = root || request.c( 'MonsterSO' )
  var i2815 = data
  i2814.id = i2815[0]
  i2814.displayName = i2815[1]
  request.r(i2815[2], i2815[3], 0, i2814, 'icon')
  request.r(i2815[4], i2815[5], 0, i2814, 'prefab')
  i2814.rarity = i2815[6]
  i2814.rarityColor = new pc.Color(i2815[7], i2815[8], i2815[9], i2815[10])
  return i2814
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2816 = root || request.c( 'TMPro.TMP_Settings' )
  var i2817 = data
  i2816.assetVersion = i2817[0]
  i2816.m_TextWrappingMode = i2817[1]
  i2816.m_enableKerning = !!i2817[2]
  var i2819 = i2817[3]
  var i2818 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2819.length; i += 1) {
    i2818.add(i2819[i + 0]);
  }
  i2816.m_ActiveFontFeatures = i2818
  i2816.m_enableExtraPadding = !!i2817[4]
  i2816.m_enableTintAllSprites = !!i2817[5]
  i2816.m_enableParseEscapeCharacters = !!i2817[6]
  i2816.m_EnableRaycastTarget = !!i2817[7]
  i2816.m_GetFontFeaturesAtRuntime = !!i2817[8]
  i2816.m_missingGlyphCharacter = i2817[9]
  i2816.m_ClearDynamicDataOnBuild = !!i2817[10]
  i2816.m_warningsDisabled = !!i2817[11]
  request.r(i2817[12], i2817[13], 0, i2816, 'm_defaultFontAsset')
  i2816.m_defaultFontAssetPath = i2817[14]
  i2816.m_defaultFontSize = i2817[15]
  i2816.m_defaultAutoSizeMinRatio = i2817[16]
  i2816.m_defaultAutoSizeMaxRatio = i2817[17]
  i2816.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2817[18], i2817[19] )
  i2816.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2817[20], i2817[21] )
  i2816.m_autoSizeTextContainer = !!i2817[22]
  i2816.m_IsTextObjectScaleStatic = !!i2817[23]
  var i2821 = i2817[24]
  var i2820 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2821.length; i += 2) {
  request.r(i2821[i + 0], i2821[i + 1], 1, i2820, '')
  }
  i2816.m_fallbackFontAssets = i2820
  i2816.m_matchMaterialPreset = !!i2817[25]
  i2816.m_HideSubTextObjects = !!i2817[26]
  request.r(i2817[27], i2817[28], 0, i2816, 'm_defaultSpriteAsset')
  i2816.m_defaultSpriteAssetPath = i2817[29]
  i2816.m_enableEmojiSupport = !!i2817[30]
  i2816.m_MissingCharacterSpriteUnicode = i2817[31]
  var i2823 = i2817[32]
  var i2822 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2823.length; i += 2) {
  request.r(i2823[i + 0], i2823[i + 1], 1, i2822, '')
  }
  i2816.m_EmojiFallbackTextAssets = i2822
  i2816.m_defaultColorGradientPresetsPath = i2817[33]
  request.r(i2817[34], i2817[35], 0, i2816, 'm_defaultStyleSheet')
  i2816.m_StyleSheetsResourcePath = i2817[36]
  request.r(i2817[37], i2817[38], 0, i2816, 'm_leadingCharacters')
  request.r(i2817[39], i2817[40], 0, i2816, 'm_followingCharacters')
  i2816.m_UseModernHangulLineBreakingRules = !!i2817[41]
  return i2816
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2826 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2827 = data
  request.r(i2827[0], i2827[1], 0, i2826, 'spriteSheet')
  var i2829 = i2827[2]
  var i2828 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2829.length; i += 1) {
    i2828.add(request.d('TMPro.TMP_Sprite', i2829[i + 0]));
  }
  i2826.spriteInfoList = i2828
  var i2831 = i2827[3]
  var i2830 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2831.length; i += 2) {
  request.r(i2831[i + 0], i2831[i + 1], 1, i2830, '')
  }
  i2826.fallbackSpriteAssets = i2830
  var i2833 = i2827[4]
  var i2832 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2833.length; i += 1) {
    i2832.add(request.d('TMPro.TMP_SpriteCharacter', i2833[i + 0]));
  }
  i2826.m_SpriteCharacterTable = i2832
  var i2835 = i2827[5]
  var i2834 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2835.length; i += 1) {
    i2834.add(request.d('TMPro.TMP_SpriteGlyph', i2835[i + 0]));
  }
  i2826.m_GlyphTable = i2834
  i2826.m_Version = i2827[6]
  i2826.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2827[7], i2826.m_FaceInfo)
  request.r(i2827[8], i2827[9], 0, i2826, 'm_Material')
  return i2826
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2838 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2839 = data
  i2838.name = i2839[0]
  i2838.hashCode = i2839[1]
  i2838.unicode = i2839[2]
  i2838.pivot = new pc.Vec2( i2839[3], i2839[4] )
  request.r(i2839[5], i2839[6], 0, i2838, 'sprite')
  i2838.id = i2839[7]
  i2838.x = i2839[8]
  i2838.y = i2839[9]
  i2838.width = i2839[10]
  i2838.height = i2839[11]
  i2838.xOffset = i2839[12]
  i2838.yOffset = i2839[13]
  i2838.xAdvance = i2839[14]
  i2838.scale = i2839[15]
  return i2838
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2844 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2845 = data
  i2844.m_Name = i2845[0]
  i2844.m_ElementType = i2845[1]
  i2844.m_Unicode = i2845[2]
  i2844.m_GlyphIndex = i2845[3]
  i2844.m_Scale = i2845[4]
  return i2844
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2848 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2849 = data
  request.r(i2849[0], i2849[1], 0, i2848, 'sprite')
  i2848.m_Index = i2849[2]
  i2848.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2849[3], i2848.m_Metrics)
  i2848.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2849[4], i2848.m_GlyphRect)
  i2848.m_Scale = i2849[5]
  i2848.m_AtlasIndex = i2849[6]
  i2848.m_ClassDefinitionType = i2849[7]
  return i2848
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2850 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2851 = data
  var i2853 = i2851[0]
  var i2852 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2853.length; i += 1) {
    i2852.add(request.d('TMPro.TMP_Style', i2853[i + 0]));
  }
  i2850.m_StyleList = i2852
  return i2850
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2856 = root || request.c( 'TMPro.TMP_Style' )
  var i2857 = data
  i2856.m_Name = i2857[0]
  i2856.m_HashCode = i2857[1]
  i2856.m_OpeningDefinition = i2857[2]
  i2856.m_ClosingDefinition = i2857[3]
  i2856.m_OpeningTagArray = i2857[4]
  i2856.m_ClosingTagArray = i2857[5]
  return i2856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2859 = data
  var i2861 = i2859[0]
  var i2860 = []
  for(var i = 0; i < i2861.length; i += 1) {
    i2860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2861[i + 0]) );
  }
  i2858.files = i2860
  i2858.componentToPrefabIds = i2859[1]
  return i2858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2865 = data
  i2864.path = i2865[0]
  request.r(i2865[1], i2865[2], 0, i2864, 'unityObject')
  return i2864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2867 = data
  var i2869 = i2867[0]
  var i2868 = []
  for(var i = 0; i < i2869.length; i += 1) {
    i2868.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2869[i + 0]) );
  }
  i2866.scriptsExecutionOrder = i2868
  var i2871 = i2867[1]
  var i2870 = []
  for(var i = 0; i < i2871.length; i += 1) {
    i2870.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2871[i + 0]) );
  }
  i2866.sortingLayers = i2870
  var i2873 = i2867[2]
  var i2872 = []
  for(var i = 0; i < i2873.length; i += 1) {
    i2872.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2873[i + 0]) );
  }
  i2866.cullingLayers = i2872
  i2866.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2867[3], i2866.timeSettings)
  i2866.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2867[4], i2866.physicsSettings)
  i2866.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2867[5], i2866.physics2DSettings)
  i2866.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2867[6], i2866.qualitySettings)
  i2866.enableRealtimeShadows = !!i2867[7]
  i2866.enableAutoInstancing = !!i2867[8]
  i2866.enableStaticBatching = !!i2867[9]
  i2866.enableDynamicBatching = !!i2867[10]
  i2866.usePreservativeDynamicBatching = !!i2867[11]
  i2866.lightmapEncodingQuality = i2867[12]
  i2866.desiredColorSpace = i2867[13]
  var i2875 = i2867[14]
  var i2874 = []
  for(var i = 0; i < i2875.length; i += 1) {
    i2874.push( i2875[i + 0] );
  }
  i2866.allTags = i2874
  return i2866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2879 = data
  i2878.name = i2879[0]
  i2878.value = i2879[1]
  return i2878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2883 = data
  i2882.id = i2883[0]
  i2882.name = i2883[1]
  i2882.value = i2883[2]
  return i2882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2887 = data
  i2886.id = i2887[0]
  i2886.name = i2887[1]
  return i2886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2889 = data
  i2888.fixedDeltaTime = i2889[0]
  i2888.maximumDeltaTime = i2889[1]
  i2888.timeScale = i2889[2]
  i2888.maximumParticleTimestep = i2889[3]
  return i2888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2891 = data
  i2890.gravity = new pc.Vec3( i2891[0], i2891[1], i2891[2] )
  i2890.defaultSolverIterations = i2891[3]
  i2890.bounceThreshold = i2891[4]
  i2890.autoSyncTransforms = !!i2891[5]
  i2890.autoSimulation = !!i2891[6]
  var i2893 = i2891[7]
  var i2892 = []
  for(var i = 0; i < i2893.length; i += 1) {
    i2892.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2893[i + 0]) );
  }
  i2890.collisionMatrix = i2892
  return i2890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2897 = data
  i2896.enabled = !!i2897[0]
  i2896.layerId = i2897[1]
  i2896.otherLayerId = i2897[2]
  return i2896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2899 = data
  request.r(i2899[0], i2899[1], 0, i2898, 'material')
  i2898.gravity = new pc.Vec2( i2899[2], i2899[3] )
  i2898.positionIterations = i2899[4]
  i2898.velocityIterations = i2899[5]
  i2898.velocityThreshold = i2899[6]
  i2898.maxLinearCorrection = i2899[7]
  i2898.maxAngularCorrection = i2899[8]
  i2898.maxTranslationSpeed = i2899[9]
  i2898.maxRotationSpeed = i2899[10]
  i2898.baumgarteScale = i2899[11]
  i2898.baumgarteTOIScale = i2899[12]
  i2898.timeToSleep = i2899[13]
  i2898.linearSleepTolerance = i2899[14]
  i2898.angularSleepTolerance = i2899[15]
  i2898.defaultContactOffset = i2899[16]
  i2898.autoSimulation = !!i2899[17]
  i2898.queriesHitTriggers = !!i2899[18]
  i2898.queriesStartInColliders = !!i2899[19]
  i2898.callbacksOnDisable = !!i2899[20]
  i2898.reuseCollisionCallbacks = !!i2899[21]
  i2898.autoSyncTransforms = !!i2899[22]
  var i2901 = i2899[23]
  var i2900 = []
  for(var i = 0; i < i2901.length; i += 1) {
    i2900.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2901[i + 0]) );
  }
  i2898.collisionMatrix = i2900
  return i2898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2905 = data
  i2904.enabled = !!i2905[0]
  i2904.layerId = i2905[1]
  i2904.otherLayerId = i2905[2]
  return i2904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2907 = data
  var i2909 = i2907[0]
  var i2908 = []
  for(var i = 0; i < i2909.length; i += 1) {
    i2908.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2909[i + 0]) );
  }
  i2906.qualityLevels = i2908
  var i2911 = i2907[1]
  var i2910 = []
  for(var i = 0; i < i2911.length; i += 1) {
    i2910.push( i2911[i + 0] );
  }
  i2906.names = i2910
  i2906.shadows = i2907[2]
  i2906.anisotropicFiltering = i2907[3]
  i2906.antiAliasing = i2907[4]
  i2906.lodBias = i2907[5]
  i2906.shadowCascades = i2907[6]
  i2906.shadowDistance = i2907[7]
  i2906.shadowmaskMode = i2907[8]
  i2906.shadowProjection = i2907[9]
  i2906.shadowResolution = i2907[10]
  i2906.softParticles = !!i2907[11]
  i2906.softVegetation = !!i2907[12]
  i2906.activeColorSpace = i2907[13]
  i2906.desiredColorSpace = i2907[14]
  i2906.masterTextureLimit = i2907[15]
  i2906.maxQueuedFrames = i2907[16]
  i2906.particleRaycastBudget = i2907[17]
  i2906.pixelLightCount = i2907[18]
  i2906.realtimeReflectionProbes = !!i2907[19]
  i2906.shadowCascade2Split = i2907[20]
  i2906.shadowCascade4Split = new pc.Vec3( i2907[21], i2907[22], i2907[23] )
  i2906.streamingMipmapsActive = !!i2907[24]
  i2906.vSyncCount = i2907[25]
  i2906.asyncUploadBufferSize = i2907[26]
  i2906.asyncUploadTimeSlice = i2907[27]
  i2906.billboardsFaceCameraPosition = !!i2907[28]
  i2906.shadowNearPlaneOffset = i2907[29]
  i2906.streamingMipmapsMemoryBudget = i2907[30]
  i2906.maximumLODLevel = i2907[31]
  i2906.streamingMipmapsAddAllCameras = !!i2907[32]
  i2906.streamingMipmapsMaxLevelReduction = i2907[33]
  i2906.streamingMipmapsRenderersPerFrame = i2907[34]
  i2906.resolutionScalingFixedDPIFactor = i2907[35]
  i2906.streamingMipmapsMaxFileIORequests = i2907[36]
  i2906.currentQualityLevel = i2907[37]
  return i2906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2917 = data
  i2916.weight = i2917[0]
  i2916.vertices = i2917[1]
  i2916.normals = i2917[2]
  i2916.tangents = i2917[3]
  return i2916
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2918 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2919 = data
  i2918.xPlacement = i2919[0]
  i2918.yPlacement = i2919[1]
  i2918.xAdvance = i2919[2]
  i2918.yAdvance = i2919[3]
  return i2918
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"69":[70],"71":[70],"72":[70],"73":[70],"74":[70],"75":[70],"76":[49],"77":[35],"78":[79],"80":[79],"81":[79],"82":[79],"83":[79],"84":[79],"85":[86],"87":[86],"88":[86],"89":[86],"90":[86],"91":[86],"92":[86],"93":[86],"94":[86],"95":[86],"96":[86],"97":[86],"98":[86],"99":[35],"100":[1],"101":[102],"103":[102],"21":[20],"42":[48],"104":[6],"105":[23],"106":[58],"107":[35],"108":[109],"110":[20],"111":[29,20],"112":[1],"113":[29,20],"114":[20],"115":[20],"116":[1,20],"27":[20,29],"117":[118],"119":[118],"120":[118],"121":[20],"122":[20],"25":[21],"26":[29,20],"123":[20],"23":[21],"124":[20],"125":[20],"126":[20],"127":[20],"128":[20],"129":[20],"130":[20],"131":[20],"132":[20],"133":[29,20],"134":[20],"135":[20],"136":[20],"137":[20],"138":[29,20],"139":[20],"140":[51],"141":[51],"52":[51],"142":[51],"143":[35],"144":[35]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.MonoBehaviour","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.AudioSource","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","TMPro.TextMeshProUGUI","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","UnityEngine.Sprite","TMPro.TMP_FontAsset","UIRays","GameButton","UnityEngine.Light","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","FM3rdInput","UnityEngine.GameObject","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableAudio","LunaController","ControlsTutorial","HiddenMonster","Billboard","UnityEngine.SpriteRenderer","MorphUnlockedPanel","MorphTapStory","MonsterSO","ConfettiBurst","ScaleYoyo","UnityEngine.Cubemap","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","SolidBox","AutoCanvasScaler","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "BAH_V06";

Deserializers.lunaInitializationTime = "11/16/2026 09:36:06";

Deserializers.lunaDaysRunning = "0.7";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_TamNTM_BAH_V06_HoaiTT";

Deserializers.lunaAppID = "43843";

Deserializers.projectId = "8d727e9100e9de143a2cceac38d15a12";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1650";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4233";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.BAH_V06";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "91fad37f-334f-4015-ae24-1abe033c559e";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

