var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2184 = root || request.c( 'UnityEngine.JointSpring' )
  var i2185 = data
  i2184.spring = i2185[0]
  i2184.damper = i2185[1]
  i2184.targetPosition = i2185[2]
  return i2184
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2186 = root || request.c( 'UnityEngine.JointMotor' )
  var i2187 = data
  i2186.m_TargetVelocity = i2187[0]
  i2186.m_Force = i2187[1]
  i2186.m_FreeSpin = i2187[2]
  return i2186
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2188 = root || request.c( 'UnityEngine.JointLimits' )
  var i2189 = data
  i2188.m_Min = i2189[0]
  i2188.m_Max = i2189[1]
  i2188.m_Bounciness = i2189[2]
  i2188.m_BounceMinVelocity = i2189[3]
  i2188.m_ContactDistance = i2189[4]
  i2188.minBounce = i2189[5]
  i2188.maxBounce = i2189[6]
  return i2188
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2190 = root || request.c( 'UnityEngine.JointDrive' )
  var i2191 = data
  i2190.m_PositionSpring = i2191[0]
  i2190.m_PositionDamper = i2191[1]
  i2190.m_MaximumForce = i2191[2]
  i2190.m_UseAcceleration = i2191[3]
  return i2190
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2192 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2193 = data
  i2192.m_Spring = i2193[0]
  i2192.m_Damper = i2193[1]
  return i2192
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2194 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2195 = data
  i2194.m_Limit = i2195[0]
  i2194.m_Bounciness = i2195[1]
  i2194.m_ContactDistance = i2195[2]
  return i2194
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2196 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2197 = data
  i2196.m_ExtremumSlip = i2197[0]
  i2196.m_ExtremumValue = i2197[1]
  i2196.m_AsymptoteSlip = i2197[2]
  i2196.m_AsymptoteValue = i2197[3]
  i2196.m_Stiffness = i2197[4]
  return i2196
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2198 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2199 = data
  i2198.m_LowerAngle = i2199[0]
  i2198.m_UpperAngle = i2199[1]
  return i2198
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2200 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2201 = data
  i2200.m_MotorSpeed = i2201[0]
  i2200.m_MaximumMotorTorque = i2201[1]
  return i2200
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2202 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2203 = data
  i2202.m_DampingRatio = i2203[0]
  i2202.m_Frequency = i2203[1]
  i2202.m_Angle = i2203[2]
  return i2202
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2204 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2205 = data
  i2204.m_LowerTranslation = i2205[0]
  i2204.m_UpperTranslation = i2205[1]
  return i2204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2207 = data
  i2206.position = new pc.Vec3( i2207[0], i2207[1], i2207[2] )
  i2206.scale = new pc.Vec3( i2207[3], i2207[4], i2207[5] )
  i2206.rotation = new pc.Quat(i2207[6], i2207[7], i2207[8], i2207[9])
  return i2206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2209 = data
  request.r(i2209[0], i2209[1], 0, i2208, 'additionalVertexStreams')
  i2208.enabled = !!i2209[2]
  request.r(i2209[3], i2209[4], 0, i2208, 'sharedMaterial')
  var i2211 = i2209[5]
  var i2210 = []
  for(var i = 0; i < i2211.length; i += 2) {
  request.r(i2211[i + 0], i2211[i + 1], 2, i2210, '')
  }
  i2208.sharedMaterials = i2210
  i2208.receiveShadows = !!i2209[6]
  i2208.shadowCastingMode = i2209[7]
  i2208.sortingLayerID = i2209[8]
  i2208.sortingOrder = i2209[9]
  i2208.lightmapIndex = i2209[10]
  i2208.lightmapSceneIndex = i2209[11]
  i2208.lightmapScaleOffset = new pc.Vec4( i2209[12], i2209[13], i2209[14], i2209[15] )
  i2208.lightProbeUsage = i2209[16]
  i2208.reflectionProbeUsage = i2209[17]
  return i2208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2214 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2215 = data
  request.r(i2215[0], i2215[1], 0, i2214, 'sharedMesh')
  return i2214
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2217 = data
  request.r(i2217[0], i2217[1], 0, i2216, 'sharedMesh')
  i2216.convex = !!i2217[2]
  i2216.enabled = !!i2217[3]
  i2216.isTrigger = !!i2217[4]
  request.r(i2217[5], i2217[6], 0, i2216, 'material')
  return i2216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2219 = data
  i2218.name = i2219[0]
  i2218.tagId = i2219[1]
  i2218.enabled = !!i2219[2]
  i2218.isStatic = !!i2219[3]
  i2218.layer = i2219[4]
  return i2218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2221 = data
  i2220.center = new pc.Vec3( i2221[0], i2221[1], i2221[2] )
  i2220.size = new pc.Vec3( i2221[3], i2221[4], i2221[5] )
  i2220.enabled = !!i2221[6]
  i2220.isTrigger = !!i2221[7]
  request.r(i2221[8], i2221[9], 0, i2220, 'material')
  return i2220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2223 = data
  i2222.type = i2223[0]
  i2222.color = new pc.Color(i2223[1], i2223[2], i2223[3], i2223[4])
  i2222.cullingMask = i2223[5]
  i2222.intensity = i2223[6]
  i2222.range = i2223[7]
  i2222.spotAngle = i2223[8]
  i2222.shadows = i2223[9]
  i2222.shadowNormalBias = i2223[10]
  i2222.shadowBias = i2223[11]
  i2222.shadowStrength = i2223[12]
  i2222.shadowResolution = i2223[13]
  i2222.lightmapBakeType = i2223[14]
  i2222.renderMode = i2223[15]
  request.r(i2223[16], i2223[17], 0, i2222, 'cookie')
  i2222.cookieSize = i2223[18]
  i2222.shadowNearPlane = i2223[19]
  i2222.occlusionMaskChannel = i2223[20]
  i2222.isBaked = !!i2223[21]
  i2222.mixedLightingMode = i2223[22]
  i2222.enabled = !!i2223[23]
  return i2222
}

Deserializers["SolidBox"] = function (request, data, root) {
  var i2224 = root || request.c( 'SolidBox' )
  var i2225 = data
  i2224.liftOntoTop = i2225[0]
  return i2224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2226 = root || new pc.UnityMaterial()
  var i2227 = data
  i2226.name = i2227[0]
  request.r(i2227[1], i2227[2], 0, i2226, 'shader')
  i2226.renderQueue = i2227[3]
  i2226.enableInstancing = !!i2227[4]
  var i2229 = i2227[5]
  var i2228 = []
  for(var i = 0; i < i2229.length; i += 1) {
    i2228.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2229[i + 0]) );
  }
  i2226.floatParameters = i2228
  var i2231 = i2227[6]
  var i2230 = []
  for(var i = 0; i < i2231.length; i += 1) {
    i2230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2231[i + 0]) );
  }
  i2226.colorParameters = i2230
  var i2233 = i2227[7]
  var i2232 = []
  for(var i = 0; i < i2233.length; i += 1) {
    i2232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2233[i + 0]) );
  }
  i2226.vectorParameters = i2232
  var i2235 = i2227[8]
  var i2234 = []
  for(var i = 0; i < i2235.length; i += 1) {
    i2234.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2235[i + 0]) );
  }
  i2226.textureParameters = i2234
  var i2237 = i2227[9]
  var i2236 = []
  for(var i = 0; i < i2237.length; i += 1) {
    i2236.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2237[i + 0]) );
  }
  i2226.materialFlags = i2236
  return i2226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2241 = data
  i2240.name = i2241[0]
  i2240.value = i2241[1]
  return i2240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2245 = data
  i2244.name = i2245[0]
  i2244.value = new pc.Color(i2245[1], i2245[2], i2245[3], i2245[4])
  return i2244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2249 = data
  i2248.name = i2249[0]
  i2248.value = new pc.Vec4( i2249[1], i2249[2], i2249[3], i2249[4] )
  return i2248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2253 = data
  i2252.name = i2253[0]
  request.r(i2253[1], i2253[2], 0, i2252, 'value')
  return i2252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2257 = data
  i2256.name = i2257[0]
  i2256.enabled = !!i2257[1]
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2259 = data
  i2258.name = i2259[0]
  i2258.width = i2259[1]
  i2258.height = i2259[2]
  i2258.mipmapCount = i2259[3]
  i2258.anisoLevel = i2259[4]
  i2258.filterMode = i2259[5]
  i2258.hdr = !!i2259[6]
  i2258.format = i2259[7]
  i2258.wrapMode = i2259[8]
  i2258.alphaIsTransparency = !!i2259[9]
  i2258.alphaSource = i2259[10]
  i2258.graphicsFormat = i2259[11]
  i2258.sRGBTexture = !!i2259[12]
  i2258.desiredColorSpace = i2259[13]
  i2258.wrapU = i2259[14]
  i2258.wrapV = i2259[15]
  return i2258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2261 = data
  i2260.name = i2261[0]
  i2260.halfPrecision = !!i2261[1]
  i2260.useSimplification = !!i2261[2]
  i2260.useUInt32IndexFormat = !!i2261[3]
  i2260.vertexCount = i2261[4]
  i2260.aabb = i2261[5]
  var i2263 = i2261[6]
  var i2262 = []
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.push( !!i2263[i + 0] );
  }
  i2260.streams = i2262
  i2260.vertices = i2261[7]
  var i2265 = i2261[8]
  var i2264 = []
  for(var i = 0; i < i2265.length; i += 1) {
    i2264.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2265[i + 0]) );
  }
  i2260.subMeshes = i2264
  var i2267 = i2261[9]
  var i2266 = []
  for(var i = 0; i < i2267.length; i += 16) {
    i2266.push( new pc.Mat4().setData(i2267[i + 0], i2267[i + 1], i2267[i + 2], i2267[i + 3],  i2267[i + 4], i2267[i + 5], i2267[i + 6], i2267[i + 7],  i2267[i + 8], i2267[i + 9], i2267[i + 10], i2267[i + 11],  i2267[i + 12], i2267[i + 13], i2267[i + 14], i2267[i + 15]) );
  }
  i2260.bindposes = i2266
  var i2269 = i2261[10]
  var i2268 = []
  for(var i = 0; i < i2269.length; i += 1) {
    i2268.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2269[i + 0]) );
  }
  i2260.blendShapes = i2268
  return i2260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2275 = data
  i2274.triangles = i2275[0]
  return i2274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2281 = data
  i2280.name = i2281[0]
  var i2283 = i2281[1]
  var i2282 = []
  for(var i = 0; i < i2283.length; i += 1) {
    i2282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2283[i + 0]) );
  }
  i2280.frames = i2282
  return i2280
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

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i2348 = root || request.c( 'FindMonsterManager' )
  var i2349 = data
  request.r(i2349[0], i2349[1], 0, i2348, 'database')
  var i2351 = i2349[2]
  var i2350 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i2351.length; i += 2) {
  request.r(i2351[i + 0], i2351[i + 1], 1, i2350, '')
  }
  i2348.listRespawn = i2350
  request.r(i2349[3], i2349[4], 0, i2348, 'playerTransform')
  request.r(i2349[5], i2349[6], 0, i2348, 'targetTutorial')
  request.r(i2349[7], i2349[8], 0, i2348, 'arrowTut')
  var i2353 = i2349[9]
  var i2352 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i2353.length; i += 2) {
  request.r(i2353[i + 0], i2353[i + 1], 1, i2352, '')
  }
  i2348.monsters = i2352
  i2348.playerTouchSize = new pc.Vec3( i2349[10], i2349[11], i2349[12] )
  request.r(i2349[13], i2349[14], 0, i2348, 'hiddenMonsterPanel')
  return i2348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i2358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i2359 = data
  i2358.textureMode = i2359[0]
  i2358.alignment = i2359[1]
  i2358.widthCurve = new pc.AnimationCurve( { keys_flow: i2359[2] } )
  i2358.colorGradient = i2359[3] ? new pc.ColorGradient(i2359[3][0], i2359[3][1], i2359[3][2]) : null
  var i2361 = i2359[4]
  var i2360 = []
  for(var i = 0; i < i2361.length; i += 3) {
    i2360.push( new pc.Vec3( i2361[i + 0], i2361[i + 1], i2361[i + 2] ) );
  }
  i2358.positions = i2360
  i2358.positionCount = i2359[5]
  i2358.widthMultiplier = i2359[6]
  i2358.startWidth = i2359[7]
  i2358.endWidth = i2359[8]
  i2358.numCornerVertices = i2359[9]
  i2358.numCapVertices = i2359[10]
  i2358.useWorldSpace = !!i2359[11]
  i2358.loop = !!i2359[12]
  i2358.startColor = new pc.Color(i2359[13], i2359[14], i2359[15], i2359[16])
  i2358.endColor = new pc.Color(i2359[17], i2359[18], i2359[19], i2359[20])
  i2358.generateLightingData = !!i2359[21]
  i2358.enabled = !!i2359[22]
  request.r(i2359[23], i2359[24], 0, i2358, 'sharedMaterial')
  var i2363 = i2359[25]
  var i2362 = []
  for(var i = 0; i < i2363.length; i += 2) {
  request.r(i2363[i + 0], i2363[i + 1], 2, i2362, '')
  }
  i2358.sharedMaterials = i2362
  i2358.receiveShadows = !!i2359[26]
  i2358.shadowCastingMode = i2359[27]
  i2358.sortingLayerID = i2359[28]
  i2358.sortingOrder = i2359[29]
  i2358.lightmapIndex = i2359[30]
  i2358.lightmapSceneIndex = i2359[31]
  i2358.lightmapScaleOffset = new pc.Vec4( i2359[32], i2359[33], i2359[34], i2359[35] )
  i2358.lightProbeUsage = i2359[36]
  i2358.reflectionProbeUsage = i2359[37]
  return i2358
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i2366 = root || request.c( 'TurtorialArrow' )
  var i2367 = data
  request.r(i2367[0], i2367[1], 0, i2366, 'lineRenderer')
  i2366.offset = new pc.Vec3( i2367[2], i2367[3], i2367[4] )
  i2366.planetSegments = i2367[5]
  return i2366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2369 = data
  request.r(i2369[0], i2369[1], 0, i2368, 'animatorController')
  request.r(i2369[2], i2369[3], 0, i2368, 'avatar')
  i2368.updateMode = i2369[4]
  i2368.hasTransformHierarchy = !!i2369[5]
  i2368.applyRootMotion = !!i2369[6]
  var i2371 = i2369[7]
  var i2370 = []
  for(var i = 0; i < i2371.length; i += 2) {
  request.r(i2371[i + 0], i2371[i + 1], 2, i2370, '')
  }
  i2368.humanBones = i2370
  i2368.enabled = !!i2369[8]
  return i2368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2375 = data
  request.r(i2375[0], i2375[1], 0, i2374, 'clip')
  request.r(i2375[2], i2375[3], 0, i2374, 'outputAudioMixerGroup')
  i2374.playOnAwake = !!i2375[4]
  i2374.loop = !!i2375[5]
  i2374.time = i2375[6]
  i2374.volume = i2375[7]
  i2374.pitch = i2375[8]
  i2374.enabled = !!i2375[9]
  return i2374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2376 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2377 = data
  i2376.color = new pc.Color(i2377[0], i2377[1], i2377[2], i2377[3])
  request.r(i2377[4], i2377[5], 0, i2376, 'sprite')
  i2376.flipX = !!i2377[6]
  i2376.flipY = !!i2377[7]
  i2376.drawMode = i2377[8]
  i2376.size = new pc.Vec2( i2377[9], i2377[10] )
  i2376.tileMode = i2377[11]
  i2376.adaptiveModeThreshold = i2377[12]
  i2376.maskInteraction = i2377[13]
  i2376.spriteSortPoint = i2377[14]
  i2376.enabled = !!i2377[15]
  request.r(i2377[16], i2377[17], 0, i2376, 'sharedMaterial')
  var i2379 = i2377[18]
  var i2378 = []
  for(var i = 0; i < i2379.length; i += 2) {
  request.r(i2379[i + 0], i2379[i + 1], 2, i2378, '')
  }
  i2376.sharedMaterials = i2378
  i2376.receiveShadows = !!i2377[19]
  i2376.shadowCastingMode = i2377[20]
  i2376.sortingLayerID = i2377[21]
  i2376.sortingOrder = i2377[22]
  i2376.lightmapIndex = i2377[23]
  i2376.lightmapSceneIndex = i2377[24]
  i2376.lightmapScaleOffset = new pc.Vec4( i2377[25], i2377[26], i2377[27], i2377[28] )
  i2376.lightProbeUsage = i2377[29]
  i2376.reflectionProbeUsage = i2377[30]
  return i2376
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2381 = data
  i2380.pivot = new pc.Vec2( i2381[0], i2381[1] )
  i2380.anchorMin = new pc.Vec2( i2381[2], i2381[3] )
  i2380.anchorMax = new pc.Vec2( i2381[4], i2381[5] )
  i2380.sizeDelta = new pc.Vec2( i2381[6], i2381[7] )
  i2380.anchoredPosition3D = new pc.Vec3( i2381[8], i2381[9], i2381[10] )
  i2380.rotation = new pc.Quat(i2381[11], i2381[12], i2381[13], i2381[14])
  i2380.scale = new pc.Vec3( i2381[15], i2381[16], i2381[17] )
  return i2380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2383 = data
  i2382.planeDistance = i2383[0]
  i2382.referencePixelsPerUnit = i2383[1]
  i2382.isFallbackOverlay = !!i2383[2]
  i2382.renderMode = i2383[3]
  i2382.renderOrder = i2383[4]
  i2382.sortingLayerName = i2383[5]
  i2382.sortingOrder = i2383[6]
  i2382.scaleFactor = i2383[7]
  request.r(i2383[8], i2383[9], 0, i2382, 'worldCamera')
  i2382.overrideSorting = !!i2383[10]
  i2382.pixelPerfect = !!i2383[11]
  i2382.targetDisplay = i2383[12]
  i2382.overridePixelPerfect = !!i2383[13]
  i2382.enabled = !!i2383[14]
  return i2382
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2384 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2385 = data
  i2384.m_UiScaleMode = i2385[0]
  i2384.m_ReferencePixelsPerUnit = i2385[1]
  i2384.m_ScaleFactor = i2385[2]
  i2384.m_ReferenceResolution = new pc.Vec2( i2385[3], i2385[4] )
  i2384.m_ScreenMatchMode = i2385[5]
  i2384.m_MatchWidthOrHeight = i2385[6]
  i2384.m_PhysicalUnit = i2385[7]
  i2384.m_FallbackScreenDPI = i2385[8]
  i2384.m_DefaultSpriteDPI = i2385[9]
  i2384.m_DynamicPixelsPerUnit = i2385[10]
  i2384.m_PresetInfoIsWorld = !!i2385[11]
  return i2384
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2386 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2387 = data
  i2386.m_Alpha = i2387[0]
  i2386.m_Interactable = !!i2387[1]
  i2386.m_BlocksRaycasts = !!i2387[2]
  i2386.m_IgnoreParentGroups = !!i2387[3]
  i2386.enabled = !!i2387[4]
  return i2386
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2388 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2389 = data
  i2388.m_IgnoreReversedGraphics = !!i2389[0]
  i2388.m_BlockingObjects = i2389[1]
  i2388.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2389[2] )
  return i2388
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i2390 = root || request.c( 'HiddenMonsterPanel' )
  var i2391 = data
  request.r(i2391[0], i2391[1], 0, i2390, 'icon')
  i2390.openSound = request.d('FMAudio', i2391[2], i2390.openSound)
  request.r(i2391[3], i2391[4], 0, i2390, 'popRoot')
  i2390.popDuration = i2391[5]
  return i2390
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i2392 = root || request.c( 'FMAudio' )
  var i2393 = data
  request.r(i2393[0], i2393[1], 0, i2392, 'clip')
  i2392.channel = i2393[2]
  i2392.volume = i2393[3]
  return i2392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2395 = data
  i2394.cullTransparentMesh = !!i2395[0]
  return i2394
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2396 = root || request.c( 'UnityEngine.UI.Image' )
  var i2397 = data
  request.r(i2397[0], i2397[1], 0, i2396, 'm_Sprite')
  i2396.m_Type = i2397[2]
  i2396.m_PreserveAspect = !!i2397[3]
  i2396.m_FillCenter = !!i2397[4]
  i2396.m_FillMethod = i2397[5]
  i2396.m_FillAmount = i2397[6]
  i2396.m_FillClockwise = !!i2397[7]
  i2396.m_FillOrigin = i2397[8]
  i2396.m_UseSpriteMesh = !!i2397[9]
  i2396.m_PixelsPerUnitMultiplier = i2397[10]
  request.r(i2397[11], i2397[12], 0, i2396, 'm_Material')
  i2396.m_Maskable = !!i2397[13]
  i2396.m_Color = new pc.Color(i2397[14], i2397[15], i2397[16], i2397[17])
  i2396.m_RaycastTarget = !!i2397[18]
  i2396.m_RaycastPadding = new pc.Vec4( i2397[19], i2397[20], i2397[21], i2397[22] )
  return i2396
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i2398 = root || request.c( 'ScaleYoyo' )
  var i2399 = data
  i2398.delay = i2399[0]
  i2398.duration = i2399[1]
  i2398.easeType = i2399[2]
  i2398.loops = i2399[3]
  i2398.loopType = i2399[4]
  i2398.animationType = i2399[5]
  i2398.endValueV3 = new pc.Vec3( i2399[6], i2399[7], i2399[8] )
  i2398.isRelative = !!i2399[9]
  i2398.autoPlay = !!i2399[10]
  return i2398
}

Deserializers["GameButton"] = function (request, data, root) {
  var i2400 = root || request.c( 'GameButton' )
  var i2401 = data
  request.r(i2401[0], i2401[1], 0, i2400, 'background')
  request.r(i2401[2], i2401[3], 0, i2400, 'icon')
  request.r(i2401[4], i2401[5], 0, i2400, 'title')
  i2400.scale = new pc.Vec3( i2401[6], i2401[7], i2401[8] )
  i2400.pressAudio = request.d('FMAudio', i2401[9], i2400.pressAudio)
  i2400.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2401[10], i2400.m_OnClick)
  i2400.m_Navigation = request.d('UnityEngine.UI.Navigation', i2401[11], i2400.m_Navigation)
  i2400.m_Transition = i2401[12]
  i2400.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2401[13], i2400.m_Colors)
  i2400.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2401[14], i2400.m_SpriteState)
  i2400.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2401[15], i2400.m_AnimationTriggers)
  i2400.m_Interactable = !!i2401[16]
  request.r(i2401[17], i2401[18], 0, i2400, 'm_TargetGraphic')
  return i2400
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2402 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2403 = data
  i2402.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2403[0], i2402.m_PersistentCalls)
  return i2402
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2404 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2405 = data
  var i2407 = i2405[0]
  var i2406 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2407.length; i += 1) {
    i2406.add(request.d('UnityEngine.Events.PersistentCall', i2407[i + 0]));
  }
  i2404.m_Calls = i2406
  return i2404
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2410 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2411 = data
  request.r(i2411[0], i2411[1], 0, i2410, 'm_Target')
  i2410.m_TargetAssemblyTypeName = i2411[2]
  i2410.m_MethodName = i2411[3]
  i2410.m_Mode = i2411[4]
  i2410.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2411[5], i2410.m_Arguments)
  i2410.m_CallState = i2411[6]
  return i2410
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2412 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2413 = data
  i2412.m_Mode = i2413[0]
  i2412.m_WrapAround = !!i2413[1]
  request.r(i2413[2], i2413[3], 0, i2412, 'm_SelectOnUp')
  request.r(i2413[4], i2413[5], 0, i2412, 'm_SelectOnDown')
  request.r(i2413[6], i2413[7], 0, i2412, 'm_SelectOnLeft')
  request.r(i2413[8], i2413[9], 0, i2412, 'm_SelectOnRight')
  return i2412
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2414 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2415 = data
  i2414.m_NormalColor = new pc.Color(i2415[0], i2415[1], i2415[2], i2415[3])
  i2414.m_HighlightedColor = new pc.Color(i2415[4], i2415[5], i2415[6], i2415[7])
  i2414.m_PressedColor = new pc.Color(i2415[8], i2415[9], i2415[10], i2415[11])
  i2414.m_SelectedColor = new pc.Color(i2415[12], i2415[13], i2415[14], i2415[15])
  i2414.m_DisabledColor = new pc.Color(i2415[16], i2415[17], i2415[18], i2415[19])
  i2414.m_ColorMultiplier = i2415[20]
  i2414.m_FadeDuration = i2415[21]
  return i2414
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2416 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2417 = data
  request.r(i2417[0], i2417[1], 0, i2416, 'm_HighlightedSprite')
  request.r(i2417[2], i2417[3], 0, i2416, 'm_PressedSprite')
  request.r(i2417[4], i2417[5], 0, i2416, 'm_SelectedSprite')
  request.r(i2417[6], i2417[7], 0, i2416, 'm_DisabledSprite')
  return i2416
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2418 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2419 = data
  i2418.m_NormalTrigger = i2419[0]
  i2418.m_HighlightedTrigger = i2419[1]
  i2418.m_PressedTrigger = i2419[2]
  i2418.m_SelectedTrigger = i2419[3]
  i2418.m_DisabledTrigger = i2419[4]
  return i2418
}

Deserializers["HideButton"] = function (request, data, root) {
  var i2420 = root || request.c( 'HideButton' )
  var i2421 = data
  return i2420
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2422 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2423 = data
  request.r(i2423[0], i2423[1], 0, i2422, 'm_ObjectArgument')
  i2422.m_ObjectArgumentAssemblyTypeName = i2423[2]
  i2422.m_IntArgument = i2423[3]
  i2422.m_FloatArgument = i2423[4]
  i2422.m_StringArgument = i2423[5]
  i2422.m_BoolArgument = !!i2423[6]
  return i2422
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2424 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2425 = data
  i2424.m_hasFontAssetChanged = !!i2425[0]
  request.r(i2425[1], i2425[2], 0, i2424, 'm_baseMaterial')
  i2424.m_maskOffset = new pc.Vec4( i2425[3], i2425[4], i2425[5], i2425[6] )
  i2424.m_text = i2425[7]
  i2424.m_isRightToLeft = !!i2425[8]
  request.r(i2425[9], i2425[10], 0, i2424, 'm_fontAsset')
  request.r(i2425[11], i2425[12], 0, i2424, 'm_sharedMaterial')
  var i2427 = i2425[13]
  var i2426 = []
  for(var i = 0; i < i2427.length; i += 2) {
  request.r(i2427[i + 0], i2427[i + 1], 2, i2426, '')
  }
  i2424.m_fontSharedMaterials = i2426
  request.r(i2425[14], i2425[15], 0, i2424, 'm_fontMaterial')
  var i2429 = i2425[16]
  var i2428 = []
  for(var i = 0; i < i2429.length; i += 2) {
  request.r(i2429[i + 0], i2429[i + 1], 2, i2428, '')
  }
  i2424.m_fontMaterials = i2428
  i2424.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2425[17], i2425[18], i2425[19], i2425[20])
  i2424.m_fontColor = new pc.Color(i2425[21], i2425[22], i2425[23], i2425[24])
  i2424.m_enableVertexGradient = !!i2425[25]
  i2424.m_colorMode = i2425[26]
  i2424.m_fontColorGradient = request.d('TMPro.VertexGradient', i2425[27], i2424.m_fontColorGradient)
  request.r(i2425[28], i2425[29], 0, i2424, 'm_fontColorGradientPreset')
  request.r(i2425[30], i2425[31], 0, i2424, 'm_spriteAsset')
  i2424.m_tintAllSprites = !!i2425[32]
  request.r(i2425[33], i2425[34], 0, i2424, 'm_StyleSheet')
  i2424.m_TextStyleHashCode = i2425[35]
  i2424.m_overrideHtmlColors = !!i2425[36]
  i2424.m_faceColor = UnityEngine.Color32.ConstructColor(i2425[37], i2425[38], i2425[39], i2425[40])
  i2424.m_fontSize = i2425[41]
  i2424.m_fontSizeBase = i2425[42]
  i2424.m_fontWeight = i2425[43]
  i2424.m_enableAutoSizing = !!i2425[44]
  i2424.m_fontSizeMin = i2425[45]
  i2424.m_fontSizeMax = i2425[46]
  i2424.m_fontStyle = i2425[47]
  i2424.m_HorizontalAlignment = i2425[48]
  i2424.m_VerticalAlignment = i2425[49]
  i2424.m_textAlignment = i2425[50]
  i2424.m_characterSpacing = i2425[51]
  i2424.m_characterHorizontalScale = i2425[52]
  i2424.m_wordSpacing = i2425[53]
  i2424.m_lineSpacing = i2425[54]
  i2424.m_lineSpacingMax = i2425[55]
  i2424.m_paragraphSpacing = i2425[56]
  i2424.m_charWidthMaxAdj = i2425[57]
  i2424.m_TextWrappingMode = i2425[58]
  i2424.m_wordWrappingRatios = i2425[59]
  i2424.m_overflowMode = i2425[60]
  request.r(i2425[61], i2425[62], 0, i2424, 'm_linkedTextComponent')
  request.r(i2425[63], i2425[64], 0, i2424, 'parentLinkedComponent')
  i2424.m_enableKerning = !!i2425[65]
  var i2431 = i2425[66]
  var i2430 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2431.length; i += 1) {
    i2430.add(i2431[i + 0]);
  }
  i2424.m_ActiveFontFeatures = i2430
  i2424.m_enableExtraPadding = !!i2425[67]
  i2424.checkPaddingRequired = !!i2425[68]
  i2424.m_isRichText = !!i2425[69]
  i2424.m_parseCtrlCharacters = !!i2425[70]
  i2424.m_isOrthographic = !!i2425[71]
  i2424.m_isCullingEnabled = !!i2425[72]
  i2424.m_horizontalMapping = i2425[73]
  i2424.m_verticalMapping = i2425[74]
  i2424.m_uvLineOffset = i2425[75]
  i2424.m_geometrySortingOrder = i2425[76]
  i2424.m_IsTextObjectScaleStatic = !!i2425[77]
  i2424.m_VertexBufferAutoSizeReduction = !!i2425[78]
  i2424.m_useMaxVisibleDescender = !!i2425[79]
  i2424.m_pageToDisplay = i2425[80]
  i2424.m_margin = new pc.Vec4( i2425[81], i2425[82], i2425[83], i2425[84] )
  i2424.m_isUsingLegacyAnimationComponent = !!i2425[85]
  i2424.m_isVolumetricText = !!i2425[86]
  request.r(i2425[87], i2425[88], 0, i2424, 'm_Material')
  i2424.m_EmojiFallbackSupport = !!i2425[89]
  i2424.m_Maskable = !!i2425[90]
  i2424.m_Color = new pc.Color(i2425[91], i2425[92], i2425[93], i2425[94])
  i2424.m_RaycastTarget = !!i2425[95]
  i2424.m_RaycastPadding = new pc.Vec4( i2425[96], i2425[97], i2425[98], i2425[99] )
  return i2424
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2432 = root || request.c( 'TMPro.VertexGradient' )
  var i2433 = data
  i2432.topLeft = new pc.Color(i2433[0], i2433[1], i2433[2], i2433[3])
  i2432.topRight = new pc.Color(i2433[4], i2433[5], i2433[6], i2433[7])
  i2432.bottomLeft = new pc.Color(i2433[8], i2433[9], i2433[10], i2433[11])
  i2432.bottomRight = new pc.Color(i2433[12], i2433[13], i2433[14], i2433[15])
  return i2432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2437 = data
  i2436.name = i2437[0]
  i2436.index = i2437[1]
  i2436.startup = !!i2437[2]
  return i2436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2439 = data
  i2438.aspect = i2439[0]
  i2438.orthographic = !!i2439[1]
  i2438.orthographicSize = i2439[2]
  i2438.backgroundColor = new pc.Color(i2439[3], i2439[4], i2439[5], i2439[6])
  i2438.nearClipPlane = i2439[7]
  i2438.farClipPlane = i2439[8]
  i2438.fieldOfView = i2439[9]
  i2438.depth = i2439[10]
  i2438.clearFlags = i2439[11]
  i2438.cullingMask = i2439[12]
  i2438.rect = i2439[13]
  request.r(i2439[14], i2439[15], 0, i2438, 'targetTexture')
  i2438.usePhysicalProperties = !!i2439[16]
  i2438.focalLength = i2439[17]
  i2438.sensorSize = new pc.Vec2( i2439[18], i2439[19] )
  i2438.lensShift = new pc.Vec2( i2439[20], i2439[21] )
  i2438.gateFit = i2439[22]
  i2438.commandBufferCount = i2439[23]
  i2438.cameraType = i2439[24]
  i2438.enabled = !!i2439[25]
  return i2438
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i2440 = root || request.c( 'ScreenDeltaInputSystem' )
  var i2441 = data
  return i2440
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i2442 = root || request.c( 'MonsterProgressBar' )
  var i2443 = data
  i2442.countSceneMonsters = !!i2443[0]
  i2442.startFound = i2443[1]
  i2442.total = i2443[2]
  request.r(i2443[3], i2443[4], 0, i2442, 'fill')
  request.r(i2443[5], i2443[6], 0, i2442, 'countText')
  request.r(i2443[7], i2443[8], 0, i2442, 'icon')
  i2442.fillSpeed = i2443[9]
  return i2442
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2444 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2445 = data
  i2444.m_ShowMaskGraphic = !!i2445[0]
  return i2444
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i2446 = root || request.c( 'StoryTextView' )
  var i2447 = data
  request.r(i2447[0], i2447[1], 0, i2446, 'label')
  i2446.popDuration = i2447[2]
  i2446.pulseAmount = i2447[3]
  i2446.pulseSpeed = i2447[4]
  i2446.fadeDuration = i2447[5]
  return i2446
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2448 = root || request.c( 'UnityEngine.UI.Button' )
  var i2449 = data
  i2448.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2449[0], i2448.m_OnClick)
  i2448.m_Navigation = request.d('UnityEngine.UI.Navigation', i2449[1], i2448.m_Navigation)
  i2448.m_Transition = i2449[2]
  i2448.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2449[3], i2448.m_Colors)
  i2448.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2449[4], i2448.m_SpriteState)
  i2448.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2449[5], i2448.m_AnimationTriggers)
  i2448.m_Interactable = !!i2449[6]
  request.r(i2449[7], i2449[8], 0, i2448, 'm_TargetGraphic')
  return i2448
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i2450 = root || request.c( 'JumpButton' )
  var i2451 = data
  request.r(i2451[0], i2451[1], 0, i2450, 'character')
  return i2450
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i2452 = root || request.c( 'PlayableJoystick' )
  var i2453 = data
  i2452.handleRange = i2453[0]
  i2452.deadZone = i2453[1]
  i2452.floating = !!i2453[2]
  request.r(i2453[3], i2453[4], 0, i2452, 'background')
  request.r(i2453[5], i2453[6], 0, i2452, 'knob')
  return i2452
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i2454 = root || request.c( 'FMCharacter' )
  var i2455 = data
  request.r(i2455[0], i2455[1], 0, i2454, 'planetTransform')
  request.r(i2455[2], i2455[3], 0, i2454, 'animator')
  request.r(i2455[4], i2455[5], 0, i2454, 'joystick')
  i2454._rotationRate = i2455[6]
  i2454._maxWalkSpeed = i2455[7]
  i2454._maxAcceleration = i2455[8]
  i2454._brakingDecelerationWalking = i2455[9]
  i2454._airControl = i2455[10]
  i2454._jumpImpulse = i2455[11]
  i2454._gravity = new pc.Vec3( i2455[12], i2455[13], i2455[14] )
  i2454._gravityScale = i2455[15]
  request.r(i2455[16], i2455[17], 0, i2454, '_camera')
  i2454.jumpSound = request.d('FMAudio', i2455[18], i2454.jumpSound)
  i2454.stepHeight = i2455[19]
  return i2454
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i2456 = root || request.c( 'FM3rdInput' )
  var i2457 = data
  request.r(i2457[0], i2457[1], 0, i2456, 'followTarget')
  i2456.followDistance = i2457[2]
  i2456.followMinDistance = i2457[3]
  i2456.followMaxDistance = i2457[4]
  i2456.maxPitch = i2457[5]
  i2456.minPitch = i2457[6]
  i2456.invertLook = !!i2457[7]
  i2456.lookSensitivity = new pc.Vec2( i2457[8], i2457[9] )
  request.r(i2457[10], i2457[11], 0, i2456, 'planetTransform')
  i2456.cameraDistance = i2457[12]
  i2456.cameraRadius = i2457[13]
  i2456.cameraReturnSpeed = i2457[14]
  request.r(i2457[15], i2457[16], 0, i2456, 'cam')
  request.r(i2457[17], i2457[18], 0, i2456, 'lookArea')
  i2456.extraRoll = i2457[19]
  i2456.autoReturnDelay = i2457[20]
  i2456.autoReturnSpeed = i2457[21]
  i2456.defaultPitch = i2457[22]
  i2456.enableAutoReturn = !!i2457[23]
  i2456.forwardSpeedMultiplier = i2457[24]
  i2456.backwardSpeedMultiplier = i2457[25]
  return i2456
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i2458 = root || request.c( 'FindMonsterPlayerControl' )
  var i2459 = data
  request.r(i2459[0], i2459[1], 0, i2458, 'playerSO')
  request.r(i2459[2], i2459[3], 0, i2458, 'playerBase')
  request.r(i2459[4], i2459[5], 0, i2458, 'morphRoot')
  request.r(i2459[6], i2459[7], 0, i2458, 'poopFx')
  request.r(i2459[8], i2459[9], 0, i2458, 'poopRoot')
  request.r(i2459[10], i2459[11], 0, i2458, 'trailSpeed')
  i2458.popSound = request.d('FMAudio', i2459[12], i2458.popSound)
  i2458.respawnBelowY = i2459[13]
  return i2458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i2460 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i2461 = data
  i2460.enabled = !!i2461[0]
  i2460.center = new pc.Vec3( i2461[1], i2461[2], i2461[3] )
  i2460.radius = i2461[4]
  i2460.height = i2461[5]
  i2460.minMoveDistance = i2461[6]
  i2460.skinWidth = i2461[7]
  i2460.enableOverlapRecovery = !!i2461[8]
  return i2460
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2463 = data
  request.r(i2463[0], i2463[1], 0, i2462, 'sharedMesh')
  var i2465 = i2463[2]
  var i2464 = []
  for(var i = 0; i < i2465.length; i += 2) {
  request.r(i2465[i + 0], i2465[i + 1], 2, i2464, '')
  }
  i2462.bones = i2464
  i2462.updateWhenOffscreen = !!i2463[3]
  i2462.localBounds = i2463[4]
  request.r(i2463[5], i2463[6], 0, i2462, 'rootBone')
  var i2467 = i2463[7]
  var i2466 = []
  for(var i = 0; i < i2467.length; i += 1) {
    i2466.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2467[i + 0]) );
  }
  i2462.blendShapesWeights = i2466
  i2462.enabled = !!i2463[8]
  request.r(i2463[9], i2463[10], 0, i2462, 'sharedMaterial')
  var i2469 = i2463[11]
  var i2468 = []
  for(var i = 0; i < i2469.length; i += 2) {
  request.r(i2469[i + 0], i2469[i + 1], 2, i2468, '')
  }
  i2462.sharedMaterials = i2468
  i2462.receiveShadows = !!i2463[12]
  i2462.shadowCastingMode = i2463[13]
  i2462.sortingLayerID = i2463[14]
  i2462.sortingOrder = i2463[15]
  i2462.lightmapIndex = i2463[16]
  i2462.lightmapSceneIndex = i2463[17]
  i2462.lightmapScaleOffset = new pc.Vec4( i2463[18], i2463[19], i2463[20], i2463[21] )
  i2462.lightProbeUsage = i2463[22]
  i2462.reflectionProbeUsage = i2463[23]
  return i2462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2473 = data
  i2472.weight = i2473[0]
  return i2472
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i2474 = root || request.c( 'CharacterFootstep' )
  var i2475 = data
  request.r(i2475[0], i2475[1], 0, i2474, 'ecmCharacter')
  i2474.audioSource = request.d('FMAudio', i2475[2], i2474.audioSource)
  i2474.speed = i2475[3]
  return i2474
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2476 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2477 = data
  request.r(i2477[0], i2477[1], 0, i2476, 'm_FirstSelected')
  i2476.m_sendNavigationEvents = !!i2477[2]
  i2476.m_DragThreshold = i2477[3]
  return i2476
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2478 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2479 = data
  i2478.m_HorizontalAxis = i2479[0]
  i2478.m_VerticalAxis = i2479[1]
  i2478.m_SubmitButton = i2479[2]
  i2478.m_CancelButton = i2479[3]
  i2478.m_InputActionsPerSecond = i2479[4]
  i2478.m_RepeatDelay = i2479[5]
  i2478.m_ForceModuleActive = !!i2479[6]
  i2478.m_SendPointerHoverToParent = !!i2479[7]
  return i2478
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i2480 = root || request.c( 'PlayableAudio' )
  var i2481 = data
  request.r(i2481[0], i2481[1], 0, i2480, 'source')
  request.r(i2481[2], i2481[3], 0, i2480, 'buttonClick')
  return i2480
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2482 = root || request.c( 'LunaController' )
  var i2483 = data
  i2482.LimitTimePlay = !!i2483[0]
  i2482.TimePlay = i2483[1]
  i2482.TypeMorph1 = i2483[2]
  i2482.TypeMorph2 = i2483[3]
  i2482.LimitClick = !!i2483[4]
  i2482.MaxClick = i2483[5]
  request.r(i2483[6], i2483[7], 0, i2482, 'BGM')
  request.r(i2483[8], i2483[9], 0, i2482, 'musicSource')
  i2482.musicVolume = i2483[10]
  var i2485 = i2483[11]
  var i2484 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i2485.length; i += 2) {
  request.r(i2485[i + 0], i2485[i + 1], 1, i2484, '')
  }
  i2482.CTA = i2484
  request.r(i2483[12], i2483[13], 0, i2482, 'endCard')
  request.r(i2483[14], i2483[15], 0, i2482, 'clickLimitCard')
  return i2482
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i2488 = root || request.c( 'PointerHand' )
  var i2489 = data
  request.r(i2489[0], i2489[1], 0, i2488, 'pivot')
  request.r(i2489[2], i2489[3], 0, i2488, 'visual')
  request.r(i2489[4], i2489[5], 0, i2488, 'ripple')
  i2488.height = i2489[6]
  i2488.fingerDirection = new pc.Vec2( i2489[7], i2489[8] )
  i2488.cycle = i2489[9]
  i2488.pause = i2489[10]
  i2488.liftDistance = i2489[11]
  i2488.rippleScale = i2489[12]
  i2488.appearDuration = i2489[13]
  return i2488
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i2490 = root || request.c( 'ShineBurst' )
  var i2491 = data
  request.r(i2491[0], i2491[1], 0, i2490, 'sprite')
  i2490.duration = i2491[2]
  i2490.startScale = i2491[3]
  i2490.endScale = i2491[4]
  return i2490
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i2492 = root || request.c( 'ScreenTransition' )
  var i2493 = data
  request.r(i2493[0], i2493[1], 0, i2492, 'overlay')
  request.r(i2493[2], i2493[3], 0, i2492, 'glow')
  request.r(i2493[4], i2493[5], 0, i2492, 'swirl')
  request.r(i2493[6], i2493[7], 0, i2492, 'swirlInner')
  request.r(i2493[8], i2493[9], 0, i2492, 'flash')
  var i2495 = i2493[10]
  var i2494 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2495.length; i += 2) {
  request.r(i2495[i + 0], i2495[i + 1], 1, i2494, '')
  }
  i2492.sparkles = i2494
  request.r(i2493[11], i2493[12], 0, i2492, 'vortex')
  var i2497 = i2493[13]
  var i2496 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2497.length; i += 2) {
  request.r(i2497[i + 0], i2497[i + 1], 1, i2496, '')
  }
  i2492.vortexArms = i2496
  i2492.coverDuration = i2493[14]
  i2492.holdDuration = i2493[15]
  i2492.revealDuration = i2493[16]
  i2492.swirlSpeed = i2493[17]
  i2492.swirlMaxScale = i2493[18]
  i2492.sparkleRadius = i2493[19]
  i2492.sparkleInnerRadius = i2493[20]
  i2492.overlayPulseColor = new pc.Color(i2493[21], i2493[22], i2493[23], i2493[24])
  i2492.vortexSpeed = i2493[25]
  i2492.sparkleSpin = i2493[26]
  request.r(i2493[27], i2493[28], 0, i2492, 'warpCamera')
  i2492.warpFov = i2493[29]
  request.r(i2493[30], i2493[31], 0, i2492, 'cameraRig')
  i2492.rollDegrees = i2493[32]
  return i2492
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i2500 = root || request.c( 'MorphHuntStory' )
  var i2501 = data
  request.r(i2501[0], i2501[1], 0, i2500, 'player')
  request.r(i2501[2], i2501[3], 0, i2500, 'look')
  var i2503 = i2501[4]
  var i2502 = []
  for(var i = 0; i < i2503.length; i += 2) {
  request.r(i2503[i + 0], i2503[i + 1], 2, i2502, '')
  }
  i2500.morphs = i2502
  request.r(i2501[5], i2501[6], 0, i2500, 'luna')
  var i2505 = i2501[7]
  var i2504 = []
  for(var i = 0; i < i2505.length; i += 2) {
  request.r(i2505[i + 0], i2505[i + 1], 2, i2504, '')
  }
  i2500.morphOptions = i2504
  var i2507 = i2501[8]
  var i2506 = []
  for(var i = 0; i < i2507.length; i += 2) {
  request.r(i2507[i + 0], i2507[i + 1], 2, i2506, '')
  }
  i2500.morphViews = i2506
  var i2509 = i2501[9]
  var i2508 = []
  for(var i = 0; i < i2509.length; i += 2) {
  request.r(i2509[i + 0], i2509[i + 1], 2, i2508, '')
  }
  i2500.finalIcons = i2508
  request.r(i2501[10], i2501[11], 0, i2500, 'startLookAt')
  i2500.startPitch = i2501[12]
  request.r(i2501[13], i2501[14], 0, i2500, 'hand')
  i2500.handOffset = new pc.Vec3( i2501[15], i2501[16], i2501[17] )
  request.r(i2501[18], i2501[19], 0, i2500, 'storyText')
  request.r(i2501[20], i2501[21], 0, i2500, 'unlockText')
  request.r(i2501[22], i2501[23], 0, i2500, 'shine')
  request.r(i2501[24], i2501[25], 0, i2500, 'finalPanel')
  request.r(i2501[26], i2501[27], 0, i2500, 'snow')
  var i2511 = i2501[28]
  var i2510 = []
  for(var i = 0; i < i2511.length; i += 2) {
  request.r(i2511[i + 0], i2511[i + 1], 2, i2510, '')
  }
  i2500.confetti = i2510
  i2500.introText = i2501[29]
  i2500.unlockedFormat = i2501[30]
  i2500.oneMoreText = i2501[31]
  i2500.introDelay = i2501[32]
  i2500.handHideDistance = i2501[33]
  i2500.cameraTurnDuration = i2501[34]
  i2500.finalDuration = i2501[35]
  return i2500
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i2520 = root || request.c( 'PlayableFrame' )
  var i2521 = data
  request.r(i2521[0], i2521[1], 0, i2520, 'popRoot')
  i2520.popDuration = i2521[2]
  return i2520
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i2522 = root || request.c( 'ControlsTutorial' )
  var i2523 = data
  request.r(i2523[0], i2523[1], 0, i2522, 'player')
  request.r(i2523[2], i2523[3], 0, i2522, 'look')
  request.r(i2523[4], i2523[5], 0, i2522, 'hand')
  request.r(i2523[6], i2523[7], 0, i2522, 'text')
  request.r(i2523[8], i2523[9], 0, i2522, 'viewFrom')
  request.r(i2523[10], i2523[11], 0, i2522, 'viewTo')
  request.r(i2523[12], i2523[13], 0, i2522, 'joystickRing')
  request.r(i2523[14], i2523[15], 0, i2522, 'jumpButton')
  i2522.viewText = i2523[16]
  i2522.moveText = i2523[17]
  i2522.jumpText = i2523[18]
  i2522.lookDegrees = i2523[19]
  i2522.moveDistance = i2523[20]
  i2522.jumps = i2523[21]
  i2522.jumpStep = !!i2523[22]
  i2522.startDelay = i2523[23]
  i2522.stepGap = i2523[24]
  i2522.swipeDuration = i2523[25]
  i2522.joystickSwipe = i2523[26]
  return i2522
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i2524 = root || request.c( 'HiddenMonster' )
  var i2525 = data
  request.r(i2525[0], i2525[1], 0, i2524, 'checkMark')
  request.r(i2525[2], i2525[3], 0, i2524, 'claimFx')
  return i2524
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i2526 = root || request.c( 'BarrelFailWatcher' )
  var i2527 = data
  request.r(i2527[0], i2527[1], 0, i2526, 'player')
  request.r(i2527[2], i2527[3], 0, i2526, 'target')
  i2526.zoneCenter = new pc.Vec3( i2527[4], i2527[5], i2527[6] )
  i2526.zoneSize = new pc.Vec3( i2527[7], i2527[8], i2527[9] )
  i2526.floorY = i2527[10]
  i2526.floorTolerance = i2527[11]
  i2526.minRise = i2527[12]
  i2526.voidY = i2527[13]
  request.r(i2527[14], i2527[15], 0, i2526, 'failText')
  i2526.message = i2527[16]
  i2526.showDuration = i2527[17]
  i2526.failSound = request.d('FMAudio', i2527[18], i2526.failSound)
  return i2526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2529 = data
  i2528.ambientIntensity = i2529[0]
  i2528.reflectionIntensity = i2529[1]
  i2528.ambientMode = i2529[2]
  i2528.ambientLight = new pc.Color(i2529[3], i2529[4], i2529[5], i2529[6])
  i2528.ambientSkyColor = new pc.Color(i2529[7], i2529[8], i2529[9], i2529[10])
  i2528.ambientGroundColor = new pc.Color(i2529[11], i2529[12], i2529[13], i2529[14])
  i2528.ambientEquatorColor = new pc.Color(i2529[15], i2529[16], i2529[17], i2529[18])
  i2528.fogColor = new pc.Color(i2529[19], i2529[20], i2529[21], i2529[22])
  i2528.fogEndDistance = i2529[23]
  i2528.fogStartDistance = i2529[24]
  i2528.fogDensity = i2529[25]
  i2528.fog = !!i2529[26]
  request.r(i2529[27], i2529[28], 0, i2528, 'skybox')
  i2528.fogMode = i2529[29]
  var i2531 = i2529[30]
  var i2530 = []
  for(var i = 0; i < i2531.length; i += 1) {
    i2530.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2531[i + 0]) );
  }
  i2528.lightmaps = i2530
  i2528.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2529[31], i2528.lightProbes)
  i2528.lightmapsMode = i2529[32]
  i2528.mixedBakeMode = i2529[33]
  i2528.environmentLightingMode = i2529[34]
  i2528.ambientProbe = new pc.SphericalHarmonicsL2(i2529[35])
  request.r(i2529[36], i2529[37], 0, i2528, 'customReflection')
  request.r(i2529[38], i2529[39], 0, i2528, 'defaultReflection')
  i2528.defaultReflectionMode = i2529[40]
  i2528.defaultReflectionResolution = i2529[41]
  i2528.sunLightObjectId = i2529[42]
  i2528.pixelLightCount = i2529[43]
  i2528.defaultReflectionHDR = !!i2529[44]
  i2528.hasLightDataAsset = !!i2529[45]
  i2528.hasManualGenerate = !!i2529[46]
  return i2528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2534 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2535 = data
  request.r(i2535[0], i2535[1], 0, i2534, 'lightmapColor')
  request.r(i2535[2], i2535[3], 0, i2534, 'lightmapDirection')
  request.r(i2535[4], i2535[5], 0, i2534, 'shadowMask')
  return i2534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2536 = root || new UnityEngine.LightProbes()
  var i2537 = data
  return i2536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2543 = data
  var i2545 = i2543[0]
  var i2544 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2545.length; i += 1) {
    i2544.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2545[i + 0]));
  }
  i2542.ShaderCompilationErrors = i2544
  i2542.name = i2543[1]
  i2542.guid = i2543[2]
  var i2547 = i2543[3]
  var i2546 = []
  for(var i = 0; i < i2547.length; i += 1) {
    i2546.push( i2547[i + 0] );
  }
  i2542.shaderDefinedKeywords = i2546
  var i2549 = i2543[4]
  var i2548 = []
  for(var i = 0; i < i2549.length; i += 1) {
    i2548.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2549[i + 0]) );
  }
  i2542.passes = i2548
  var i2551 = i2543[5]
  var i2550 = []
  for(var i = 0; i < i2551.length; i += 1) {
    i2550.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2551[i + 0]) );
  }
  i2542.usePasses = i2550
  var i2553 = i2543[6]
  var i2552 = []
  for(var i = 0; i < i2553.length; i += 1) {
    i2552.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2553[i + 0]) );
  }
  i2542.defaultParameterValues = i2552
  request.r(i2543[7], i2543[8], 0, i2542, 'unityFallbackShader')
  i2542.readDepth = !!i2543[9]
  i2542.hasDepthOnlyPass = !!i2543[10]
  i2542.isCreatedByShaderGraph = !!i2543[11]
  i2542.disableBatching = !!i2543[12]
  i2542.compiled = !!i2543[13]
  return i2542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2556 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2557 = data
  i2556.shaderName = i2557[0]
  i2556.errorMessage = i2557[1]
  return i2556
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2562 = root || new pc.UnityShaderPass()
  var i2563 = data
  i2562.id = i2563[0]
  i2562.subShaderIndex = i2563[1]
  i2562.name = i2563[2]
  i2562.passType = i2563[3]
  i2562.grabPassTextureName = i2563[4]
  i2562.usePass = !!i2563[5]
  i2562.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[6], i2562.zTest)
  i2562.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[7], i2562.zWrite)
  i2562.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[8], i2562.culling)
  i2562.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2563[9], i2562.blending)
  i2562.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2563[10], i2562.alphaBlending)
  i2562.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[11], i2562.colorWriteMask)
  i2562.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[12], i2562.offsetUnits)
  i2562.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[13], i2562.offsetFactor)
  i2562.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[14], i2562.stencilRef)
  i2562.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[15], i2562.stencilReadMask)
  i2562.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2563[16], i2562.stencilWriteMask)
  i2562.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2563[17], i2562.stencilOp)
  i2562.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2563[18], i2562.stencilOpFront)
  i2562.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2563[19], i2562.stencilOpBack)
  var i2565 = i2563[20]
  var i2564 = []
  for(var i = 0; i < i2565.length; i += 1) {
    i2564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2565[i + 0]) );
  }
  i2562.tags = i2564
  var i2567 = i2563[21]
  var i2566 = []
  for(var i = 0; i < i2567.length; i += 1) {
    i2566.push( i2567[i + 0] );
  }
  i2562.passDefinedKeywords = i2566
  var i2569 = i2563[22]
  var i2568 = []
  for(var i = 0; i < i2569.length; i += 1) {
    i2568.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2569[i + 0]) );
  }
  i2562.passDefinedKeywordGroups = i2568
  var i2571 = i2563[23]
  var i2570 = []
  for(var i = 0; i < i2571.length; i += 1) {
    i2570.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2571[i + 0]) );
  }
  i2562.variants = i2570
  var i2573 = i2563[24]
  var i2572 = []
  for(var i = 0; i < i2573.length; i += 1) {
    i2572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2573[i + 0]) );
  }
  i2562.excludedVariants = i2572
  i2562.hasDepthReader = !!i2563[25]
  return i2562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2575 = data
  i2574.val = i2575[0]
  i2574.name = i2575[1]
  return i2574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2577 = data
  i2576.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2577[0], i2576.src)
  i2576.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2577[1], i2576.dst)
  i2576.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2577[2], i2576.op)
  return i2576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2579 = data
  i2578.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[0], i2578.pass)
  i2578.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[1], i2578.fail)
  i2578.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[2], i2578.zFail)
  i2578.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2579[3], i2578.comp)
  return i2578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2583 = data
  i2582.name = i2583[0]
  i2582.value = i2583[1]
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2587 = data
  var i2589 = i2587[0]
  var i2588 = []
  for(var i = 0; i < i2589.length; i += 1) {
    i2588.push( i2589[i + 0] );
  }
  i2586.keywords = i2588
  i2586.hasDiscard = !!i2587[1]
  return i2586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2593 = data
  i2592.passId = i2593[0]
  i2592.subShaderIndex = i2593[1]
  var i2595 = i2593[2]
  var i2594 = []
  for(var i = 0; i < i2595.length; i += 1) {
    i2594.push( i2595[i + 0] );
  }
  i2592.keywords = i2594
  i2592.vertexProgram = i2593[3]
  i2592.fragmentProgram = i2593[4]
  i2592.exportedForWebGl2 = !!i2593[5]
  i2592.readDepth = !!i2593[6]
  return i2592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2599 = data
  request.r(i2599[0], i2599[1], 0, i2598, 'shader')
  i2598.pass = i2599[2]
  return i2598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2603 = data
  i2602.name = i2603[0]
  i2602.type = i2603[1]
  i2602.value = new pc.Vec4( i2603[2], i2603[3], i2603[4], i2603[5] )
  i2602.textureValue = i2603[6]
  i2602.shaderPropertyFlag = i2603[7]
  return i2602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2605 = data
  i2604.name = i2605[0]
  request.r(i2605[1], i2605[2], 0, i2604, 'texture')
  i2604.aabb = i2605[3]
  i2604.vertices = i2605[4]
  i2604.triangles = i2605[5]
  i2604.textureRect = UnityEngine.Rect.MinMaxRect(i2605[6], i2605[7], i2605[8], i2605[9])
  i2604.packedRect = UnityEngine.Rect.MinMaxRect(i2605[10], i2605[11], i2605[12], i2605[13])
  i2604.border = new pc.Vec4( i2605[14], i2605[15], i2605[16], i2605[17] )
  i2604.transparency = i2605[18]
  i2604.bounds = i2605[19]
  i2604.pixelsPerUnit = i2605[20]
  i2604.textureWidth = i2605[21]
  i2604.textureHeight = i2605[22]
  i2604.nativeSize = new pc.Vec2( i2605[23], i2605[24] )
  i2604.pivot = new pc.Vec2( i2605[25], i2605[26] )
  i2604.textureRectOffset = new pc.Vec2( i2605[27], i2605[28] )
  return i2604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2607 = data
  i2606.name = i2607[0]
  return i2606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2609 = data
  i2608.name = i2609[0]
  i2608.wrapMode = i2609[1]
  i2608.isLooping = !!i2609[2]
  i2608.length = i2609[3]
  var i2611 = i2609[4]
  var i2610 = []
  for(var i = 0; i < i2611.length; i += 1) {
    i2610.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2611[i + 0]) );
  }
  i2608.curves = i2610
  var i2613 = i2609[5]
  var i2612 = []
  for(var i = 0; i < i2613.length; i += 1) {
    i2612.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2613[i + 0]) );
  }
  i2608.events = i2612
  i2608.halfPrecision = !!i2609[6]
  i2608._frameRate = i2609[7]
  i2608.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2609[8], i2608.localBounds)
  i2608.hasMuscleCurves = !!i2609[9]
  var i2615 = i2609[10]
  var i2614 = []
  for(var i = 0; i < i2615.length; i += 1) {
    i2614.push( i2615[i + 0] );
  }
  i2608.clipMuscleConstant = i2614
  i2608.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2609[11], i2608.clipBindingConstant)
  return i2608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2619 = data
  i2618.path = i2619[0]
  i2618.hash = i2619[1]
  i2618.componentType = i2619[2]
  i2618.property = i2619[3]
  i2618.keys = i2619[4]
  var i2621 = i2619[5]
  var i2620 = []
  for(var i = 0; i < i2621.length; i += 1) {
    i2620.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2621[i + 0]) );
  }
  i2618.objectReferenceKeys = i2620
  return i2618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2625 = data
  i2624.time = i2625[0]
  request.r(i2625[1], i2625[2], 0, i2624, 'value')
  return i2624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2629 = data
  i2628.functionName = i2629[0]
  i2628.floatParameter = i2629[1]
  i2628.intParameter = i2629[2]
  i2628.stringParameter = i2629[3]
  request.r(i2629[4], i2629[5], 0, i2628, 'objectReferenceParameter')
  i2628.time = i2629[6]
  return i2628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2631 = data
  i2630.center = new pc.Vec3( i2631[0], i2631[1], i2631[2] )
  i2630.extends = new pc.Vec3( i2631[3], i2631[4], i2631[5] )
  return i2630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2635 = data
  var i2637 = i2635[0]
  var i2636 = []
  for(var i = 0; i < i2637.length; i += 1) {
    i2636.push( i2637[i + 0] );
  }
  i2634.genericBindings = i2636
  var i2639 = i2635[1]
  var i2638 = []
  for(var i = 0; i < i2639.length; i += 1) {
    i2638.push( i2639[i + 0] );
  }
  i2634.pptrCurveMapping = i2638
  return i2634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2641 = data
  i2640.name = i2641[0]
  var i2643 = i2641[1]
  var i2642 = []
  for(var i = 0; i < i2643.length; i += 1) {
    i2642.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2643[i + 0]) );
  }
  i2640.layers = i2642
  var i2645 = i2641[2]
  var i2644 = []
  for(var i = 0; i < i2645.length; i += 1) {
    i2644.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2645[i + 0]) );
  }
  i2640.parameters = i2644
  i2640.animationClips = i2641[3]
  i2640.avatarUnsupported = i2641[4]
  return i2640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2649 = data
  i2648.name = i2649[0]
  i2648.defaultWeight = i2649[1]
  i2648.blendingMode = i2649[2]
  i2648.avatarMask = i2649[3]
  i2648.syncedLayerIndex = i2649[4]
  i2648.syncedLayerAffectsTiming = !!i2649[5]
  i2648.syncedLayers = i2649[6]
  i2648.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2649[7], i2648.stateMachine)
  return i2648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2650 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2651 = data
  i2650.id = i2651[0]
  i2650.name = i2651[1]
  i2650.path = i2651[2]
  var i2653 = i2651[3]
  var i2652 = []
  for(var i = 0; i < i2653.length; i += 1) {
    i2652.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2653[i + 0]) );
  }
  i2650.states = i2652
  var i2655 = i2651[4]
  var i2654 = []
  for(var i = 0; i < i2655.length; i += 1) {
    i2654.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2655[i + 0]) );
  }
  i2650.machines = i2654
  var i2657 = i2651[5]
  var i2656 = []
  for(var i = 0; i < i2657.length; i += 1) {
    i2656.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2657[i + 0]) );
  }
  i2650.entryStateTransitions = i2656
  var i2659 = i2651[6]
  var i2658 = []
  for(var i = 0; i < i2659.length; i += 1) {
    i2658.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2659[i + 0]) );
  }
  i2650.exitStateTransitions = i2658
  var i2661 = i2651[7]
  var i2660 = []
  for(var i = 0; i < i2661.length; i += 1) {
    i2660.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2661[i + 0]) );
  }
  i2650.anyStateTransitions = i2660
  i2650.defaultStateId = i2651[8]
  return i2650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2665 = data
  i2664.id = i2665[0]
  i2664.name = i2665[1]
  i2664.cycleOffset = i2665[2]
  i2664.cycleOffsetParameter = i2665[3]
  i2664.cycleOffsetParameterActive = !!i2665[4]
  i2664.mirror = !!i2665[5]
  i2664.mirrorParameter = i2665[6]
  i2664.mirrorParameterActive = !!i2665[7]
  i2664.motionId = i2665[8]
  i2664.nameHash = i2665[9]
  i2664.fullPathHash = i2665[10]
  i2664.speed = i2665[11]
  i2664.speedParameter = i2665[12]
  i2664.speedParameterActive = !!i2665[13]
  i2664.tag = i2665[14]
  i2664.tagHash = i2665[15]
  i2664.writeDefaultValues = !!i2665[16]
  var i2667 = i2665[17]
  var i2666 = []
  for(var i = 0; i < i2667.length; i += 2) {
  request.r(i2667[i + 0], i2667[i + 1], 2, i2666, '')
  }
  i2664.behaviours = i2666
  var i2669 = i2665[18]
  var i2668 = []
  for(var i = 0; i < i2669.length; i += 1) {
    i2668.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2669[i + 0]) );
  }
  i2664.transitions = i2668
  return i2664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2675 = data
  i2674.fullPath = i2675[0]
  i2674.canTransitionToSelf = !!i2675[1]
  i2674.duration = i2675[2]
  i2674.exitTime = i2675[3]
  i2674.hasExitTime = !!i2675[4]
  i2674.hasFixedDuration = !!i2675[5]
  i2674.interruptionSource = i2675[6]
  i2674.offset = i2675[7]
  i2674.orderedInterruption = !!i2675[8]
  i2674.destinationStateId = i2675[9]
  i2674.isExit = !!i2675[10]
  i2674.mute = !!i2675[11]
  i2674.solo = !!i2675[12]
  var i2677 = i2675[13]
  var i2676 = []
  for(var i = 0; i < i2677.length; i += 1) {
    i2676.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2677[i + 0]) );
  }
  i2674.conditions = i2676
  return i2674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2681 = data
  i2680.mode = i2681[0]
  i2680.parameter = i2681[1]
  i2680.threshold = i2681[2]
  return i2680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2687 = data
  i2686.destinationStateId = i2687[0]
  i2686.isExit = !!i2687[1]
  i2686.mute = !!i2687[2]
  i2686.solo = !!i2687[3]
  var i2689 = i2687[4]
  var i2688 = []
  for(var i = 0; i < i2689.length; i += 1) {
    i2688.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2689[i + 0]) );
  }
  i2686.conditions = i2688
  return i2686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2693 = data
  i2692.defaultBool = !!i2693[0]
  i2692.defaultFloat = i2693[1]
  i2692.defaultInt = i2693[2]
  i2692.name = i2693[3]
  i2692.nameHash = i2693[4]
  i2692.type = i2693[5]
  return i2692
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2695 = data
  i2694.name = i2695[0]
  i2694.bytes64 = i2695[1]
  i2694.data = i2695[2]
  return i2694
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2696 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2697 = data
  i2696.normalStyle = i2697[0]
  i2696.normalSpacingOffset = i2697[1]
  i2696.boldStyle = i2697[2]
  i2696.boldSpacing = i2697[3]
  i2696.italicStyle = i2697[4]
  i2696.tabSize = i2697[5]
  request.r(i2697[6], i2697[7], 0, i2696, 'atlas')
  i2696.m_SourceFontFileGUID = i2697[8]
  i2696.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2697[9], i2696.m_CreationSettings)
  request.r(i2697[10], i2697[11], 0, i2696, 'm_SourceFontFile')
  i2696.m_SourceFontFilePath = i2697[12]
  i2696.m_AtlasPopulationMode = i2697[13]
  i2696.InternalDynamicOS = !!i2697[14]
  var i2699 = i2697[15]
  var i2698 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2699.length; i += 1) {
    i2698.add(request.d('UnityEngine.TextCore.Glyph', i2699[i + 0]));
  }
  i2696.m_GlyphTable = i2698
  var i2701 = i2697[16]
  var i2700 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2701.length; i += 1) {
    i2700.add(request.d('TMPro.TMP_Character', i2701[i + 0]));
  }
  i2696.m_CharacterTable = i2700
  var i2703 = i2697[17]
  var i2702 = []
  for(var i = 0; i < i2703.length; i += 2) {
  request.r(i2703[i + 0], i2703[i + 1], 2, i2702, '')
  }
  i2696.m_AtlasTextures = i2702
  i2696.m_AtlasTextureIndex = i2697[18]
  i2696.m_IsMultiAtlasTexturesEnabled = !!i2697[19]
  i2696.m_GetFontFeatures = !!i2697[20]
  i2696.m_ClearDynamicDataOnBuild = !!i2697[21]
  i2696.m_AtlasWidth = i2697[22]
  i2696.m_AtlasHeight = i2697[23]
  i2696.m_AtlasPadding = i2697[24]
  i2696.m_AtlasRenderMode = i2697[25]
  var i2705 = i2697[26]
  var i2704 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2705.length; i += 1) {
    i2704.add(request.d('UnityEngine.TextCore.GlyphRect', i2705[i + 0]));
  }
  i2696.m_UsedGlyphRects = i2704
  var i2707 = i2697[27]
  var i2706 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2707.length; i += 1) {
    i2706.add(request.d('UnityEngine.TextCore.GlyphRect', i2707[i + 0]));
  }
  i2696.m_FreeGlyphRects = i2706
  i2696.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2697[28], i2696.m_FontFeatureTable)
  i2696.m_ShouldReimportFontFeatures = !!i2697[29]
  var i2709 = i2697[30]
  var i2708 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2709.length; i += 2) {
  request.r(i2709[i + 0], i2709[i + 1], 1, i2708, '')
  }
  i2696.m_FallbackFontAssetTable = i2708
  var i2711 = i2697[31]
  var i2710 = []
  for(var i = 0; i < i2711.length; i += 1) {
    i2710.push( request.d('TMPro.TMP_FontWeightPair', i2711[i + 0]) );
  }
  i2696.m_FontWeightTable = i2710
  var i2713 = i2697[32]
  var i2712 = []
  for(var i = 0; i < i2713.length; i += 1) {
    i2712.push( request.d('TMPro.TMP_FontWeightPair', i2713[i + 0]) );
  }
  i2696.fontWeights = i2712
  i2696.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2697[33], i2696.m_fontInfo)
  var i2715 = i2697[34]
  var i2714 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2715.length; i += 1) {
    i2714.add(request.d('TMPro.TMP_Glyph', i2715[i + 0]));
  }
  i2696.m_glyphInfoList = i2714
  i2696.m_KerningTable = request.d('TMPro.KerningTable', i2697[35], i2696.m_KerningTable)
  var i2717 = i2697[36]
  var i2716 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2717.length; i += 2) {
  request.r(i2717[i + 0], i2717[i + 1], 1, i2716, '')
  }
  i2696.fallbackFontAssets = i2716
  i2696.m_Version = i2697[37]
  i2696.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2697[38], i2696.m_FaceInfo)
  request.r(i2697[39], i2697[40], 0, i2696, 'm_Material')
  return i2696
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2718 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2719 = data
  i2718.sourceFontFileName = i2719[0]
  i2718.sourceFontFileGUID = i2719[1]
  i2718.faceIndex = i2719[2]
  i2718.pointSizeSamplingMode = i2719[3]
  i2718.pointSize = i2719[4]
  i2718.padding = i2719[5]
  i2718.paddingMode = i2719[6]
  i2718.packingMode = i2719[7]
  i2718.atlasWidth = i2719[8]
  i2718.atlasHeight = i2719[9]
  i2718.characterSetSelectionMode = i2719[10]
  i2718.characterSequence = i2719[11]
  i2718.referencedFontAssetGUID = i2719[12]
  i2718.referencedTextAssetGUID = i2719[13]
  i2718.fontStyle = i2719[14]
  i2718.fontStyleModifier = i2719[15]
  i2718.renderMode = i2719[16]
  i2718.includeFontFeatures = !!i2719[17]
  return i2718
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2722 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2723 = data
  i2722.m_Index = i2723[0]
  i2722.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2723[1], i2722.m_Metrics)
  i2722.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2723[2], i2722.m_GlyphRect)
  i2722.m_Scale = i2723[3]
  i2722.m_AtlasIndex = i2723[4]
  i2722.m_ClassDefinitionType = i2723[5]
  return i2722
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2724 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2725 = data
  i2724.m_Width = i2725[0]
  i2724.m_Height = i2725[1]
  i2724.m_HorizontalBearingX = i2725[2]
  i2724.m_HorizontalBearingY = i2725[3]
  i2724.m_HorizontalAdvance = i2725[4]
  return i2724
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2726 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2727 = data
  i2726.m_X = i2727[0]
  i2726.m_Y = i2727[1]
  i2726.m_Width = i2727[2]
  i2726.m_Height = i2727[3]
  return i2726
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2730 = root || request.c( 'TMPro.TMP_Character' )
  var i2731 = data
  i2730.m_ElementType = i2731[0]
  i2730.m_Unicode = i2731[1]
  i2730.m_GlyphIndex = i2731[2]
  i2730.m_Scale = i2731[3]
  return i2730
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2736 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2737 = data
  var i2739 = i2737[0]
  var i2738 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2739.length; i += 1) {
    i2738.add(request.d('TMPro.MultipleSubstitutionRecord', i2739[i + 0]));
  }
  i2736.m_MultipleSubstitutionRecords = i2738
  var i2741 = i2737[1]
  var i2740 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2741.length; i += 1) {
    i2740.add(request.d('TMPro.LigatureSubstitutionRecord', i2741[i + 0]));
  }
  i2736.m_LigatureSubstitutionRecords = i2740
  var i2743 = i2737[2]
  var i2742 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2743.length; i += 1) {
    i2742.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2743[i + 0]));
  }
  i2736.m_GlyphPairAdjustmentRecords = i2742
  var i2745 = i2737[3]
  var i2744 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2745.length; i += 1) {
    i2744.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2745[i + 0]));
  }
  i2736.m_MarkToBaseAdjustmentRecords = i2744
  var i2747 = i2737[4]
  var i2746 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2747.length; i += 1) {
    i2746.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2747[i + 0]));
  }
  i2736.m_MarkToMarkAdjustmentRecords = i2746
  return i2736
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2750 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2751 = data
  i2750.m_TargetGlyphID = i2751[0]
  i2750.m_SubstituteGlyphIDs = i2751[1]
  return i2750
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2754 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2755 = data
  i2754.m_ComponentGlyphIDs = i2755[0]
  i2754.m_LigatureGlyphID = i2755[1]
  return i2754
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2758 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2759 = data
  i2758.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2759[0], i2758.m_FirstAdjustmentRecord)
  i2758.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2759[1], i2758.m_SecondAdjustmentRecord)
  i2758.m_FeatureLookupFlags = i2759[2]
  return i2758
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2760 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2761 = data
  i2760.m_GlyphIndex = i2761[0]
  i2760.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2761[1], i2760.m_GlyphValueRecord)
  return i2760
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2762 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2763 = data
  i2762.m_XPlacement = i2763[0]
  i2762.m_YPlacement = i2763[1]
  i2762.m_XAdvance = i2763[2]
  i2762.m_YAdvance = i2763[3]
  return i2762
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2766 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2767 = data
  i2766.m_BaseGlyphID = i2767[0]
  i2766.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2767[1], i2766.m_BaseGlyphAnchorPoint)
  i2766.m_MarkGlyphID = i2767[2]
  i2766.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2767[3], i2766.m_MarkPositionAdjustment)
  return i2766
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2768 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2769 = data
  i2768.m_XCoordinate = i2769[0]
  i2768.m_YCoordinate = i2769[1]
  return i2768
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2770 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2771 = data
  i2770.m_XPositionAdjustment = i2771[0]
  i2770.m_YPositionAdjustment = i2771[1]
  return i2770
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2774 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2775 = data
  i2774.m_BaseMarkGlyphID = i2775[0]
  i2774.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2775[1], i2774.m_BaseMarkGlyphAnchorPoint)
  i2774.m_CombiningMarkGlyphID = i2775[2]
  i2774.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2775[3], i2774.m_CombiningMarkPositionAdjustment)
  return i2774
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2780 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2781 = data
  request.r(i2781[0], i2781[1], 0, i2780, 'regularTypeface')
  request.r(i2781[2], i2781[3], 0, i2780, 'italicTypeface')
  return i2780
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2782 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2783 = data
  i2782.Name = i2783[0]
  i2782.PointSize = i2783[1]
  i2782.Scale = i2783[2]
  i2782.CharacterCount = i2783[3]
  i2782.LineHeight = i2783[4]
  i2782.Baseline = i2783[5]
  i2782.Ascender = i2783[6]
  i2782.CapHeight = i2783[7]
  i2782.Descender = i2783[8]
  i2782.CenterLine = i2783[9]
  i2782.SuperscriptOffset = i2783[10]
  i2782.SubscriptOffset = i2783[11]
  i2782.SubSize = i2783[12]
  i2782.Underline = i2783[13]
  i2782.UnderlineThickness = i2783[14]
  i2782.strikethrough = i2783[15]
  i2782.strikethroughThickness = i2783[16]
  i2782.TabWidth = i2783[17]
  i2782.Padding = i2783[18]
  i2782.AtlasWidth = i2783[19]
  i2782.AtlasHeight = i2783[20]
  return i2782
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2786 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2787 = data
  i2786.id = i2787[0]
  i2786.x = i2787[1]
  i2786.y = i2787[2]
  i2786.width = i2787[3]
  i2786.height = i2787[4]
  i2786.xOffset = i2787[5]
  i2786.yOffset = i2787[6]
  i2786.xAdvance = i2787[7]
  i2786.scale = i2787[8]
  return i2786
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2788 = root || request.c( 'TMPro.KerningTable' )
  var i2789 = data
  var i2791 = i2789[0]
  var i2790 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2791.length; i += 1) {
    i2790.add(request.d('TMPro.KerningPair', i2791[i + 0]));
  }
  i2788.kerningPairs = i2790
  return i2788
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2794 = root || request.c( 'TMPro.KerningPair' )
  var i2795 = data
  i2794.xOffset = i2795[0]
  i2794.m_FirstGlyph = i2795[1]
  i2794.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2795[2], i2794.m_FirstGlyphAdjustments)
  i2794.m_SecondGlyph = i2795[3]
  i2794.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2795[4], i2794.m_SecondGlyphAdjustments)
  i2794.m_IgnoreSpacingAdjustments = !!i2795[5]
  return i2794
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2796 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2797 = data
  i2796.m_FaceIndex = i2797[0]
  i2796.m_FamilyName = i2797[1]
  i2796.m_StyleName = i2797[2]
  i2796.m_PointSize = i2797[3]
  i2796.m_Scale = i2797[4]
  i2796.m_UnitsPerEM = i2797[5]
  i2796.m_LineHeight = i2797[6]
  i2796.m_AscentLine = i2797[7]
  i2796.m_CapLine = i2797[8]
  i2796.m_MeanLine = i2797[9]
  i2796.m_Baseline = i2797[10]
  i2796.m_DescentLine = i2797[11]
  i2796.m_SuperscriptOffset = i2797[12]
  i2796.m_SuperscriptSize = i2797[13]
  i2796.m_SubscriptOffset = i2797[14]
  i2796.m_SubscriptSize = i2797[15]
  i2796.m_UnderlineOffset = i2797[16]
  i2796.m_UnderlineThickness = i2797[17]
  i2796.m_StrikethroughOffset = i2797[18]
  i2796.m_StrikethroughThickness = i2797[19]
  i2796.m_TabWidth = i2797[20]
  return i2796
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i2798 = root || request.c( 'PlayerSO' )
  var i2799 = data
  i2798.maxSpeed = i2799[0]
  i2798.jumpImpulse = i2799[1]
  return i2798
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i2800 = root || request.c( 'FindMonsterDatabase' )
  var i2801 = data
  var i2803 = i2801[0]
  var i2802 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i2803.length; i += 2) {
  request.r(i2803[i + 0], i2803[i + 1], 1, i2802, '')
  }
  i2800.database = i2802
  return i2800
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i2806 = root || request.c( 'MonsterSO' )
  var i2807 = data
  i2806.id = i2807[0]
  i2806.displayName = i2807[1]
  request.r(i2807[2], i2807[3], 0, i2806, 'icon')
  request.r(i2807[4], i2807[5], 0, i2806, 'prefab')
  return i2806
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2808 = root || request.c( 'TMPro.TMP_Settings' )
  var i2809 = data
  i2808.assetVersion = i2809[0]
  i2808.m_TextWrappingMode = i2809[1]
  i2808.m_enableKerning = !!i2809[2]
  var i2811 = i2809[3]
  var i2810 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2811.length; i += 1) {
    i2810.add(i2811[i + 0]);
  }
  i2808.m_ActiveFontFeatures = i2810
  i2808.m_enableExtraPadding = !!i2809[4]
  i2808.m_enableTintAllSprites = !!i2809[5]
  i2808.m_enableParseEscapeCharacters = !!i2809[6]
  i2808.m_EnableRaycastTarget = !!i2809[7]
  i2808.m_GetFontFeaturesAtRuntime = !!i2809[8]
  i2808.m_missingGlyphCharacter = i2809[9]
  i2808.m_ClearDynamicDataOnBuild = !!i2809[10]
  i2808.m_warningsDisabled = !!i2809[11]
  request.r(i2809[12], i2809[13], 0, i2808, 'm_defaultFontAsset')
  i2808.m_defaultFontAssetPath = i2809[14]
  i2808.m_defaultFontSize = i2809[15]
  i2808.m_defaultAutoSizeMinRatio = i2809[16]
  i2808.m_defaultAutoSizeMaxRatio = i2809[17]
  i2808.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2809[18], i2809[19] )
  i2808.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2809[20], i2809[21] )
  i2808.m_autoSizeTextContainer = !!i2809[22]
  i2808.m_IsTextObjectScaleStatic = !!i2809[23]
  var i2813 = i2809[24]
  var i2812 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2813.length; i += 2) {
  request.r(i2813[i + 0], i2813[i + 1], 1, i2812, '')
  }
  i2808.m_fallbackFontAssets = i2812
  i2808.m_matchMaterialPreset = !!i2809[25]
  i2808.m_HideSubTextObjects = !!i2809[26]
  request.r(i2809[27], i2809[28], 0, i2808, 'm_defaultSpriteAsset')
  i2808.m_defaultSpriteAssetPath = i2809[29]
  i2808.m_enableEmojiSupport = !!i2809[30]
  i2808.m_MissingCharacterSpriteUnicode = i2809[31]
  var i2815 = i2809[32]
  var i2814 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2815.length; i += 2) {
  request.r(i2815[i + 0], i2815[i + 1], 1, i2814, '')
  }
  i2808.m_EmojiFallbackTextAssets = i2814
  i2808.m_defaultColorGradientPresetsPath = i2809[33]
  request.r(i2809[34], i2809[35], 0, i2808, 'm_defaultStyleSheet')
  i2808.m_StyleSheetsResourcePath = i2809[36]
  request.r(i2809[37], i2809[38], 0, i2808, 'm_leadingCharacters')
  request.r(i2809[39], i2809[40], 0, i2808, 'm_followingCharacters')
  i2808.m_UseModernHangulLineBreakingRules = !!i2809[41]
  return i2808
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2818 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2819 = data
  request.r(i2819[0], i2819[1], 0, i2818, 'spriteSheet')
  var i2821 = i2819[2]
  var i2820 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2821.length; i += 1) {
    i2820.add(request.d('TMPro.TMP_Sprite', i2821[i + 0]));
  }
  i2818.spriteInfoList = i2820
  var i2823 = i2819[3]
  var i2822 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2823.length; i += 2) {
  request.r(i2823[i + 0], i2823[i + 1], 1, i2822, '')
  }
  i2818.fallbackSpriteAssets = i2822
  var i2825 = i2819[4]
  var i2824 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2825.length; i += 1) {
    i2824.add(request.d('TMPro.TMP_SpriteCharacter', i2825[i + 0]));
  }
  i2818.m_SpriteCharacterTable = i2824
  var i2827 = i2819[5]
  var i2826 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2827.length; i += 1) {
    i2826.add(request.d('TMPro.TMP_SpriteGlyph', i2827[i + 0]));
  }
  i2818.m_GlyphTable = i2826
  i2818.m_Version = i2819[6]
  i2818.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2819[7], i2818.m_FaceInfo)
  request.r(i2819[8], i2819[9], 0, i2818, 'm_Material')
  return i2818
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2830 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2831 = data
  i2830.name = i2831[0]
  i2830.hashCode = i2831[1]
  i2830.unicode = i2831[2]
  i2830.pivot = new pc.Vec2( i2831[3], i2831[4] )
  request.r(i2831[5], i2831[6], 0, i2830, 'sprite')
  i2830.id = i2831[7]
  i2830.x = i2831[8]
  i2830.y = i2831[9]
  i2830.width = i2831[10]
  i2830.height = i2831[11]
  i2830.xOffset = i2831[12]
  i2830.yOffset = i2831[13]
  i2830.xAdvance = i2831[14]
  i2830.scale = i2831[15]
  return i2830
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2836 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2837 = data
  i2836.m_Name = i2837[0]
  i2836.m_ElementType = i2837[1]
  i2836.m_Unicode = i2837[2]
  i2836.m_GlyphIndex = i2837[3]
  i2836.m_Scale = i2837[4]
  return i2836
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2840 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2841 = data
  request.r(i2841[0], i2841[1], 0, i2840, 'sprite')
  i2840.m_Index = i2841[2]
  i2840.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2841[3], i2840.m_Metrics)
  i2840.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2841[4], i2840.m_GlyphRect)
  i2840.m_Scale = i2841[5]
  i2840.m_AtlasIndex = i2841[6]
  i2840.m_ClassDefinitionType = i2841[7]
  return i2840
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2842 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2843 = data
  var i2845 = i2843[0]
  var i2844 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2845.length; i += 1) {
    i2844.add(request.d('TMPro.TMP_Style', i2845[i + 0]));
  }
  i2842.m_StyleList = i2844
  return i2842
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2848 = root || request.c( 'TMPro.TMP_Style' )
  var i2849 = data
  i2848.m_Name = i2849[0]
  i2848.m_HashCode = i2849[1]
  i2848.m_OpeningDefinition = i2849[2]
  i2848.m_ClosingDefinition = i2849[3]
  i2848.m_OpeningTagArray = i2849[4]
  i2848.m_ClosingTagArray = i2849[5]
  return i2848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2851 = data
  var i2853 = i2851[0]
  var i2852 = []
  for(var i = 0; i < i2853.length; i += 1) {
    i2852.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2853[i + 0]) );
  }
  i2850.files = i2852
  i2850.componentToPrefabIds = i2851[1]
  return i2850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2857 = data
  i2856.path = i2857[0]
  request.r(i2857[1], i2857[2], 0, i2856, 'unityObject')
  return i2856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2859 = data
  var i2861 = i2859[0]
  var i2860 = []
  for(var i = 0; i < i2861.length; i += 1) {
    i2860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2861[i + 0]) );
  }
  i2858.scriptsExecutionOrder = i2860
  var i2863 = i2859[1]
  var i2862 = []
  for(var i = 0; i < i2863.length; i += 1) {
    i2862.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2863[i + 0]) );
  }
  i2858.sortingLayers = i2862
  var i2865 = i2859[2]
  var i2864 = []
  for(var i = 0; i < i2865.length; i += 1) {
    i2864.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2865[i + 0]) );
  }
  i2858.cullingLayers = i2864
  i2858.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2859[3], i2858.timeSettings)
  i2858.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2859[4], i2858.physicsSettings)
  i2858.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2859[5], i2858.physics2DSettings)
  i2858.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2859[6], i2858.qualitySettings)
  i2858.enableRealtimeShadows = !!i2859[7]
  i2858.enableAutoInstancing = !!i2859[8]
  i2858.enableStaticBatching = !!i2859[9]
  i2858.enableDynamicBatching = !!i2859[10]
  i2858.usePreservativeDynamicBatching = !!i2859[11]
  i2858.lightmapEncodingQuality = i2859[12]
  i2858.desiredColorSpace = i2859[13]
  var i2867 = i2859[14]
  var i2866 = []
  for(var i = 0; i < i2867.length; i += 1) {
    i2866.push( i2867[i + 0] );
  }
  i2858.allTags = i2866
  return i2858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2871 = data
  i2870.name = i2871[0]
  i2870.value = i2871[1]
  return i2870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2875 = data
  i2874.id = i2875[0]
  i2874.name = i2875[1]
  i2874.value = i2875[2]
  return i2874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2879 = data
  i2878.id = i2879[0]
  i2878.name = i2879[1]
  return i2878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2881 = data
  i2880.fixedDeltaTime = i2881[0]
  i2880.maximumDeltaTime = i2881[1]
  i2880.timeScale = i2881[2]
  i2880.maximumParticleTimestep = i2881[3]
  return i2880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2883 = data
  i2882.gravity = new pc.Vec3( i2883[0], i2883[1], i2883[2] )
  i2882.defaultSolverIterations = i2883[3]
  i2882.bounceThreshold = i2883[4]
  i2882.autoSyncTransforms = !!i2883[5]
  i2882.autoSimulation = !!i2883[6]
  var i2885 = i2883[7]
  var i2884 = []
  for(var i = 0; i < i2885.length; i += 1) {
    i2884.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2885[i + 0]) );
  }
  i2882.collisionMatrix = i2884
  return i2882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2889 = data
  i2888.enabled = !!i2889[0]
  i2888.layerId = i2889[1]
  i2888.otherLayerId = i2889[2]
  return i2888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2891 = data
  request.r(i2891[0], i2891[1], 0, i2890, 'material')
  i2890.gravity = new pc.Vec2( i2891[2], i2891[3] )
  i2890.positionIterations = i2891[4]
  i2890.velocityIterations = i2891[5]
  i2890.velocityThreshold = i2891[6]
  i2890.maxLinearCorrection = i2891[7]
  i2890.maxAngularCorrection = i2891[8]
  i2890.maxTranslationSpeed = i2891[9]
  i2890.maxRotationSpeed = i2891[10]
  i2890.baumgarteScale = i2891[11]
  i2890.baumgarteTOIScale = i2891[12]
  i2890.timeToSleep = i2891[13]
  i2890.linearSleepTolerance = i2891[14]
  i2890.angularSleepTolerance = i2891[15]
  i2890.defaultContactOffset = i2891[16]
  i2890.autoSimulation = !!i2891[17]
  i2890.queriesHitTriggers = !!i2891[18]
  i2890.queriesStartInColliders = !!i2891[19]
  i2890.callbacksOnDisable = !!i2891[20]
  i2890.reuseCollisionCallbacks = !!i2891[21]
  i2890.autoSyncTransforms = !!i2891[22]
  var i2893 = i2891[23]
  var i2892 = []
  for(var i = 0; i < i2893.length; i += 1) {
    i2892.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2893[i + 0]) );
  }
  i2890.collisionMatrix = i2892
  return i2890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2897 = data
  i2896.enabled = !!i2897[0]
  i2896.layerId = i2897[1]
  i2896.otherLayerId = i2897[2]
  return i2896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2899 = data
  var i2901 = i2899[0]
  var i2900 = []
  for(var i = 0; i < i2901.length; i += 1) {
    i2900.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2901[i + 0]) );
  }
  i2898.qualityLevels = i2900
  var i2903 = i2899[1]
  var i2902 = []
  for(var i = 0; i < i2903.length; i += 1) {
    i2902.push( i2903[i + 0] );
  }
  i2898.names = i2902
  i2898.shadows = i2899[2]
  i2898.anisotropicFiltering = i2899[3]
  i2898.antiAliasing = i2899[4]
  i2898.lodBias = i2899[5]
  i2898.shadowCascades = i2899[6]
  i2898.shadowDistance = i2899[7]
  i2898.shadowmaskMode = i2899[8]
  i2898.shadowProjection = i2899[9]
  i2898.shadowResolution = i2899[10]
  i2898.softParticles = !!i2899[11]
  i2898.softVegetation = !!i2899[12]
  i2898.activeColorSpace = i2899[13]
  i2898.desiredColorSpace = i2899[14]
  i2898.masterTextureLimit = i2899[15]
  i2898.maxQueuedFrames = i2899[16]
  i2898.particleRaycastBudget = i2899[17]
  i2898.pixelLightCount = i2899[18]
  i2898.realtimeReflectionProbes = !!i2899[19]
  i2898.shadowCascade2Split = i2899[20]
  i2898.shadowCascade4Split = new pc.Vec3( i2899[21], i2899[22], i2899[23] )
  i2898.streamingMipmapsActive = !!i2899[24]
  i2898.vSyncCount = i2899[25]
  i2898.asyncUploadBufferSize = i2899[26]
  i2898.asyncUploadTimeSlice = i2899[27]
  i2898.billboardsFaceCameraPosition = !!i2899[28]
  i2898.shadowNearPlaneOffset = i2899[29]
  i2898.streamingMipmapsMemoryBudget = i2899[30]
  i2898.maximumLODLevel = i2899[31]
  i2898.streamingMipmapsAddAllCameras = !!i2899[32]
  i2898.streamingMipmapsMaxLevelReduction = i2899[33]
  i2898.streamingMipmapsRenderersPerFrame = i2899[34]
  i2898.resolutionScalingFixedDPIFactor = i2899[35]
  i2898.streamingMipmapsMaxFileIORequests = i2899[36]
  i2898.currentQualityLevel = i2899[37]
  return i2898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2909 = data
  i2908.weight = i2909[0]
  i2908.vertices = i2909[1]
  i2908.normals = i2909[2]
  i2908.tangents = i2909[3]
  return i2908
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2910 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2911 = data
  i2910.xPlacement = i2911[0]
  i2910.yPlacement = i2911[1]
  i2910.xAdvance = i2911[2]
  i2910.yAdvance = i2911[3]
  return i2910
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"72":[73],"74":[73],"75":[73],"76":[73],"77":[73],"78":[73],"79":[54],"80":[39],"81":[82],"83":[82],"84":[82],"85":[82],"86":[82],"87":[82],"88":[89],"90":[89],"91":[89],"92":[89],"93":[89],"94":[89],"95":[89],"96":[89],"97":[89],"98":[89],"99":[89],"100":[89],"101":[89],"102":[39],"103":[1],"104":[105],"106":[105],"26":[25],"47":[53],"9":[6],"107":[28],"108":[23],"109":[39],"110":[111],"112":[25],"113":[33,25],"114":[1],"115":[33,25],"116":[25],"117":[25],"118":[1,25],"37":[25,33],"119":[120],"121":[120],"122":[120],"123":[25],"124":[25],"30":[26],"31":[33,25],"125":[25],"28":[26],"126":[25],"127":[25],"128":[25],"129":[25],"130":[25],"131":[25],"132":[25],"43":[25],"133":[25],"134":[33,25],"135":[25],"136":[25],"137":[25],"138":[25],"139":[33,25],"140":[25],"141":[56],"142":[56],"57":[56],"143":[56],"144":[39],"145":[39]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.Light","UnityEngine.MonoBehaviour","SolidBox","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonster","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.AudioSource","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","ScaleYoyo","GameButton","HideButton","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","UnityEngine.UI.Mask","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","FM3rdInput","UnityEngine.GameObject","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableAudio","LunaController","PointerHand","ShineBurst","ScreenTransition","MorphHuntStory","MonsterSO","PlayableFrame","ControlsTutorial","BarrelFailWatcher","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AutoCanvasScaler","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SBFM_V10";

Deserializers.lunaInitializationTime = "11/16/2026 04:44:43";

Deserializers.lunaDaysRunning = "0.2";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2611_TamNTM_SBFM_V11_HoaiTT";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1650";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4212";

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

Deserializers.buildID = "1aa8e5c2-4907-41dd-bd58-696eac47e0a3";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

