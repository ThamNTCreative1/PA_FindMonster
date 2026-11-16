var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i5150 = root || request.c( 'UnityEngine.JointSpring' )
  var i5151 = data
  i5150.spring = i5151[0]
  i5150.damper = i5151[1]
  i5150.targetPosition = i5151[2]
  return i5150
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i5152 = root || request.c( 'UnityEngine.JointMotor' )
  var i5153 = data
  i5152.m_TargetVelocity = i5153[0]
  i5152.m_Force = i5153[1]
  i5152.m_FreeSpin = i5153[2]
  return i5152
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i5154 = root || request.c( 'UnityEngine.JointLimits' )
  var i5155 = data
  i5154.m_Min = i5155[0]
  i5154.m_Max = i5155[1]
  i5154.m_Bounciness = i5155[2]
  i5154.m_BounceMinVelocity = i5155[3]
  i5154.m_ContactDistance = i5155[4]
  i5154.minBounce = i5155[5]
  i5154.maxBounce = i5155[6]
  return i5154
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i5156 = root || request.c( 'UnityEngine.JointDrive' )
  var i5157 = data
  i5156.m_PositionSpring = i5157[0]
  i5156.m_PositionDamper = i5157[1]
  i5156.m_MaximumForce = i5157[2]
  i5156.m_UseAcceleration = i5157[3]
  return i5156
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i5158 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i5159 = data
  i5158.m_Spring = i5159[0]
  i5158.m_Damper = i5159[1]
  return i5158
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i5160 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i5161 = data
  i5160.m_Limit = i5161[0]
  i5160.m_Bounciness = i5161[1]
  i5160.m_ContactDistance = i5161[2]
  return i5160
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i5162 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i5163 = data
  i5162.m_ExtremumSlip = i5163[0]
  i5162.m_ExtremumValue = i5163[1]
  i5162.m_AsymptoteSlip = i5163[2]
  i5162.m_AsymptoteValue = i5163[3]
  i5162.m_Stiffness = i5163[4]
  return i5162
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i5164 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i5165 = data
  i5164.m_LowerAngle = i5165[0]
  i5164.m_UpperAngle = i5165[1]
  return i5164
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i5166 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i5167 = data
  i5166.m_MotorSpeed = i5167[0]
  i5166.m_MaximumMotorTorque = i5167[1]
  return i5166
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i5168 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i5169 = data
  i5168.m_DampingRatio = i5169[0]
  i5168.m_Frequency = i5169[1]
  i5168.m_Angle = i5169[2]
  return i5168
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i5170 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i5171 = data
  i5170.m_LowerTranslation = i5171[0]
  i5170.m_UpperTranslation = i5171[1]
  return i5170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i5172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i5173 = data
  i5172.position = new pc.Vec3( i5173[0], i5173[1], i5173[2] )
  i5172.scale = new pc.Vec3( i5173[3], i5173[4], i5173[5] )
  i5172.rotation = new pc.Quat(i5173[6], i5173[7], i5173[8], i5173[9])
  return i5172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i5174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i5175 = data
  request.r(i5175[0], i5175[1], 0, i5174, 'additionalVertexStreams')
  i5174.enabled = !!i5175[2]
  request.r(i5175[3], i5175[4], 0, i5174, 'sharedMaterial')
  var i5177 = i5175[5]
  var i5176 = []
  for(var i = 0; i < i5177.length; i += 2) {
  request.r(i5177[i + 0], i5177[i + 1], 2, i5176, '')
  }
  i5174.sharedMaterials = i5176
  i5174.receiveShadows = !!i5175[6]
  i5174.shadowCastingMode = i5175[7]
  i5174.sortingLayerID = i5175[8]
  i5174.sortingOrder = i5175[9]
  i5174.lightmapIndex = i5175[10]
  i5174.lightmapSceneIndex = i5175[11]
  i5174.lightmapScaleOffset = new pc.Vec4( i5175[12], i5175[13], i5175[14], i5175[15] )
  i5174.lightProbeUsage = i5175[16]
  i5174.reflectionProbeUsage = i5175[17]
  return i5174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i5180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i5181 = data
  request.r(i5181[0], i5181[1], 0, i5180, 'sharedMesh')
  return i5180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i5182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i5183 = data
  request.r(i5183[0], i5183[1], 0, i5182, 'sharedMesh')
  i5182.convex = !!i5183[2]
  i5182.enabled = !!i5183[3]
  i5182.isTrigger = !!i5183[4]
  request.r(i5183[5], i5183[6], 0, i5182, 'material')
  return i5182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i5184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i5185 = data
  i5184.name = i5185[0]
  i5184.tagId = i5185[1]
  i5184.enabled = !!i5185[2]
  i5184.isStatic = !!i5185[3]
  i5184.layer = i5185[4]
  return i5184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i5186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i5187 = data
  i5186.center = new pc.Vec3( i5187[0], i5187[1], i5187[2] )
  i5186.size = new pc.Vec3( i5187[3], i5187[4], i5187[5] )
  i5186.enabled = !!i5187[6]
  i5186.isTrigger = !!i5187[7]
  request.r(i5187[8], i5187[9], 0, i5186, 'material')
  return i5186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i5188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i5189 = data
  i5188.type = i5189[0]
  i5188.color = new pc.Color(i5189[1], i5189[2], i5189[3], i5189[4])
  i5188.cullingMask = i5189[5]
  i5188.intensity = i5189[6]
  i5188.range = i5189[7]
  i5188.spotAngle = i5189[8]
  i5188.shadows = i5189[9]
  i5188.shadowNormalBias = i5189[10]
  i5188.shadowBias = i5189[11]
  i5188.shadowStrength = i5189[12]
  i5188.shadowResolution = i5189[13]
  i5188.lightmapBakeType = i5189[14]
  i5188.renderMode = i5189[15]
  request.r(i5189[16], i5189[17], 0, i5188, 'cookie')
  i5188.cookieSize = i5189[18]
  i5188.shadowNearPlane = i5189[19]
  i5188.occlusionMaskChannel = i5189[20]
  i5188.isBaked = !!i5189[21]
  i5188.mixedLightingMode = i5189[22]
  i5188.enabled = !!i5189[23]
  return i5188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i5190 = root || new pc.UnityMaterial()
  var i5191 = data
  i5190.name = i5191[0]
  request.r(i5191[1], i5191[2], 0, i5190, 'shader')
  i5190.renderQueue = i5191[3]
  i5190.enableInstancing = !!i5191[4]
  var i5193 = i5191[5]
  var i5192 = []
  for(var i = 0; i < i5193.length; i += 1) {
    i5192.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i5193[i + 0]) );
  }
  i5190.floatParameters = i5192
  var i5195 = i5191[6]
  var i5194 = []
  for(var i = 0; i < i5195.length; i += 1) {
    i5194.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i5195[i + 0]) );
  }
  i5190.colorParameters = i5194
  var i5197 = i5191[7]
  var i5196 = []
  for(var i = 0; i < i5197.length; i += 1) {
    i5196.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i5197[i + 0]) );
  }
  i5190.vectorParameters = i5196
  var i5199 = i5191[8]
  var i5198 = []
  for(var i = 0; i < i5199.length; i += 1) {
    i5198.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i5199[i + 0]) );
  }
  i5190.textureParameters = i5198
  var i5201 = i5191[9]
  var i5200 = []
  for(var i = 0; i < i5201.length; i += 1) {
    i5200.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i5201[i + 0]) );
  }
  i5190.materialFlags = i5200
  return i5190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i5204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i5205 = data
  i5204.name = i5205[0]
  i5204.value = i5205[1]
  return i5204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i5208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i5209 = data
  i5208.name = i5209[0]
  i5208.value = new pc.Color(i5209[1], i5209[2], i5209[3], i5209[4])
  return i5208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i5212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i5213 = data
  i5212.name = i5213[0]
  i5212.value = new pc.Vec4( i5213[1], i5213[2], i5213[3], i5213[4] )
  return i5212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i5216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i5217 = data
  i5216.name = i5217[0]
  request.r(i5217[1], i5217[2], 0, i5216, 'value')
  return i5216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i5220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i5221 = data
  i5220.name = i5221[0]
  i5220.enabled = !!i5221[1]
  return i5220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i5222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i5223 = data
  i5222.name = i5223[0]
  i5222.width = i5223[1]
  i5222.height = i5223[2]
  i5222.mipmapCount = i5223[3]
  i5222.anisoLevel = i5223[4]
  i5222.filterMode = i5223[5]
  i5222.hdr = !!i5223[6]
  i5222.format = i5223[7]
  i5222.wrapMode = i5223[8]
  i5222.alphaIsTransparency = !!i5223[9]
  i5222.alphaSource = i5223[10]
  i5222.graphicsFormat = i5223[11]
  i5222.sRGBTexture = !!i5223[12]
  i5222.desiredColorSpace = i5223[13]
  i5222.wrapU = i5223[14]
  i5222.wrapV = i5223[15]
  return i5222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i5224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i5225 = data
  i5224.name = i5225[0]
  i5224.halfPrecision = !!i5225[1]
  i5224.useSimplification = !!i5225[2]
  i5224.useUInt32IndexFormat = !!i5225[3]
  i5224.vertexCount = i5225[4]
  i5224.aabb = i5225[5]
  var i5227 = i5225[6]
  var i5226 = []
  for(var i = 0; i < i5227.length; i += 1) {
    i5226.push( !!i5227[i + 0] );
  }
  i5224.streams = i5226
  i5224.vertices = i5225[7]
  var i5229 = i5225[8]
  var i5228 = []
  for(var i = 0; i < i5229.length; i += 1) {
    i5228.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i5229[i + 0]) );
  }
  i5224.subMeshes = i5228
  var i5231 = i5225[9]
  var i5230 = []
  for(var i = 0; i < i5231.length; i += 16) {
    i5230.push( new pc.Mat4().setData(i5231[i + 0], i5231[i + 1], i5231[i + 2], i5231[i + 3],  i5231[i + 4], i5231[i + 5], i5231[i + 6], i5231[i + 7],  i5231[i + 8], i5231[i + 9], i5231[i + 10], i5231[i + 11],  i5231[i + 12], i5231[i + 13], i5231[i + 14], i5231[i + 15]) );
  }
  i5224.bindposes = i5230
  var i5233 = i5225[10]
  var i5232 = []
  for(var i = 0; i < i5233.length; i += 1) {
    i5232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i5233[i + 0]) );
  }
  i5224.blendShapes = i5232
  return i5224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i5238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i5239 = data
  i5238.triangles = i5239[0]
  return i5238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i5244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i5245 = data
  i5244.name = i5245[0]
  var i5247 = i5245[1]
  var i5246 = []
  for(var i = 0; i < i5247.length; i += 1) {
    i5246.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i5247[i + 0]) );
  }
  i5244.frames = i5246
  return i5244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i5248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i5249 = data
  i5248.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i5249[0], i5248.main)
  i5248.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i5249[1], i5248.colorBySpeed)
  i5248.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i5249[2], i5248.colorOverLifetime)
  i5248.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i5249[3], i5248.emission)
  i5248.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i5249[4], i5248.rotationBySpeed)
  i5248.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i5249[5], i5248.rotationOverLifetime)
  i5248.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i5249[6], i5248.shape)
  i5248.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i5249[7], i5248.sizeBySpeed)
  i5248.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i5249[8], i5248.sizeOverLifetime)
  i5248.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i5249[9], i5248.textureSheetAnimation)
  i5248.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i5249[10], i5248.velocityOverLifetime)
  i5248.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i5249[11], i5248.noise)
  i5248.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i5249[12], i5248.inheritVelocity)
  i5248.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i5249[13], i5248.forceOverLifetime)
  i5248.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i5249[14], i5248.limitVelocityOverLifetime)
  i5248.useAutoRandomSeed = !!i5249[15]
  i5248.randomSeed = i5249[16]
  return i5248
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i5250 = root || new pc.ParticleSystemMain()
  var i5251 = data
  i5250.duration = i5251[0]
  i5250.loop = !!i5251[1]
  i5250.prewarm = !!i5251[2]
  i5250.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[3], i5250.startDelay)
  i5250.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[4], i5250.startLifetime)
  i5250.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[5], i5250.startSpeed)
  i5250.startSize3D = !!i5251[6]
  i5250.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[7], i5250.startSizeX)
  i5250.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[8], i5250.startSizeY)
  i5250.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[9], i5250.startSizeZ)
  i5250.startRotation3D = !!i5251[10]
  i5250.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[11], i5250.startRotationX)
  i5250.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[12], i5250.startRotationY)
  i5250.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[13], i5250.startRotationZ)
  i5250.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5251[14], i5250.startColor)
  i5250.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5251[15], i5250.gravityModifier)
  i5250.simulationSpace = i5251[16]
  request.r(i5251[17], i5251[18], 0, i5250, 'customSimulationSpace')
  i5250.simulationSpeed = i5251[19]
  i5250.useUnscaledTime = !!i5251[20]
  i5250.scalingMode = i5251[21]
  i5250.playOnAwake = !!i5251[22]
  i5250.maxParticles = i5251[23]
  i5250.emitterVelocityMode = i5251[24]
  i5250.stopAction = i5251[25]
  return i5250
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i5252 = root || new pc.MinMaxCurve()
  var i5253 = data
  i5252.mode = i5253[0]
  i5252.curveMin = new pc.AnimationCurve( { keys_flow: i5253[1] } )
  i5252.curveMax = new pc.AnimationCurve( { keys_flow: i5253[2] } )
  i5252.curveMultiplier = i5253[3]
  i5252.constantMin = i5253[4]
  i5252.constantMax = i5253[5]
  return i5252
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i5254 = root || new pc.MinMaxGradient()
  var i5255 = data
  i5254.mode = i5255[0]
  i5254.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5255[1], i5254.gradientMin)
  i5254.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5255[2], i5254.gradientMax)
  i5254.colorMin = new pc.Color(i5255[3], i5255[4], i5255[5], i5255[6])
  i5254.colorMax = new pc.Color(i5255[7], i5255[8], i5255[9], i5255[10])
  return i5254
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i5256 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i5257 = data
  i5256.mode = i5257[0]
  var i5259 = i5257[1]
  var i5258 = []
  for(var i = 0; i < i5259.length; i += 1) {
    i5258.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i5259[i + 0]) );
  }
  i5256.colorKeys = i5258
  var i5261 = i5257[2]
  var i5260 = []
  for(var i = 0; i < i5261.length; i += 1) {
    i5260.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i5261[i + 0]) );
  }
  i5256.alphaKeys = i5260
  return i5256
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i5262 = root || new pc.ParticleSystemColorBySpeed()
  var i5263 = data
  i5262.enabled = !!i5263[0]
  i5262.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5263[1], i5262.color)
  i5262.range = new pc.Vec2( i5263[2], i5263[3] )
  return i5262
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i5266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i5267 = data
  i5266.color = new pc.Color(i5267[0], i5267[1], i5267[2], i5267[3])
  i5266.time = i5267[4]
  return i5266
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i5270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i5271 = data
  i5270.alpha = i5271[0]
  i5270.time = i5271[1]
  return i5270
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i5272 = root || new pc.ParticleSystemColorOverLifetime()
  var i5273 = data
  i5272.enabled = !!i5273[0]
  i5272.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5273[1], i5272.color)
  return i5272
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i5274 = root || new pc.ParticleSystemEmitter()
  var i5275 = data
  i5274.enabled = !!i5275[0]
  i5274.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5275[1], i5274.rateOverTime)
  i5274.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5275[2], i5274.rateOverDistance)
  var i5277 = i5275[3]
  var i5276 = []
  for(var i = 0; i < i5277.length; i += 1) {
    i5276.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i5277[i + 0]) );
  }
  i5274.bursts = i5276
  return i5274
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i5280 = root || new pc.ParticleSystemBurst()
  var i5281 = data
  i5280.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5281[0], i5280.count)
  i5280.cycleCount = i5281[1]
  i5280.minCount = i5281[2]
  i5280.maxCount = i5281[3]
  i5280.repeatInterval = i5281[4]
  i5280.time = i5281[5]
  return i5280
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i5282 = root || new pc.ParticleSystemRotationBySpeed()
  var i5283 = data
  i5282.enabled = !!i5283[0]
  i5282.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5283[1], i5282.x)
  i5282.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5283[2], i5282.y)
  i5282.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5283[3], i5282.z)
  i5282.separateAxes = !!i5283[4]
  i5282.range = new pc.Vec2( i5283[5], i5283[6] )
  return i5282
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i5284 = root || new pc.ParticleSystemRotationOverLifetime()
  var i5285 = data
  i5284.enabled = !!i5285[0]
  i5284.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5285[1], i5284.x)
  i5284.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5285[2], i5284.y)
  i5284.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5285[3], i5284.z)
  i5284.separateAxes = !!i5285[4]
  return i5284
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i5286 = root || new pc.ParticleSystemShape()
  var i5287 = data
  i5286.enabled = !!i5287[0]
  i5286.shapeType = i5287[1]
  i5286.randomDirectionAmount = i5287[2]
  i5286.sphericalDirectionAmount = i5287[3]
  i5286.randomPositionAmount = i5287[4]
  i5286.alignToDirection = !!i5287[5]
  i5286.radius = i5287[6]
  i5286.radiusMode = i5287[7]
  i5286.radiusSpread = i5287[8]
  i5286.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5287[9], i5286.radiusSpeed)
  i5286.radiusThickness = i5287[10]
  i5286.angle = i5287[11]
  i5286.length = i5287[12]
  i5286.boxThickness = new pc.Vec3( i5287[13], i5287[14], i5287[15] )
  i5286.meshShapeType = i5287[16]
  request.r(i5287[17], i5287[18], 0, i5286, 'mesh')
  request.r(i5287[19], i5287[20], 0, i5286, 'meshRenderer')
  request.r(i5287[21], i5287[22], 0, i5286, 'skinnedMeshRenderer')
  i5286.useMeshMaterialIndex = !!i5287[23]
  i5286.meshMaterialIndex = i5287[24]
  i5286.useMeshColors = !!i5287[25]
  i5286.normalOffset = i5287[26]
  i5286.arc = i5287[27]
  i5286.arcMode = i5287[28]
  i5286.arcSpread = i5287[29]
  i5286.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5287[30], i5286.arcSpeed)
  i5286.donutRadius = i5287[31]
  i5286.position = new pc.Vec3( i5287[32], i5287[33], i5287[34] )
  i5286.rotation = new pc.Vec3( i5287[35], i5287[36], i5287[37] )
  i5286.scale = new pc.Vec3( i5287[38], i5287[39], i5287[40] )
  return i5286
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i5288 = root || new pc.ParticleSystemSizeBySpeed()
  var i5289 = data
  i5288.enabled = !!i5289[0]
  i5288.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5289[1], i5288.x)
  i5288.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5289[2], i5288.y)
  i5288.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5289[3], i5288.z)
  i5288.separateAxes = !!i5289[4]
  i5288.range = new pc.Vec2( i5289[5], i5289[6] )
  return i5288
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i5290 = root || new pc.ParticleSystemSizeOverLifetime()
  var i5291 = data
  i5290.enabled = !!i5291[0]
  i5290.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5291[1], i5290.x)
  i5290.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5291[2], i5290.y)
  i5290.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5291[3], i5290.z)
  i5290.separateAxes = !!i5291[4]
  return i5290
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i5292 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i5293 = data
  i5292.enabled = !!i5293[0]
  i5292.mode = i5293[1]
  i5292.animation = i5293[2]
  i5292.numTilesX = i5293[3]
  i5292.numTilesY = i5293[4]
  i5292.useRandomRow = !!i5293[5]
  i5292.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5293[6], i5292.frameOverTime)
  i5292.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5293[7], i5292.startFrame)
  i5292.cycleCount = i5293[8]
  i5292.rowIndex = i5293[9]
  i5292.flipU = i5293[10]
  i5292.flipV = i5293[11]
  i5292.spriteCount = i5293[12]
  var i5295 = i5293[13]
  var i5294 = []
  for(var i = 0; i < i5295.length; i += 2) {
  request.r(i5295[i + 0], i5295[i + 1], 2, i5294, '')
  }
  i5292.sprites = i5294
  return i5292
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i5298 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i5299 = data
  i5298.enabled = !!i5299[0]
  i5298.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[1], i5298.x)
  i5298.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[2], i5298.y)
  i5298.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[3], i5298.z)
  i5298.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[4], i5298.radial)
  i5298.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[5], i5298.speedModifier)
  i5298.space = i5299[6]
  i5298.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[7], i5298.orbitalX)
  i5298.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[8], i5298.orbitalY)
  i5298.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[9], i5298.orbitalZ)
  i5298.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[10], i5298.orbitalOffsetX)
  i5298.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[11], i5298.orbitalOffsetY)
  i5298.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5299[12], i5298.orbitalOffsetZ)
  return i5298
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i5300 = root || new pc.ParticleSystemNoise()
  var i5301 = data
  i5300.enabled = !!i5301[0]
  i5300.separateAxes = !!i5301[1]
  i5300.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[2], i5300.strengthX)
  i5300.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[3], i5300.strengthY)
  i5300.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[4], i5300.strengthZ)
  i5300.frequency = i5301[5]
  i5300.damping = !!i5301[6]
  i5300.octaveCount = i5301[7]
  i5300.octaveMultiplier = i5301[8]
  i5300.octaveScale = i5301[9]
  i5300.quality = i5301[10]
  i5300.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[11], i5300.scrollSpeed)
  i5300.scrollSpeedMultiplier = i5301[12]
  i5300.remapEnabled = !!i5301[13]
  i5300.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[14], i5300.remapX)
  i5300.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[15], i5300.remapY)
  i5300.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[16], i5300.remapZ)
  i5300.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[17], i5300.positionAmount)
  i5300.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[18], i5300.rotationAmount)
  i5300.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5301[19], i5300.sizeAmount)
  return i5300
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i5302 = root || new pc.ParticleSystemInheritVelocity()
  var i5303 = data
  i5302.enabled = !!i5303[0]
  i5302.mode = i5303[1]
  i5302.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5303[2], i5302.curve)
  return i5302
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i5304 = root || new pc.ParticleSystemForceOverLifetime()
  var i5305 = data
  i5304.enabled = !!i5305[0]
  i5304.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5305[1], i5304.x)
  i5304.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5305[2], i5304.y)
  i5304.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5305[3], i5304.z)
  i5304.space = i5305[4]
  i5304.randomized = !!i5305[5]
  return i5304
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i5306 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i5307 = data
  i5306.enabled = !!i5307[0]
  i5306.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5307[1], i5306.limit)
  i5306.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5307[2], i5306.limitX)
  i5306.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5307[3], i5306.limitY)
  i5306.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5307[4], i5306.limitZ)
  i5306.dampen = i5307[5]
  i5306.separateAxes = !!i5307[6]
  i5306.space = i5307[7]
  i5306.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5307[8], i5306.drag)
  i5306.multiplyDragByParticleSize = !!i5307[9]
  i5306.multiplyDragByParticleVelocity = !!i5307[10]
  return i5306
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i5308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i5309 = data
  request.r(i5309[0], i5309[1], 0, i5308, 'mesh')
  i5308.meshCount = i5309[2]
  i5308.activeVertexStreamsCount = i5309[3]
  i5308.alignment = i5309[4]
  i5308.renderMode = i5309[5]
  i5308.sortMode = i5309[6]
  i5308.lengthScale = i5309[7]
  i5308.velocityScale = i5309[8]
  i5308.cameraVelocityScale = i5309[9]
  i5308.normalDirection = i5309[10]
  i5308.sortingFudge = i5309[11]
  i5308.minParticleSize = i5309[12]
  i5308.maxParticleSize = i5309[13]
  i5308.pivot = new pc.Vec3( i5309[14], i5309[15], i5309[16] )
  request.r(i5309[17], i5309[18], 0, i5308, 'trailMaterial')
  i5308.applyActiveColorSpace = !!i5309[19]
  i5308.enabled = !!i5309[20]
  request.r(i5309[21], i5309[22], 0, i5308, 'sharedMaterial')
  var i5311 = i5309[23]
  var i5310 = []
  for(var i = 0; i < i5311.length; i += 2) {
  request.r(i5311[i + 0], i5311[i + 1], 2, i5310, '')
  }
  i5308.sharedMaterials = i5310
  i5308.receiveShadows = !!i5309[24]
  i5308.shadowCastingMode = i5309[25]
  i5308.sortingLayerID = i5309[26]
  i5308.sortingOrder = i5309[27]
  i5308.lightmapIndex = i5309[28]
  i5308.lightmapSceneIndex = i5309[29]
  i5308.lightmapScaleOffset = new pc.Vec4( i5309[30], i5309[31], i5309[32], i5309[33] )
  i5308.lightProbeUsage = i5309[34]
  i5308.reflectionProbeUsage = i5309[35]
  return i5308
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i5312 = root || request.c( 'FindMonsterManager' )
  var i5313 = data
  request.r(i5313[0], i5313[1], 0, i5312, 'database')
  var i5315 = i5313[2]
  var i5314 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i5315.length; i += 2) {
  request.r(i5315[i + 0], i5315[i + 1], 1, i5314, '')
  }
  i5312.listRespawn = i5314
  request.r(i5313[3], i5313[4], 0, i5312, 'playerTransform')
  request.r(i5313[5], i5313[6], 0, i5312, 'targetTutorial')
  request.r(i5313[7], i5313[8], 0, i5312, 'arrowTut')
  var i5317 = i5313[9]
  var i5316 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i5317.length; i += 2) {
  request.r(i5317[i + 0], i5317[i + 1], 1, i5316, '')
  }
  i5312.monsters = i5316
  i5312.playerTouchSize = new pc.Vec3( i5313[10], i5313[11], i5313[12] )
  request.r(i5313[13], i5313[14], 0, i5312, 'hiddenMonsterPanel')
  return i5312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i5322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i5323 = data
  i5322.textureMode = i5323[0]
  i5322.alignment = i5323[1]
  i5322.widthCurve = new pc.AnimationCurve( { keys_flow: i5323[2] } )
  i5322.colorGradient = i5323[3] ? new pc.ColorGradient(i5323[3][0], i5323[3][1], i5323[3][2]) : null
  var i5325 = i5323[4]
  var i5324 = []
  for(var i = 0; i < i5325.length; i += 3) {
    i5324.push( new pc.Vec3( i5325[i + 0], i5325[i + 1], i5325[i + 2] ) );
  }
  i5322.positions = i5324
  i5322.positionCount = i5323[5]
  i5322.widthMultiplier = i5323[6]
  i5322.startWidth = i5323[7]
  i5322.endWidth = i5323[8]
  i5322.numCornerVertices = i5323[9]
  i5322.numCapVertices = i5323[10]
  i5322.useWorldSpace = !!i5323[11]
  i5322.loop = !!i5323[12]
  i5322.startColor = new pc.Color(i5323[13], i5323[14], i5323[15], i5323[16])
  i5322.endColor = new pc.Color(i5323[17], i5323[18], i5323[19], i5323[20])
  i5322.generateLightingData = !!i5323[21]
  i5322.enabled = !!i5323[22]
  request.r(i5323[23], i5323[24], 0, i5322, 'sharedMaterial')
  var i5327 = i5323[25]
  var i5326 = []
  for(var i = 0; i < i5327.length; i += 2) {
  request.r(i5327[i + 0], i5327[i + 1], 2, i5326, '')
  }
  i5322.sharedMaterials = i5326
  i5322.receiveShadows = !!i5323[26]
  i5322.shadowCastingMode = i5323[27]
  i5322.sortingLayerID = i5323[28]
  i5322.sortingOrder = i5323[29]
  i5322.lightmapIndex = i5323[30]
  i5322.lightmapSceneIndex = i5323[31]
  i5322.lightmapScaleOffset = new pc.Vec4( i5323[32], i5323[33], i5323[34], i5323[35] )
  i5322.lightProbeUsage = i5323[36]
  i5322.reflectionProbeUsage = i5323[37]
  return i5322
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i5330 = root || request.c( 'TurtorialArrow' )
  var i5331 = data
  request.r(i5331[0], i5331[1], 0, i5330, 'lineRenderer')
  i5330.offset = new pc.Vec3( i5331[2], i5331[3], i5331[4] )
  i5330.planetSegments = i5331[5]
  return i5330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i5332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i5333 = data
  request.r(i5333[0], i5333[1], 0, i5332, 'animatorController')
  request.r(i5333[2], i5333[3], 0, i5332, 'avatar')
  i5332.updateMode = i5333[4]
  i5332.hasTransformHierarchy = !!i5333[5]
  i5332.applyRootMotion = !!i5333[6]
  var i5335 = i5333[7]
  var i5334 = []
  for(var i = 0; i < i5335.length; i += 2) {
  request.r(i5335[i + 0], i5335[i + 1], 2, i5334, '')
  }
  i5332.humanBones = i5334
  i5332.enabled = !!i5333[8]
  return i5332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i5338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i5339 = data
  request.r(i5339[0], i5339[1], 0, i5338, 'clip')
  request.r(i5339[2], i5339[3], 0, i5338, 'outputAudioMixerGroup')
  i5338.playOnAwake = !!i5339[4]
  i5338.loop = !!i5339[5]
  i5338.time = i5339[6]
  i5338.volume = i5339[7]
  i5338.pitch = i5339[8]
  i5338.enabled = !!i5339[9]
  return i5338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i5340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i5341 = data
  i5340.color = new pc.Color(i5341[0], i5341[1], i5341[2], i5341[3])
  request.r(i5341[4], i5341[5], 0, i5340, 'sprite')
  i5340.flipX = !!i5341[6]
  i5340.flipY = !!i5341[7]
  i5340.drawMode = i5341[8]
  i5340.size = new pc.Vec2( i5341[9], i5341[10] )
  i5340.tileMode = i5341[11]
  i5340.adaptiveModeThreshold = i5341[12]
  i5340.maskInteraction = i5341[13]
  i5340.spriteSortPoint = i5341[14]
  i5340.enabled = !!i5341[15]
  request.r(i5341[16], i5341[17], 0, i5340, 'sharedMaterial')
  var i5343 = i5341[18]
  var i5342 = []
  for(var i = 0; i < i5343.length; i += 2) {
  request.r(i5343[i + 0], i5343[i + 1], 2, i5342, '')
  }
  i5340.sharedMaterials = i5342
  i5340.receiveShadows = !!i5341[19]
  i5340.shadowCastingMode = i5341[20]
  i5340.sortingLayerID = i5341[21]
  i5340.sortingOrder = i5341[22]
  i5340.lightmapIndex = i5341[23]
  i5340.lightmapSceneIndex = i5341[24]
  i5340.lightmapScaleOffset = new pc.Vec4( i5341[25], i5341[26], i5341[27], i5341[28] )
  i5340.lightProbeUsage = i5341[29]
  i5340.reflectionProbeUsage = i5341[30]
  return i5340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i5344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i5345 = data
  i5344.pivot = new pc.Vec2( i5345[0], i5345[1] )
  i5344.anchorMin = new pc.Vec2( i5345[2], i5345[3] )
  i5344.anchorMax = new pc.Vec2( i5345[4], i5345[5] )
  i5344.sizeDelta = new pc.Vec2( i5345[6], i5345[7] )
  i5344.anchoredPosition3D = new pc.Vec3( i5345[8], i5345[9], i5345[10] )
  i5344.rotation = new pc.Quat(i5345[11], i5345[12], i5345[13], i5345[14])
  i5344.scale = new pc.Vec3( i5345[15], i5345[16], i5345[17] )
  return i5344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i5346 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i5347 = data
  i5346.planeDistance = i5347[0]
  i5346.referencePixelsPerUnit = i5347[1]
  i5346.isFallbackOverlay = !!i5347[2]
  i5346.renderMode = i5347[3]
  i5346.renderOrder = i5347[4]
  i5346.sortingLayerName = i5347[5]
  i5346.sortingOrder = i5347[6]
  i5346.scaleFactor = i5347[7]
  request.r(i5347[8], i5347[9], 0, i5346, 'worldCamera')
  i5346.overrideSorting = !!i5347[10]
  i5346.pixelPerfect = !!i5347[11]
  i5346.targetDisplay = i5347[12]
  i5346.overridePixelPerfect = !!i5347[13]
  i5346.enabled = !!i5347[14]
  return i5346
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i5348 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i5349 = data
  i5348.m_UiScaleMode = i5349[0]
  i5348.m_ReferencePixelsPerUnit = i5349[1]
  i5348.m_ScaleFactor = i5349[2]
  i5348.m_ReferenceResolution = new pc.Vec2( i5349[3], i5349[4] )
  i5348.m_ScreenMatchMode = i5349[5]
  i5348.m_MatchWidthOrHeight = i5349[6]
  i5348.m_PhysicalUnit = i5349[7]
  i5348.m_FallbackScreenDPI = i5349[8]
  i5348.m_DefaultSpriteDPI = i5349[9]
  i5348.m_DynamicPixelsPerUnit = i5349[10]
  i5348.m_PresetInfoIsWorld = !!i5349[11]
  return i5348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i5350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i5351 = data
  i5350.m_Alpha = i5351[0]
  i5350.m_Interactable = !!i5351[1]
  i5350.m_BlocksRaycasts = !!i5351[2]
  i5350.m_IgnoreParentGroups = !!i5351[3]
  i5350.enabled = !!i5351[4]
  return i5350
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i5352 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i5353 = data
  i5352.m_IgnoreReversedGraphics = !!i5353[0]
  i5352.m_BlockingObjects = i5353[1]
  i5352.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i5353[2] )
  return i5352
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i5354 = root || request.c( 'HiddenMonsterPanel' )
  var i5355 = data
  request.r(i5355[0], i5355[1], 0, i5354, 'icon')
  i5354.openSound = request.d('FMAudio', i5355[2], i5354.openSound)
  request.r(i5355[3], i5355[4], 0, i5354, 'popRoot')
  i5354.popDuration = i5355[5]
  return i5354
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i5356 = root || request.c( 'FMAudio' )
  var i5357 = data
  request.r(i5357[0], i5357[1], 0, i5356, 'clip')
  i5356.channel = i5357[2]
  i5356.volume = i5357[3]
  return i5356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i5358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i5359 = data
  i5358.cullTransparentMesh = !!i5359[0]
  return i5358
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i5360 = root || request.c( 'UnityEngine.UI.Image' )
  var i5361 = data
  request.r(i5361[0], i5361[1], 0, i5360, 'm_Sprite')
  i5360.m_Type = i5361[2]
  i5360.m_PreserveAspect = !!i5361[3]
  i5360.m_FillCenter = !!i5361[4]
  i5360.m_FillMethod = i5361[5]
  i5360.m_FillAmount = i5361[6]
  i5360.m_FillClockwise = !!i5361[7]
  i5360.m_FillOrigin = i5361[8]
  i5360.m_UseSpriteMesh = !!i5361[9]
  i5360.m_PixelsPerUnitMultiplier = i5361[10]
  request.r(i5361[11], i5361[12], 0, i5360, 'm_Material')
  i5360.m_Maskable = !!i5361[13]
  i5360.m_Color = new pc.Color(i5361[14], i5361[15], i5361[16], i5361[17])
  i5360.m_RaycastTarget = !!i5361[18]
  i5360.m_RaycastPadding = new pc.Vec4( i5361[19], i5361[20], i5361[21], i5361[22] )
  return i5360
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i5362 = root || request.c( 'ScaleYoyo' )
  var i5363 = data
  i5362.delay = i5363[0]
  i5362.duration = i5363[1]
  i5362.easeType = i5363[2]
  i5362.loops = i5363[3]
  i5362.loopType = i5363[4]
  i5362.animationType = i5363[5]
  i5362.endValueV3 = new pc.Vec3( i5363[6], i5363[7], i5363[8] )
  i5362.isRelative = !!i5363[9]
  i5362.autoPlay = !!i5363[10]
  return i5362
}

Deserializers["GameButton"] = function (request, data, root) {
  var i5364 = root || request.c( 'GameButton' )
  var i5365 = data
  request.r(i5365[0], i5365[1], 0, i5364, 'background')
  request.r(i5365[2], i5365[3], 0, i5364, 'icon')
  request.r(i5365[4], i5365[5], 0, i5364, 'title')
  i5364.scale = new pc.Vec3( i5365[6], i5365[7], i5365[8] )
  i5364.pressAudio = request.d('FMAudio', i5365[9], i5364.pressAudio)
  i5364.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5365[10], i5364.m_OnClick)
  i5364.m_Navigation = request.d('UnityEngine.UI.Navigation', i5365[11], i5364.m_Navigation)
  i5364.m_Transition = i5365[12]
  i5364.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5365[13], i5364.m_Colors)
  i5364.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5365[14], i5364.m_SpriteState)
  i5364.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5365[15], i5364.m_AnimationTriggers)
  i5364.m_Interactable = !!i5365[16]
  request.r(i5365[17], i5365[18], 0, i5364, 'm_TargetGraphic')
  return i5364
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i5366 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i5367 = data
  i5366.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5367[0], i5366.m_PersistentCalls)
  return i5366
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i5368 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i5369 = data
  var i5371 = i5369[0]
  var i5370 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i5371.length; i += 1) {
    i5370.add(request.d('UnityEngine.Events.PersistentCall', i5371[i + 0]));
  }
  i5368.m_Calls = i5370
  return i5368
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i5374 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i5375 = data
  request.r(i5375[0], i5375[1], 0, i5374, 'm_Target')
  i5374.m_TargetAssemblyTypeName = i5375[2]
  i5374.m_MethodName = i5375[3]
  i5374.m_Mode = i5375[4]
  i5374.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i5375[5], i5374.m_Arguments)
  i5374.m_CallState = i5375[6]
  return i5374
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i5376 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i5377 = data
  i5376.m_Mode = i5377[0]
  i5376.m_WrapAround = !!i5377[1]
  request.r(i5377[2], i5377[3], 0, i5376, 'm_SelectOnUp')
  request.r(i5377[4], i5377[5], 0, i5376, 'm_SelectOnDown')
  request.r(i5377[6], i5377[7], 0, i5376, 'm_SelectOnLeft')
  request.r(i5377[8], i5377[9], 0, i5376, 'm_SelectOnRight')
  return i5376
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i5378 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i5379 = data
  i5378.m_NormalColor = new pc.Color(i5379[0], i5379[1], i5379[2], i5379[3])
  i5378.m_HighlightedColor = new pc.Color(i5379[4], i5379[5], i5379[6], i5379[7])
  i5378.m_PressedColor = new pc.Color(i5379[8], i5379[9], i5379[10], i5379[11])
  i5378.m_SelectedColor = new pc.Color(i5379[12], i5379[13], i5379[14], i5379[15])
  i5378.m_DisabledColor = new pc.Color(i5379[16], i5379[17], i5379[18], i5379[19])
  i5378.m_ColorMultiplier = i5379[20]
  i5378.m_FadeDuration = i5379[21]
  return i5378
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i5380 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i5381 = data
  request.r(i5381[0], i5381[1], 0, i5380, 'm_HighlightedSprite')
  request.r(i5381[2], i5381[3], 0, i5380, 'm_PressedSprite')
  request.r(i5381[4], i5381[5], 0, i5380, 'm_SelectedSprite')
  request.r(i5381[6], i5381[7], 0, i5380, 'm_DisabledSprite')
  return i5380
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i5382 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i5383 = data
  i5382.m_NormalTrigger = i5383[0]
  i5382.m_HighlightedTrigger = i5383[1]
  i5382.m_PressedTrigger = i5383[2]
  i5382.m_SelectedTrigger = i5383[3]
  i5382.m_DisabledTrigger = i5383[4]
  return i5382
}

Deserializers["HideButton"] = function (request, data, root) {
  var i5384 = root || request.c( 'HideButton' )
  var i5385 = data
  return i5384
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i5386 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i5387 = data
  request.r(i5387[0], i5387[1], 0, i5386, 'm_ObjectArgument')
  i5386.m_ObjectArgumentAssemblyTypeName = i5387[2]
  i5386.m_IntArgument = i5387[3]
  i5386.m_FloatArgument = i5387[4]
  i5386.m_StringArgument = i5387[5]
  i5386.m_BoolArgument = !!i5387[6]
  return i5386
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i5388 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i5389 = data
  i5388.m_hasFontAssetChanged = !!i5389[0]
  request.r(i5389[1], i5389[2], 0, i5388, 'm_baseMaterial')
  i5388.m_maskOffset = new pc.Vec4( i5389[3], i5389[4], i5389[5], i5389[6] )
  i5388.m_text = i5389[7]
  i5388.m_isRightToLeft = !!i5389[8]
  request.r(i5389[9], i5389[10], 0, i5388, 'm_fontAsset')
  request.r(i5389[11], i5389[12], 0, i5388, 'm_sharedMaterial')
  var i5391 = i5389[13]
  var i5390 = []
  for(var i = 0; i < i5391.length; i += 2) {
  request.r(i5391[i + 0], i5391[i + 1], 2, i5390, '')
  }
  i5388.m_fontSharedMaterials = i5390
  request.r(i5389[14], i5389[15], 0, i5388, 'm_fontMaterial')
  var i5393 = i5389[16]
  var i5392 = []
  for(var i = 0; i < i5393.length; i += 2) {
  request.r(i5393[i + 0], i5393[i + 1], 2, i5392, '')
  }
  i5388.m_fontMaterials = i5392
  i5388.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5389[17], i5389[18], i5389[19], i5389[20])
  i5388.m_fontColor = new pc.Color(i5389[21], i5389[22], i5389[23], i5389[24])
  i5388.m_enableVertexGradient = !!i5389[25]
  i5388.m_colorMode = i5389[26]
  i5388.m_fontColorGradient = request.d('TMPro.VertexGradient', i5389[27], i5388.m_fontColorGradient)
  request.r(i5389[28], i5389[29], 0, i5388, 'm_fontColorGradientPreset')
  request.r(i5389[30], i5389[31], 0, i5388, 'm_spriteAsset')
  i5388.m_tintAllSprites = !!i5389[32]
  request.r(i5389[33], i5389[34], 0, i5388, 'm_StyleSheet')
  i5388.m_TextStyleHashCode = i5389[35]
  i5388.m_overrideHtmlColors = !!i5389[36]
  i5388.m_faceColor = UnityEngine.Color32.ConstructColor(i5389[37], i5389[38], i5389[39], i5389[40])
  i5388.m_fontSize = i5389[41]
  i5388.m_fontSizeBase = i5389[42]
  i5388.m_fontWeight = i5389[43]
  i5388.m_enableAutoSizing = !!i5389[44]
  i5388.m_fontSizeMin = i5389[45]
  i5388.m_fontSizeMax = i5389[46]
  i5388.m_fontStyle = i5389[47]
  i5388.m_HorizontalAlignment = i5389[48]
  i5388.m_VerticalAlignment = i5389[49]
  i5388.m_textAlignment = i5389[50]
  i5388.m_characterSpacing = i5389[51]
  i5388.m_characterHorizontalScale = i5389[52]
  i5388.m_wordSpacing = i5389[53]
  i5388.m_lineSpacing = i5389[54]
  i5388.m_lineSpacingMax = i5389[55]
  i5388.m_paragraphSpacing = i5389[56]
  i5388.m_charWidthMaxAdj = i5389[57]
  i5388.m_TextWrappingMode = i5389[58]
  i5388.m_wordWrappingRatios = i5389[59]
  i5388.m_overflowMode = i5389[60]
  request.r(i5389[61], i5389[62], 0, i5388, 'm_linkedTextComponent')
  request.r(i5389[63], i5389[64], 0, i5388, 'parentLinkedComponent')
  i5388.m_enableKerning = !!i5389[65]
  var i5395 = i5389[66]
  var i5394 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i5395.length; i += 1) {
    i5394.add(i5395[i + 0]);
  }
  i5388.m_ActiveFontFeatures = i5394
  i5388.m_enableExtraPadding = !!i5389[67]
  i5388.checkPaddingRequired = !!i5389[68]
  i5388.m_isRichText = !!i5389[69]
  i5388.m_parseCtrlCharacters = !!i5389[70]
  i5388.m_isOrthographic = !!i5389[71]
  i5388.m_isCullingEnabled = !!i5389[72]
  i5388.m_horizontalMapping = i5389[73]
  i5388.m_verticalMapping = i5389[74]
  i5388.m_uvLineOffset = i5389[75]
  i5388.m_geometrySortingOrder = i5389[76]
  i5388.m_IsTextObjectScaleStatic = !!i5389[77]
  i5388.m_VertexBufferAutoSizeReduction = !!i5389[78]
  i5388.m_useMaxVisibleDescender = !!i5389[79]
  i5388.m_pageToDisplay = i5389[80]
  i5388.m_margin = new pc.Vec4( i5389[81], i5389[82], i5389[83], i5389[84] )
  i5388.m_isUsingLegacyAnimationComponent = !!i5389[85]
  i5388.m_isVolumetricText = !!i5389[86]
  request.r(i5389[87], i5389[88], 0, i5388, 'm_Material')
  i5388.m_EmojiFallbackSupport = !!i5389[89]
  i5388.m_Maskable = !!i5389[90]
  i5388.m_Color = new pc.Color(i5389[91], i5389[92], i5389[93], i5389[94])
  i5388.m_RaycastTarget = !!i5389[95]
  i5388.m_RaycastPadding = new pc.Vec4( i5389[96], i5389[97], i5389[98], i5389[99] )
  return i5388
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i5396 = root || request.c( 'TMPro.VertexGradient' )
  var i5397 = data
  i5396.topLeft = new pc.Color(i5397[0], i5397[1], i5397[2], i5397[3])
  i5396.topRight = new pc.Color(i5397[4], i5397[5], i5397[6], i5397[7])
  i5396.bottomLeft = new pc.Color(i5397[8], i5397[9], i5397[10], i5397[11])
  i5396.bottomRight = new pc.Color(i5397[12], i5397[13], i5397[14], i5397[15])
  return i5396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i5400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i5401 = data
  i5400.name = i5401[0]
  i5400.index = i5401[1]
  i5400.startup = !!i5401[2]
  return i5400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i5402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i5403 = data
  i5402.aspect = i5403[0]
  i5402.orthographic = !!i5403[1]
  i5402.orthographicSize = i5403[2]
  i5402.backgroundColor = new pc.Color(i5403[3], i5403[4], i5403[5], i5403[6])
  i5402.nearClipPlane = i5403[7]
  i5402.farClipPlane = i5403[8]
  i5402.fieldOfView = i5403[9]
  i5402.depth = i5403[10]
  i5402.clearFlags = i5403[11]
  i5402.cullingMask = i5403[12]
  i5402.rect = i5403[13]
  request.r(i5403[14], i5403[15], 0, i5402, 'targetTexture')
  i5402.usePhysicalProperties = !!i5403[16]
  i5402.focalLength = i5403[17]
  i5402.sensorSize = new pc.Vec2( i5403[18], i5403[19] )
  i5402.lensShift = new pc.Vec2( i5403[20], i5403[21] )
  i5402.gateFit = i5403[22]
  i5402.commandBufferCount = i5403[23]
  i5402.cameraType = i5403[24]
  i5402.enabled = !!i5403[25]
  return i5402
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i5404 = root || request.c( 'ScreenDeltaInputSystem' )
  var i5405 = data
  return i5404
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i5406 = root || request.c( 'MonsterProgressBar' )
  var i5407 = data
  i5406.countSceneMonsters = !!i5407[0]
  i5406.startFound = i5407[1]
  i5406.total = i5407[2]
  request.r(i5407[3], i5407[4], 0, i5406, 'fill')
  request.r(i5407[5], i5407[6], 0, i5406, 'countText')
  request.r(i5407[7], i5407[8], 0, i5406, 'icon')
  i5406.fillSpeed = i5407[9]
  return i5406
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i5408 = root || request.c( 'UnityEngine.UI.Mask' )
  var i5409 = data
  i5408.m_ShowMaskGraphic = !!i5409[0]
  return i5408
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i5410 = root || request.c( 'StoryTextView' )
  var i5411 = data
  request.r(i5411[0], i5411[1], 0, i5410, 'label')
  i5410.popDuration = i5411[2]
  i5410.pulseAmount = i5411[3]
  i5410.pulseSpeed = i5411[4]
  i5410.fadeDuration = i5411[5]
  return i5410
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i5412 = root || request.c( 'UnityEngine.UI.Button' )
  var i5413 = data
  i5412.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5413[0], i5412.m_OnClick)
  i5412.m_Navigation = request.d('UnityEngine.UI.Navigation', i5413[1], i5412.m_Navigation)
  i5412.m_Transition = i5413[2]
  i5412.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5413[3], i5412.m_Colors)
  i5412.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5413[4], i5412.m_SpriteState)
  i5412.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5413[5], i5412.m_AnimationTriggers)
  i5412.m_Interactable = !!i5413[6]
  request.r(i5413[7], i5413[8], 0, i5412, 'm_TargetGraphic')
  return i5412
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i5414 = root || request.c( 'JumpButton' )
  var i5415 = data
  request.r(i5415[0], i5415[1], 0, i5414, 'character')
  return i5414
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i5416 = root || request.c( 'PlayableJoystick' )
  var i5417 = data
  i5416.handleRange = i5417[0]
  i5416.deadZone = i5417[1]
  i5416.floating = !!i5417[2]
  request.r(i5417[3], i5417[4], 0, i5416, 'background')
  request.r(i5417[5], i5417[6], 0, i5416, 'knob')
  return i5416
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i5418 = root || request.c( 'FMCharacter' )
  var i5419 = data
  request.r(i5419[0], i5419[1], 0, i5418, 'planetTransform')
  request.r(i5419[2], i5419[3], 0, i5418, 'animator')
  request.r(i5419[4], i5419[5], 0, i5418, 'joystick')
  i5418._rotationRate = i5419[6]
  i5418._maxWalkSpeed = i5419[7]
  i5418._maxAcceleration = i5419[8]
  i5418._brakingDecelerationWalking = i5419[9]
  i5418._airControl = i5419[10]
  i5418._jumpImpulse = i5419[11]
  i5418._gravity = new pc.Vec3( i5419[12], i5419[13], i5419[14] )
  i5418._gravityScale = i5419[15]
  request.r(i5419[16], i5419[17], 0, i5418, '_camera')
  i5418.jumpSound = request.d('FMAudio', i5419[18], i5418.jumpSound)
  i5418.stepHeight = i5419[19]
  return i5418
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i5420 = root || request.c( 'FM3rdInput' )
  var i5421 = data
  request.r(i5421[0], i5421[1], 0, i5420, 'followTarget')
  i5420.followDistance = i5421[2]
  i5420.followMinDistance = i5421[3]
  i5420.followMaxDistance = i5421[4]
  i5420.maxPitch = i5421[5]
  i5420.minPitch = i5421[6]
  i5420.invertLook = !!i5421[7]
  i5420.lookSensitivity = new pc.Vec2( i5421[8], i5421[9] )
  request.r(i5421[10], i5421[11], 0, i5420, 'planetTransform')
  i5420.cameraDistance = i5421[12]
  i5420.cameraRadius = i5421[13]
  i5420.cameraReturnSpeed = i5421[14]
  request.r(i5421[15], i5421[16], 0, i5420, 'cam')
  request.r(i5421[17], i5421[18], 0, i5420, 'lookArea')
  i5420.extraRoll = i5421[19]
  i5420.autoReturnDelay = i5421[20]
  i5420.autoReturnSpeed = i5421[21]
  i5420.defaultPitch = i5421[22]
  i5420.enableAutoReturn = !!i5421[23]
  i5420.forwardSpeedMultiplier = i5421[24]
  i5420.backwardSpeedMultiplier = i5421[25]
  return i5420
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i5422 = root || request.c( 'FindMonsterPlayerControl' )
  var i5423 = data
  request.r(i5423[0], i5423[1], 0, i5422, 'playerSO')
  request.r(i5423[2], i5423[3], 0, i5422, 'playerBase')
  request.r(i5423[4], i5423[5], 0, i5422, 'morphRoot')
  request.r(i5423[6], i5423[7], 0, i5422, 'poopFx')
  request.r(i5423[8], i5423[9], 0, i5422, 'poopRoot')
  request.r(i5423[10], i5423[11], 0, i5422, 'trailSpeed')
  i5422.popSound = request.d('FMAudio', i5423[12], i5422.popSound)
  i5422.respawnBelowY = i5423[13]
  return i5422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i5424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i5425 = data
  i5424.enabled = !!i5425[0]
  i5424.center = new pc.Vec3( i5425[1], i5425[2], i5425[3] )
  i5424.radius = i5425[4]
  i5424.height = i5425[5]
  i5424.minMoveDistance = i5425[6]
  i5424.skinWidth = i5425[7]
  i5424.enableOverlapRecovery = !!i5425[8]
  return i5424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i5426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i5427 = data
  request.r(i5427[0], i5427[1], 0, i5426, 'sharedMesh')
  var i5429 = i5427[2]
  var i5428 = []
  for(var i = 0; i < i5429.length; i += 2) {
  request.r(i5429[i + 0], i5429[i + 1], 2, i5428, '')
  }
  i5426.bones = i5428
  i5426.updateWhenOffscreen = !!i5427[3]
  i5426.localBounds = i5427[4]
  request.r(i5427[5], i5427[6], 0, i5426, 'rootBone')
  var i5431 = i5427[7]
  var i5430 = []
  for(var i = 0; i < i5431.length; i += 1) {
    i5430.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i5431[i + 0]) );
  }
  i5426.blendShapesWeights = i5430
  i5426.enabled = !!i5427[8]
  request.r(i5427[9], i5427[10], 0, i5426, 'sharedMaterial')
  var i5433 = i5427[11]
  var i5432 = []
  for(var i = 0; i < i5433.length; i += 2) {
  request.r(i5433[i + 0], i5433[i + 1], 2, i5432, '')
  }
  i5426.sharedMaterials = i5432
  i5426.receiveShadows = !!i5427[12]
  i5426.shadowCastingMode = i5427[13]
  i5426.sortingLayerID = i5427[14]
  i5426.sortingOrder = i5427[15]
  i5426.lightmapIndex = i5427[16]
  i5426.lightmapSceneIndex = i5427[17]
  i5426.lightmapScaleOffset = new pc.Vec4( i5427[18], i5427[19], i5427[20], i5427[21] )
  i5426.lightProbeUsage = i5427[22]
  i5426.reflectionProbeUsage = i5427[23]
  return i5426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i5436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i5437 = data
  i5436.weight = i5437[0]
  return i5436
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i5438 = root || request.c( 'CharacterFootstep' )
  var i5439 = data
  request.r(i5439[0], i5439[1], 0, i5438, 'ecmCharacter')
  i5438.audioSource = request.d('FMAudio', i5439[2], i5438.audioSource)
  i5438.speed = i5439[3]
  return i5438
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i5440 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i5441 = data
  request.r(i5441[0], i5441[1], 0, i5440, 'm_FirstSelected')
  i5440.m_sendNavigationEvents = !!i5441[2]
  i5440.m_DragThreshold = i5441[3]
  return i5440
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i5442 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i5443 = data
  i5442.m_HorizontalAxis = i5443[0]
  i5442.m_VerticalAxis = i5443[1]
  i5442.m_SubmitButton = i5443[2]
  i5442.m_CancelButton = i5443[3]
  i5442.m_InputActionsPerSecond = i5443[4]
  i5442.m_RepeatDelay = i5443[5]
  i5442.m_ForceModuleActive = !!i5443[6]
  i5442.m_SendPointerHoverToParent = !!i5443[7]
  return i5442
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i5444 = root || request.c( 'PlayableAudio' )
  var i5445 = data
  request.r(i5445[0], i5445[1], 0, i5444, 'source')
  request.r(i5445[2], i5445[3], 0, i5444, 'buttonClick')
  return i5444
}

Deserializers["LunaController"] = function (request, data, root) {
  var i5446 = root || request.c( 'LunaController' )
  var i5447 = data
  i5446.LimitTimePlay = !!i5447[0]
  i5446.TimePlay = i5447[1]
  i5446.TypeMorph1 = i5447[2]
  i5446.TypeMorph2 = i5447[3]
  i5446.LimitClick = !!i5447[4]
  i5446.MaxClick = i5447[5]
  request.r(i5447[6], i5447[7], 0, i5446, 'BGM')
  request.r(i5447[8], i5447[9], 0, i5446, 'musicSource')
  i5446.musicVolume = i5447[10]
  var i5449 = i5447[11]
  var i5448 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i5449.length; i += 2) {
  request.r(i5449[i + 0], i5449[i + 1], 1, i5448, '')
  }
  i5446.CTA = i5448
  request.r(i5447[12], i5447[13], 0, i5446, 'endCard')
  request.r(i5447[14], i5447[15], 0, i5446, 'clickLimitCard')
  return i5446
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i5452 = root || request.c( 'PointerHand' )
  var i5453 = data
  request.r(i5453[0], i5453[1], 0, i5452, 'pivot')
  request.r(i5453[2], i5453[3], 0, i5452, 'visual')
  request.r(i5453[4], i5453[5], 0, i5452, 'ripple')
  i5452.height = i5453[6]
  i5452.fingerDirection = new pc.Vec2( i5453[7], i5453[8] )
  i5452.cycle = i5453[9]
  i5452.pause = i5453[10]
  i5452.liftDistance = i5453[11]
  i5452.rippleScale = i5453[12]
  i5452.appearDuration = i5453[13]
  return i5452
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i5454 = root || request.c( 'ShineBurst' )
  var i5455 = data
  request.r(i5455[0], i5455[1], 0, i5454, 'sprite')
  i5454.duration = i5455[2]
  i5454.startScale = i5455[3]
  i5454.endScale = i5455[4]
  return i5454
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i5456 = root || request.c( 'ScreenTransition' )
  var i5457 = data
  request.r(i5457[0], i5457[1], 0, i5456, 'overlay')
  request.r(i5457[2], i5457[3], 0, i5456, 'glow')
  request.r(i5457[4], i5457[5], 0, i5456, 'swirl')
  request.r(i5457[6], i5457[7], 0, i5456, 'swirlInner')
  request.r(i5457[8], i5457[9], 0, i5456, 'flash')
  var i5459 = i5457[10]
  var i5458 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i5459.length; i += 2) {
  request.r(i5459[i + 0], i5459[i + 1], 1, i5458, '')
  }
  i5456.sparkles = i5458
  request.r(i5457[11], i5457[12], 0, i5456, 'vortex')
  var i5461 = i5457[13]
  var i5460 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i5461.length; i += 2) {
  request.r(i5461[i + 0], i5461[i + 1], 1, i5460, '')
  }
  i5456.vortexArms = i5460
  i5456.coverDuration = i5457[14]
  i5456.holdDuration = i5457[15]
  i5456.revealDuration = i5457[16]
  i5456.swirlSpeed = i5457[17]
  i5456.swirlMaxScale = i5457[18]
  i5456.sparkleRadius = i5457[19]
  i5456.sparkleInnerRadius = i5457[20]
  i5456.overlayPulseColor = new pc.Color(i5457[21], i5457[22], i5457[23], i5457[24])
  i5456.vortexSpeed = i5457[25]
  i5456.sparkleSpin = i5457[26]
  request.r(i5457[27], i5457[28], 0, i5456, 'warpCamera')
  i5456.warpFov = i5457[29]
  request.r(i5457[30], i5457[31], 0, i5456, 'cameraRig')
  i5456.rollDegrees = i5457[32]
  return i5456
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i5464 = root || request.c( 'MorphHuntStory' )
  var i5465 = data
  request.r(i5465[0], i5465[1], 0, i5464, 'player')
  request.r(i5465[2], i5465[3], 0, i5464, 'look')
  var i5467 = i5465[4]
  var i5466 = []
  for(var i = 0; i < i5467.length; i += 2) {
  request.r(i5467[i + 0], i5467[i + 1], 2, i5466, '')
  }
  i5464.morphs = i5466
  request.r(i5465[5], i5465[6], 0, i5464, 'luna')
  var i5469 = i5465[7]
  var i5468 = []
  for(var i = 0; i < i5469.length; i += 2) {
  request.r(i5469[i + 0], i5469[i + 1], 2, i5468, '')
  }
  i5464.morphOptions = i5468
  var i5471 = i5465[8]
  var i5470 = []
  for(var i = 0; i < i5471.length; i += 2) {
  request.r(i5471[i + 0], i5471[i + 1], 2, i5470, '')
  }
  i5464.morphViews = i5470
  var i5473 = i5465[9]
  var i5472 = []
  for(var i = 0; i < i5473.length; i += 2) {
  request.r(i5473[i + 0], i5473[i + 1], 2, i5472, '')
  }
  i5464.finalIcons = i5472
  request.r(i5465[10], i5465[11], 0, i5464, 'startLookAt')
  i5464.startPitch = i5465[12]
  request.r(i5465[13], i5465[14], 0, i5464, 'hand')
  i5464.handOffset = new pc.Vec3( i5465[15], i5465[16], i5465[17] )
  request.r(i5465[18], i5465[19], 0, i5464, 'storyText')
  request.r(i5465[20], i5465[21], 0, i5464, 'unlockText')
  request.r(i5465[22], i5465[23], 0, i5464, 'shine')
  request.r(i5465[24], i5465[25], 0, i5464, 'finalPanel')
  request.r(i5465[26], i5465[27], 0, i5464, 'snow')
  i5464.introText = i5465[28]
  i5464.unlockedFormat = i5465[29]
  i5464.oneMoreText = i5465[30]
  i5464.introDelay = i5465[31]
  i5464.handHideDistance = i5465[32]
  i5464.cameraTurnDuration = i5465[33]
  i5464.finalDuration = i5465[34]
  return i5464
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i5480 = root || request.c( 'PlayableFrame' )
  var i5481 = data
  request.r(i5481[0], i5481[1], 0, i5480, 'popRoot')
  i5480.popDuration = i5481[2]
  return i5480
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i5482 = root || request.c( 'ControlsTutorial' )
  var i5483 = data
  request.r(i5483[0], i5483[1], 0, i5482, 'player')
  request.r(i5483[2], i5483[3], 0, i5482, 'look')
  request.r(i5483[4], i5483[5], 0, i5482, 'hand')
  request.r(i5483[6], i5483[7], 0, i5482, 'text')
  request.r(i5483[8], i5483[9], 0, i5482, 'viewFrom')
  request.r(i5483[10], i5483[11], 0, i5482, 'viewTo')
  request.r(i5483[12], i5483[13], 0, i5482, 'joystickRing')
  request.r(i5483[14], i5483[15], 0, i5482, 'jumpButton')
  i5482.viewText = i5483[16]
  i5482.moveText = i5483[17]
  i5482.jumpText = i5483[18]
  i5482.lookDegrees = i5483[19]
  i5482.moveDistance = i5483[20]
  i5482.jumps = i5483[21]
  i5482.jumpStep = !!i5483[22]
  i5482.startDelay = i5483[23]
  i5482.stepGap = i5483[24]
  i5482.swipeDuration = i5483[25]
  i5482.joystickSwipe = i5483[26]
  return i5482
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i5484 = root || request.c( 'HiddenMonster' )
  var i5485 = data
  request.r(i5485[0], i5485[1], 0, i5484, 'checkMark')
  request.r(i5485[2], i5485[3], 0, i5484, 'claimFx')
  return i5484
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i5486 = root || request.c( 'BarrelFailWatcher' )
  var i5487 = data
  request.r(i5487[0], i5487[1], 0, i5486, 'player')
  request.r(i5487[2], i5487[3], 0, i5486, 'target')
  i5486.zoneCenter = new pc.Vec3( i5487[4], i5487[5], i5487[6] )
  i5486.zoneSize = new pc.Vec3( i5487[7], i5487[8], i5487[9] )
  i5486.floorY = i5487[10]
  i5486.floorTolerance = i5487[11]
  i5486.minRise = i5487[12]
  request.r(i5487[13], i5487[14], 0, i5486, 'failText')
  i5486.message = i5487[15]
  i5486.showDuration = i5487[16]
  i5486.failSound = request.d('FMAudio', i5487[17], i5486.failSound)
  return i5486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i5488 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i5489 = data
  i5488.ambientIntensity = i5489[0]
  i5488.reflectionIntensity = i5489[1]
  i5488.ambientMode = i5489[2]
  i5488.ambientLight = new pc.Color(i5489[3], i5489[4], i5489[5], i5489[6])
  i5488.ambientSkyColor = new pc.Color(i5489[7], i5489[8], i5489[9], i5489[10])
  i5488.ambientGroundColor = new pc.Color(i5489[11], i5489[12], i5489[13], i5489[14])
  i5488.ambientEquatorColor = new pc.Color(i5489[15], i5489[16], i5489[17], i5489[18])
  i5488.fogColor = new pc.Color(i5489[19], i5489[20], i5489[21], i5489[22])
  i5488.fogEndDistance = i5489[23]
  i5488.fogStartDistance = i5489[24]
  i5488.fogDensity = i5489[25]
  i5488.fog = !!i5489[26]
  request.r(i5489[27], i5489[28], 0, i5488, 'skybox')
  i5488.fogMode = i5489[29]
  var i5491 = i5489[30]
  var i5490 = []
  for(var i = 0; i < i5491.length; i += 1) {
    i5490.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i5491[i + 0]) );
  }
  i5488.lightmaps = i5490
  i5488.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i5489[31], i5488.lightProbes)
  i5488.lightmapsMode = i5489[32]
  i5488.mixedBakeMode = i5489[33]
  i5488.environmentLightingMode = i5489[34]
  i5488.ambientProbe = new pc.SphericalHarmonicsL2(i5489[35])
  request.r(i5489[36], i5489[37], 0, i5488, 'customReflection')
  request.r(i5489[38], i5489[39], 0, i5488, 'defaultReflection')
  i5488.defaultReflectionMode = i5489[40]
  i5488.defaultReflectionResolution = i5489[41]
  i5488.sunLightObjectId = i5489[42]
  i5488.pixelLightCount = i5489[43]
  i5488.defaultReflectionHDR = !!i5489[44]
  i5488.hasLightDataAsset = !!i5489[45]
  i5488.hasManualGenerate = !!i5489[46]
  return i5488
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i5494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i5495 = data
  request.r(i5495[0], i5495[1], 0, i5494, 'lightmapColor')
  request.r(i5495[2], i5495[3], 0, i5494, 'lightmapDirection')
  request.r(i5495[4], i5495[5], 0, i5494, 'shadowMask')
  return i5494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i5496 = root || new UnityEngine.LightProbes()
  var i5497 = data
  return i5496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i5502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i5503 = data
  var i5505 = i5503[0]
  var i5504 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i5505.length; i += 1) {
    i5504.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i5505[i + 0]));
  }
  i5502.ShaderCompilationErrors = i5504
  i5502.name = i5503[1]
  i5502.guid = i5503[2]
  var i5507 = i5503[3]
  var i5506 = []
  for(var i = 0; i < i5507.length; i += 1) {
    i5506.push( i5507[i + 0] );
  }
  i5502.shaderDefinedKeywords = i5506
  var i5509 = i5503[4]
  var i5508 = []
  for(var i = 0; i < i5509.length; i += 1) {
    i5508.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i5509[i + 0]) );
  }
  i5502.passes = i5508
  var i5511 = i5503[5]
  var i5510 = []
  for(var i = 0; i < i5511.length; i += 1) {
    i5510.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i5511[i + 0]) );
  }
  i5502.usePasses = i5510
  var i5513 = i5503[6]
  var i5512 = []
  for(var i = 0; i < i5513.length; i += 1) {
    i5512.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i5513[i + 0]) );
  }
  i5502.defaultParameterValues = i5512
  request.r(i5503[7], i5503[8], 0, i5502, 'unityFallbackShader')
  i5502.readDepth = !!i5503[9]
  i5502.hasDepthOnlyPass = !!i5503[10]
  i5502.isCreatedByShaderGraph = !!i5503[11]
  i5502.disableBatching = !!i5503[12]
  i5502.compiled = !!i5503[13]
  return i5502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i5516 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i5517 = data
  i5516.shaderName = i5517[0]
  i5516.errorMessage = i5517[1]
  return i5516
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i5522 = root || new pc.UnityShaderPass()
  var i5523 = data
  i5522.id = i5523[0]
  i5522.subShaderIndex = i5523[1]
  i5522.name = i5523[2]
  i5522.passType = i5523[3]
  i5522.grabPassTextureName = i5523[4]
  i5522.usePass = !!i5523[5]
  i5522.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[6], i5522.zTest)
  i5522.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[7], i5522.zWrite)
  i5522.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[8], i5522.culling)
  i5522.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5523[9], i5522.blending)
  i5522.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5523[10], i5522.alphaBlending)
  i5522.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[11], i5522.colorWriteMask)
  i5522.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[12], i5522.offsetUnits)
  i5522.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[13], i5522.offsetFactor)
  i5522.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[14], i5522.stencilRef)
  i5522.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[15], i5522.stencilReadMask)
  i5522.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5523[16], i5522.stencilWriteMask)
  i5522.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5523[17], i5522.stencilOp)
  i5522.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5523[18], i5522.stencilOpFront)
  i5522.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5523[19], i5522.stencilOpBack)
  var i5525 = i5523[20]
  var i5524 = []
  for(var i = 0; i < i5525.length; i += 1) {
    i5524.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i5525[i + 0]) );
  }
  i5522.tags = i5524
  var i5527 = i5523[21]
  var i5526 = []
  for(var i = 0; i < i5527.length; i += 1) {
    i5526.push( i5527[i + 0] );
  }
  i5522.passDefinedKeywords = i5526
  var i5529 = i5523[22]
  var i5528 = []
  for(var i = 0; i < i5529.length; i += 1) {
    i5528.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i5529[i + 0]) );
  }
  i5522.passDefinedKeywordGroups = i5528
  var i5531 = i5523[23]
  var i5530 = []
  for(var i = 0; i < i5531.length; i += 1) {
    i5530.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5531[i + 0]) );
  }
  i5522.variants = i5530
  var i5533 = i5523[24]
  var i5532 = []
  for(var i = 0; i < i5533.length; i += 1) {
    i5532.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5533[i + 0]) );
  }
  i5522.excludedVariants = i5532
  i5522.hasDepthReader = !!i5523[25]
  return i5522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i5534 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i5535 = data
  i5534.val = i5535[0]
  i5534.name = i5535[1]
  return i5534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i5536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i5537 = data
  i5536.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5537[0], i5536.src)
  i5536.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5537[1], i5536.dst)
  i5536.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5537[2], i5536.op)
  return i5536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i5538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i5539 = data
  i5538.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5539[0], i5538.pass)
  i5538.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5539[1], i5538.fail)
  i5538.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5539[2], i5538.zFail)
  i5538.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5539[3], i5538.comp)
  return i5538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i5542 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i5543 = data
  i5542.name = i5543[0]
  i5542.value = i5543[1]
  return i5542
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i5546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i5547 = data
  var i5549 = i5547[0]
  var i5548 = []
  for(var i = 0; i < i5549.length; i += 1) {
    i5548.push( i5549[i + 0] );
  }
  i5546.keywords = i5548
  i5546.hasDiscard = !!i5547[1]
  return i5546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i5552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i5553 = data
  i5552.passId = i5553[0]
  i5552.subShaderIndex = i5553[1]
  var i5555 = i5553[2]
  var i5554 = []
  for(var i = 0; i < i5555.length; i += 1) {
    i5554.push( i5555[i + 0] );
  }
  i5552.keywords = i5554
  i5552.vertexProgram = i5553[3]
  i5552.fragmentProgram = i5553[4]
  i5552.exportedForWebGl2 = !!i5553[5]
  i5552.readDepth = !!i5553[6]
  return i5552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i5558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i5559 = data
  request.r(i5559[0], i5559[1], 0, i5558, 'shader')
  i5558.pass = i5559[2]
  return i5558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i5562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i5563 = data
  i5562.name = i5563[0]
  i5562.type = i5563[1]
  i5562.value = new pc.Vec4( i5563[2], i5563[3], i5563[4], i5563[5] )
  i5562.textureValue = i5563[6]
  i5562.shaderPropertyFlag = i5563[7]
  return i5562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i5564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i5565 = data
  i5564.name = i5565[0]
  request.r(i5565[1], i5565[2], 0, i5564, 'texture')
  i5564.aabb = i5565[3]
  i5564.vertices = i5565[4]
  i5564.triangles = i5565[5]
  i5564.textureRect = UnityEngine.Rect.MinMaxRect(i5565[6], i5565[7], i5565[8], i5565[9])
  i5564.packedRect = UnityEngine.Rect.MinMaxRect(i5565[10], i5565[11], i5565[12], i5565[13])
  i5564.border = new pc.Vec4( i5565[14], i5565[15], i5565[16], i5565[17] )
  i5564.transparency = i5565[18]
  i5564.bounds = i5565[19]
  i5564.pixelsPerUnit = i5565[20]
  i5564.textureWidth = i5565[21]
  i5564.textureHeight = i5565[22]
  i5564.nativeSize = new pc.Vec2( i5565[23], i5565[24] )
  i5564.pivot = new pc.Vec2( i5565[25], i5565[26] )
  i5564.textureRectOffset = new pc.Vec2( i5565[27], i5565[28] )
  return i5564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i5566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i5567 = data
  i5566.name = i5567[0]
  return i5566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i5568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i5569 = data
  i5568.name = i5569[0]
  i5568.wrapMode = i5569[1]
  i5568.isLooping = !!i5569[2]
  i5568.length = i5569[3]
  var i5571 = i5569[4]
  var i5570 = []
  for(var i = 0; i < i5571.length; i += 1) {
    i5570.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i5571[i + 0]) );
  }
  i5568.curves = i5570
  var i5573 = i5569[5]
  var i5572 = []
  for(var i = 0; i < i5573.length; i += 1) {
    i5572.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i5573[i + 0]) );
  }
  i5568.events = i5572
  i5568.halfPrecision = !!i5569[6]
  i5568._frameRate = i5569[7]
  i5568.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i5569[8], i5568.localBounds)
  i5568.hasMuscleCurves = !!i5569[9]
  var i5575 = i5569[10]
  var i5574 = []
  for(var i = 0; i < i5575.length; i += 1) {
    i5574.push( i5575[i + 0] );
  }
  i5568.clipMuscleConstant = i5574
  i5568.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i5569[11], i5568.clipBindingConstant)
  return i5568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i5578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i5579 = data
  i5578.path = i5579[0]
  i5578.hash = i5579[1]
  i5578.componentType = i5579[2]
  i5578.property = i5579[3]
  i5578.keys = i5579[4]
  var i5581 = i5579[5]
  var i5580 = []
  for(var i = 0; i < i5581.length; i += 1) {
    i5580.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i5581[i + 0]) );
  }
  i5578.objectReferenceKeys = i5580
  return i5578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i5584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i5585 = data
  i5584.time = i5585[0]
  request.r(i5585[1], i5585[2], 0, i5584, 'value')
  return i5584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i5588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i5589 = data
  i5588.functionName = i5589[0]
  i5588.floatParameter = i5589[1]
  i5588.intParameter = i5589[2]
  i5588.stringParameter = i5589[3]
  request.r(i5589[4], i5589[5], 0, i5588, 'objectReferenceParameter')
  i5588.time = i5589[6]
  return i5588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i5590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i5591 = data
  i5590.center = new pc.Vec3( i5591[0], i5591[1], i5591[2] )
  i5590.extends = new pc.Vec3( i5591[3], i5591[4], i5591[5] )
  return i5590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i5594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i5595 = data
  var i5597 = i5595[0]
  var i5596 = []
  for(var i = 0; i < i5597.length; i += 1) {
    i5596.push( i5597[i + 0] );
  }
  i5594.genericBindings = i5596
  var i5599 = i5595[1]
  var i5598 = []
  for(var i = 0; i < i5599.length; i += 1) {
    i5598.push( i5599[i + 0] );
  }
  i5594.pptrCurveMapping = i5598
  return i5594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i5600 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i5601 = data
  i5600.name = i5601[0]
  var i5603 = i5601[1]
  var i5602 = []
  for(var i = 0; i < i5603.length; i += 1) {
    i5602.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i5603[i + 0]) );
  }
  i5600.layers = i5602
  var i5605 = i5601[2]
  var i5604 = []
  for(var i = 0; i < i5605.length; i += 1) {
    i5604.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i5605[i + 0]) );
  }
  i5600.parameters = i5604
  i5600.animationClips = i5601[3]
  i5600.avatarUnsupported = i5601[4]
  return i5600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i5608 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i5609 = data
  i5608.name = i5609[0]
  i5608.defaultWeight = i5609[1]
  i5608.blendingMode = i5609[2]
  i5608.avatarMask = i5609[3]
  i5608.syncedLayerIndex = i5609[4]
  i5608.syncedLayerAffectsTiming = !!i5609[5]
  i5608.syncedLayers = i5609[6]
  i5608.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5609[7], i5608.stateMachine)
  return i5608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i5610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i5611 = data
  i5610.id = i5611[0]
  i5610.name = i5611[1]
  i5610.path = i5611[2]
  var i5613 = i5611[3]
  var i5612 = []
  for(var i = 0; i < i5613.length; i += 1) {
    i5612.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i5613[i + 0]) );
  }
  i5610.states = i5612
  var i5615 = i5611[4]
  var i5614 = []
  for(var i = 0; i < i5615.length; i += 1) {
    i5614.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5615[i + 0]) );
  }
  i5610.machines = i5614
  var i5617 = i5611[5]
  var i5616 = []
  for(var i = 0; i < i5617.length; i += 1) {
    i5616.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5617[i + 0]) );
  }
  i5610.entryStateTransitions = i5616
  var i5619 = i5611[6]
  var i5618 = []
  for(var i = 0; i < i5619.length; i += 1) {
    i5618.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5619[i + 0]) );
  }
  i5610.exitStateTransitions = i5618
  var i5621 = i5611[7]
  var i5620 = []
  for(var i = 0; i < i5621.length; i += 1) {
    i5620.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5621[i + 0]) );
  }
  i5610.anyStateTransitions = i5620
  i5610.defaultStateId = i5611[8]
  return i5610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i5624 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i5625 = data
  i5624.id = i5625[0]
  i5624.name = i5625[1]
  i5624.cycleOffset = i5625[2]
  i5624.cycleOffsetParameter = i5625[3]
  i5624.cycleOffsetParameterActive = !!i5625[4]
  i5624.mirror = !!i5625[5]
  i5624.mirrorParameter = i5625[6]
  i5624.mirrorParameterActive = !!i5625[7]
  i5624.motionId = i5625[8]
  i5624.nameHash = i5625[9]
  i5624.fullPathHash = i5625[10]
  i5624.speed = i5625[11]
  i5624.speedParameter = i5625[12]
  i5624.speedParameterActive = !!i5625[13]
  i5624.tag = i5625[14]
  i5624.tagHash = i5625[15]
  i5624.writeDefaultValues = !!i5625[16]
  var i5627 = i5625[17]
  var i5626 = []
  for(var i = 0; i < i5627.length; i += 2) {
  request.r(i5627[i + 0], i5627[i + 1], 2, i5626, '')
  }
  i5624.behaviours = i5626
  var i5629 = i5625[18]
  var i5628 = []
  for(var i = 0; i < i5629.length; i += 1) {
    i5628.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5629[i + 0]) );
  }
  i5624.transitions = i5628
  return i5624
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i5634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i5635 = data
  i5634.fullPath = i5635[0]
  i5634.canTransitionToSelf = !!i5635[1]
  i5634.duration = i5635[2]
  i5634.exitTime = i5635[3]
  i5634.hasExitTime = !!i5635[4]
  i5634.hasFixedDuration = !!i5635[5]
  i5634.interruptionSource = i5635[6]
  i5634.offset = i5635[7]
  i5634.orderedInterruption = !!i5635[8]
  i5634.destinationStateId = i5635[9]
  i5634.isExit = !!i5635[10]
  i5634.mute = !!i5635[11]
  i5634.solo = !!i5635[12]
  var i5637 = i5635[13]
  var i5636 = []
  for(var i = 0; i < i5637.length; i += 1) {
    i5636.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5637[i + 0]) );
  }
  i5634.conditions = i5636
  return i5634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i5640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i5641 = data
  i5640.mode = i5641[0]
  i5640.parameter = i5641[1]
  i5640.threshold = i5641[2]
  return i5640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i5646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i5647 = data
  i5646.destinationStateId = i5647[0]
  i5646.isExit = !!i5647[1]
  i5646.mute = !!i5647[2]
  i5646.solo = !!i5647[3]
  var i5649 = i5647[4]
  var i5648 = []
  for(var i = 0; i < i5649.length; i += 1) {
    i5648.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5649[i + 0]) );
  }
  i5646.conditions = i5648
  return i5646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i5652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i5653 = data
  i5652.defaultBool = !!i5653[0]
  i5652.defaultFloat = i5653[1]
  i5652.defaultInt = i5653[2]
  i5652.name = i5653[3]
  i5652.nameHash = i5653[4]
  i5652.type = i5653[5]
  return i5652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i5654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i5655 = data
  i5654.name = i5655[0]
  i5654.bytes64 = i5655[1]
  i5654.data = i5655[2]
  return i5654
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i5656 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i5657 = data
  i5656.normalStyle = i5657[0]
  i5656.normalSpacingOffset = i5657[1]
  i5656.boldStyle = i5657[2]
  i5656.boldSpacing = i5657[3]
  i5656.italicStyle = i5657[4]
  i5656.tabSize = i5657[5]
  request.r(i5657[6], i5657[7], 0, i5656, 'atlas')
  i5656.m_SourceFontFileGUID = i5657[8]
  i5656.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i5657[9], i5656.m_CreationSettings)
  request.r(i5657[10], i5657[11], 0, i5656, 'm_SourceFontFile')
  i5656.m_SourceFontFilePath = i5657[12]
  i5656.m_AtlasPopulationMode = i5657[13]
  i5656.InternalDynamicOS = !!i5657[14]
  var i5659 = i5657[15]
  var i5658 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i5659.length; i += 1) {
    i5658.add(request.d('UnityEngine.TextCore.Glyph', i5659[i + 0]));
  }
  i5656.m_GlyphTable = i5658
  var i5661 = i5657[16]
  var i5660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i5661.length; i += 1) {
    i5660.add(request.d('TMPro.TMP_Character', i5661[i + 0]));
  }
  i5656.m_CharacterTable = i5660
  var i5663 = i5657[17]
  var i5662 = []
  for(var i = 0; i < i5663.length; i += 2) {
  request.r(i5663[i + 0], i5663[i + 1], 2, i5662, '')
  }
  i5656.m_AtlasTextures = i5662
  i5656.m_AtlasTextureIndex = i5657[18]
  i5656.m_IsMultiAtlasTexturesEnabled = !!i5657[19]
  i5656.m_GetFontFeatures = !!i5657[20]
  i5656.m_ClearDynamicDataOnBuild = !!i5657[21]
  i5656.m_AtlasWidth = i5657[22]
  i5656.m_AtlasHeight = i5657[23]
  i5656.m_AtlasPadding = i5657[24]
  i5656.m_AtlasRenderMode = i5657[25]
  var i5665 = i5657[26]
  var i5664 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5665.length; i += 1) {
    i5664.add(request.d('UnityEngine.TextCore.GlyphRect', i5665[i + 0]));
  }
  i5656.m_UsedGlyphRects = i5664
  var i5667 = i5657[27]
  var i5666 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5667.length; i += 1) {
    i5666.add(request.d('UnityEngine.TextCore.GlyphRect', i5667[i + 0]));
  }
  i5656.m_FreeGlyphRects = i5666
  i5656.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i5657[28], i5656.m_FontFeatureTable)
  i5656.m_ShouldReimportFontFeatures = !!i5657[29]
  var i5669 = i5657[30]
  var i5668 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5669.length; i += 2) {
  request.r(i5669[i + 0], i5669[i + 1], 1, i5668, '')
  }
  i5656.m_FallbackFontAssetTable = i5668
  var i5671 = i5657[31]
  var i5670 = []
  for(var i = 0; i < i5671.length; i += 1) {
    i5670.push( request.d('TMPro.TMP_FontWeightPair', i5671[i + 0]) );
  }
  i5656.m_FontWeightTable = i5670
  var i5673 = i5657[32]
  var i5672 = []
  for(var i = 0; i < i5673.length; i += 1) {
    i5672.push( request.d('TMPro.TMP_FontWeightPair', i5673[i + 0]) );
  }
  i5656.fontWeights = i5672
  i5656.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i5657[33], i5656.m_fontInfo)
  var i5675 = i5657[34]
  var i5674 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i5675.length; i += 1) {
    i5674.add(request.d('TMPro.TMP_Glyph', i5675[i + 0]));
  }
  i5656.m_glyphInfoList = i5674
  i5656.m_KerningTable = request.d('TMPro.KerningTable', i5657[35], i5656.m_KerningTable)
  var i5677 = i5657[36]
  var i5676 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5677.length; i += 2) {
  request.r(i5677[i + 0], i5677[i + 1], 1, i5676, '')
  }
  i5656.fallbackFontAssets = i5676
  i5656.m_Version = i5657[37]
  i5656.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5657[38], i5656.m_FaceInfo)
  request.r(i5657[39], i5657[40], 0, i5656, 'm_Material')
  return i5656
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i5678 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i5679 = data
  i5678.sourceFontFileName = i5679[0]
  i5678.sourceFontFileGUID = i5679[1]
  i5678.faceIndex = i5679[2]
  i5678.pointSizeSamplingMode = i5679[3]
  i5678.pointSize = i5679[4]
  i5678.padding = i5679[5]
  i5678.paddingMode = i5679[6]
  i5678.packingMode = i5679[7]
  i5678.atlasWidth = i5679[8]
  i5678.atlasHeight = i5679[9]
  i5678.characterSetSelectionMode = i5679[10]
  i5678.characterSequence = i5679[11]
  i5678.referencedFontAssetGUID = i5679[12]
  i5678.referencedTextAssetGUID = i5679[13]
  i5678.fontStyle = i5679[14]
  i5678.fontStyleModifier = i5679[15]
  i5678.renderMode = i5679[16]
  i5678.includeFontFeatures = !!i5679[17]
  return i5678
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i5682 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i5683 = data
  i5682.m_Index = i5683[0]
  i5682.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5683[1], i5682.m_Metrics)
  i5682.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5683[2], i5682.m_GlyphRect)
  i5682.m_Scale = i5683[3]
  i5682.m_AtlasIndex = i5683[4]
  i5682.m_ClassDefinitionType = i5683[5]
  return i5682
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i5684 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i5685 = data
  i5684.m_Width = i5685[0]
  i5684.m_Height = i5685[1]
  i5684.m_HorizontalBearingX = i5685[2]
  i5684.m_HorizontalBearingY = i5685[3]
  i5684.m_HorizontalAdvance = i5685[4]
  return i5684
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i5686 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i5687 = data
  i5686.m_X = i5687[0]
  i5686.m_Y = i5687[1]
  i5686.m_Width = i5687[2]
  i5686.m_Height = i5687[3]
  return i5686
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i5690 = root || request.c( 'TMPro.TMP_Character' )
  var i5691 = data
  i5690.m_ElementType = i5691[0]
  i5690.m_Unicode = i5691[1]
  i5690.m_GlyphIndex = i5691[2]
  i5690.m_Scale = i5691[3]
  return i5690
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i5696 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i5697 = data
  var i5699 = i5697[0]
  var i5698 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i5699.length; i += 1) {
    i5698.add(request.d('TMPro.MultipleSubstitutionRecord', i5699[i + 0]));
  }
  i5696.m_MultipleSubstitutionRecords = i5698
  var i5701 = i5697[1]
  var i5700 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i5701.length; i += 1) {
    i5700.add(request.d('TMPro.LigatureSubstitutionRecord', i5701[i + 0]));
  }
  i5696.m_LigatureSubstitutionRecords = i5700
  var i5703 = i5697[2]
  var i5702 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i5703.length; i += 1) {
    i5702.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i5703[i + 0]));
  }
  i5696.m_GlyphPairAdjustmentRecords = i5702
  var i5705 = i5697[3]
  var i5704 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i5705.length; i += 1) {
    i5704.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i5705[i + 0]));
  }
  i5696.m_MarkToBaseAdjustmentRecords = i5704
  var i5707 = i5697[4]
  var i5706 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i5707.length; i += 1) {
    i5706.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i5707[i + 0]));
  }
  i5696.m_MarkToMarkAdjustmentRecords = i5706
  return i5696
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i5710 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i5711 = data
  i5710.m_TargetGlyphID = i5711[0]
  i5710.m_SubstituteGlyphIDs = i5711[1]
  return i5710
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i5714 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i5715 = data
  i5714.m_ComponentGlyphIDs = i5715[0]
  i5714.m_LigatureGlyphID = i5715[1]
  return i5714
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i5718 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i5719 = data
  i5718.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i5719[0], i5718.m_FirstAdjustmentRecord)
  i5718.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i5719[1], i5718.m_SecondAdjustmentRecord)
  i5718.m_FeatureLookupFlags = i5719[2]
  return i5718
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i5720 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i5721 = data
  i5720.m_GlyphIndex = i5721[0]
  i5720.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i5721[1], i5720.m_GlyphValueRecord)
  return i5720
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i5722 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i5723 = data
  i5722.m_XPlacement = i5723[0]
  i5722.m_YPlacement = i5723[1]
  i5722.m_XAdvance = i5723[2]
  i5722.m_YAdvance = i5723[3]
  return i5722
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i5726 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i5727 = data
  i5726.m_BaseGlyphID = i5727[0]
  i5726.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i5727[1], i5726.m_BaseGlyphAnchorPoint)
  i5726.m_MarkGlyphID = i5727[2]
  i5726.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i5727[3], i5726.m_MarkPositionAdjustment)
  return i5726
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i5728 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i5729 = data
  i5728.m_XCoordinate = i5729[0]
  i5728.m_YCoordinate = i5729[1]
  return i5728
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i5730 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i5731 = data
  i5730.m_XPositionAdjustment = i5731[0]
  i5730.m_YPositionAdjustment = i5731[1]
  return i5730
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i5734 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i5735 = data
  i5734.m_BaseMarkGlyphID = i5735[0]
  i5734.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i5735[1], i5734.m_BaseMarkGlyphAnchorPoint)
  i5734.m_CombiningMarkGlyphID = i5735[2]
  i5734.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i5735[3], i5734.m_CombiningMarkPositionAdjustment)
  return i5734
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i5740 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i5741 = data
  request.r(i5741[0], i5741[1], 0, i5740, 'regularTypeface')
  request.r(i5741[2], i5741[3], 0, i5740, 'italicTypeface')
  return i5740
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i5742 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i5743 = data
  i5742.Name = i5743[0]
  i5742.PointSize = i5743[1]
  i5742.Scale = i5743[2]
  i5742.CharacterCount = i5743[3]
  i5742.LineHeight = i5743[4]
  i5742.Baseline = i5743[5]
  i5742.Ascender = i5743[6]
  i5742.CapHeight = i5743[7]
  i5742.Descender = i5743[8]
  i5742.CenterLine = i5743[9]
  i5742.SuperscriptOffset = i5743[10]
  i5742.SubscriptOffset = i5743[11]
  i5742.SubSize = i5743[12]
  i5742.Underline = i5743[13]
  i5742.UnderlineThickness = i5743[14]
  i5742.strikethrough = i5743[15]
  i5742.strikethroughThickness = i5743[16]
  i5742.TabWidth = i5743[17]
  i5742.Padding = i5743[18]
  i5742.AtlasWidth = i5743[19]
  i5742.AtlasHeight = i5743[20]
  return i5742
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i5746 = root || request.c( 'TMPro.TMP_Glyph' )
  var i5747 = data
  i5746.id = i5747[0]
  i5746.x = i5747[1]
  i5746.y = i5747[2]
  i5746.width = i5747[3]
  i5746.height = i5747[4]
  i5746.xOffset = i5747[5]
  i5746.yOffset = i5747[6]
  i5746.xAdvance = i5747[7]
  i5746.scale = i5747[8]
  return i5746
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i5748 = root || request.c( 'TMPro.KerningTable' )
  var i5749 = data
  var i5751 = i5749[0]
  var i5750 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i5751.length; i += 1) {
    i5750.add(request.d('TMPro.KerningPair', i5751[i + 0]));
  }
  i5748.kerningPairs = i5750
  return i5748
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i5754 = root || request.c( 'TMPro.KerningPair' )
  var i5755 = data
  i5754.xOffset = i5755[0]
  i5754.m_FirstGlyph = i5755[1]
  i5754.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5755[2], i5754.m_FirstGlyphAdjustments)
  i5754.m_SecondGlyph = i5755[3]
  i5754.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5755[4], i5754.m_SecondGlyphAdjustments)
  i5754.m_IgnoreSpacingAdjustments = !!i5755[5]
  return i5754
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i5756 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i5757 = data
  i5756.m_FaceIndex = i5757[0]
  i5756.m_FamilyName = i5757[1]
  i5756.m_StyleName = i5757[2]
  i5756.m_PointSize = i5757[3]
  i5756.m_Scale = i5757[4]
  i5756.m_UnitsPerEM = i5757[5]
  i5756.m_LineHeight = i5757[6]
  i5756.m_AscentLine = i5757[7]
  i5756.m_CapLine = i5757[8]
  i5756.m_MeanLine = i5757[9]
  i5756.m_Baseline = i5757[10]
  i5756.m_DescentLine = i5757[11]
  i5756.m_SuperscriptOffset = i5757[12]
  i5756.m_SuperscriptSize = i5757[13]
  i5756.m_SubscriptOffset = i5757[14]
  i5756.m_SubscriptSize = i5757[15]
  i5756.m_UnderlineOffset = i5757[16]
  i5756.m_UnderlineThickness = i5757[17]
  i5756.m_StrikethroughOffset = i5757[18]
  i5756.m_StrikethroughThickness = i5757[19]
  i5756.m_TabWidth = i5757[20]
  return i5756
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i5758 = root || request.c( 'PlayerSO' )
  var i5759 = data
  i5758.maxSpeed = i5759[0]
  i5758.jumpImpulse = i5759[1]
  return i5758
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i5760 = root || request.c( 'FindMonsterDatabase' )
  var i5761 = data
  var i5763 = i5761[0]
  var i5762 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i5763.length; i += 2) {
  request.r(i5763[i + 0], i5763[i + 1], 1, i5762, '')
  }
  i5760.database = i5762
  return i5760
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i5766 = root || request.c( 'MonsterSO' )
  var i5767 = data
  i5766.id = i5767[0]
  i5766.displayName = i5767[1]
  request.r(i5767[2], i5767[3], 0, i5766, 'icon')
  request.r(i5767[4], i5767[5], 0, i5766, 'prefab')
  return i5766
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i5768 = root || request.c( 'TMPro.TMP_Settings' )
  var i5769 = data
  i5768.assetVersion = i5769[0]
  i5768.m_TextWrappingMode = i5769[1]
  i5768.m_enableKerning = !!i5769[2]
  var i5771 = i5769[3]
  var i5770 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i5771.length; i += 1) {
    i5770.add(i5771[i + 0]);
  }
  i5768.m_ActiveFontFeatures = i5770
  i5768.m_enableExtraPadding = !!i5769[4]
  i5768.m_enableTintAllSprites = !!i5769[5]
  i5768.m_enableParseEscapeCharacters = !!i5769[6]
  i5768.m_EnableRaycastTarget = !!i5769[7]
  i5768.m_GetFontFeaturesAtRuntime = !!i5769[8]
  i5768.m_missingGlyphCharacter = i5769[9]
  i5768.m_ClearDynamicDataOnBuild = !!i5769[10]
  i5768.m_warningsDisabled = !!i5769[11]
  request.r(i5769[12], i5769[13], 0, i5768, 'm_defaultFontAsset')
  i5768.m_defaultFontAssetPath = i5769[14]
  i5768.m_defaultFontSize = i5769[15]
  i5768.m_defaultAutoSizeMinRatio = i5769[16]
  i5768.m_defaultAutoSizeMaxRatio = i5769[17]
  i5768.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i5769[18], i5769[19] )
  i5768.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i5769[20], i5769[21] )
  i5768.m_autoSizeTextContainer = !!i5769[22]
  i5768.m_IsTextObjectScaleStatic = !!i5769[23]
  var i5773 = i5769[24]
  var i5772 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5773.length; i += 2) {
  request.r(i5773[i + 0], i5773[i + 1], 1, i5772, '')
  }
  i5768.m_fallbackFontAssets = i5772
  i5768.m_matchMaterialPreset = !!i5769[25]
  i5768.m_HideSubTextObjects = !!i5769[26]
  request.r(i5769[27], i5769[28], 0, i5768, 'm_defaultSpriteAsset')
  i5768.m_defaultSpriteAssetPath = i5769[29]
  i5768.m_enableEmojiSupport = !!i5769[30]
  i5768.m_MissingCharacterSpriteUnicode = i5769[31]
  var i5775 = i5769[32]
  var i5774 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i5775.length; i += 2) {
  request.r(i5775[i + 0], i5775[i + 1], 1, i5774, '')
  }
  i5768.m_EmojiFallbackTextAssets = i5774
  i5768.m_defaultColorGradientPresetsPath = i5769[33]
  request.r(i5769[34], i5769[35], 0, i5768, 'm_defaultStyleSheet')
  i5768.m_StyleSheetsResourcePath = i5769[36]
  request.r(i5769[37], i5769[38], 0, i5768, 'm_leadingCharacters')
  request.r(i5769[39], i5769[40], 0, i5768, 'm_followingCharacters')
  i5768.m_UseModernHangulLineBreakingRules = !!i5769[41]
  return i5768
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i5778 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i5779 = data
  request.r(i5779[0], i5779[1], 0, i5778, 'spriteSheet')
  var i5781 = i5779[2]
  var i5780 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i5781.length; i += 1) {
    i5780.add(request.d('TMPro.TMP_Sprite', i5781[i + 0]));
  }
  i5778.spriteInfoList = i5780
  var i5783 = i5779[3]
  var i5782 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i5783.length; i += 2) {
  request.r(i5783[i + 0], i5783[i + 1], 1, i5782, '')
  }
  i5778.fallbackSpriteAssets = i5782
  var i5785 = i5779[4]
  var i5784 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i5785.length; i += 1) {
    i5784.add(request.d('TMPro.TMP_SpriteCharacter', i5785[i + 0]));
  }
  i5778.m_SpriteCharacterTable = i5784
  var i5787 = i5779[5]
  var i5786 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i5787.length; i += 1) {
    i5786.add(request.d('TMPro.TMP_SpriteGlyph', i5787[i + 0]));
  }
  i5778.m_GlyphTable = i5786
  i5778.m_Version = i5779[6]
  i5778.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5779[7], i5778.m_FaceInfo)
  request.r(i5779[8], i5779[9], 0, i5778, 'm_Material')
  return i5778
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i5790 = root || request.c( 'TMPro.TMP_Sprite' )
  var i5791 = data
  i5790.name = i5791[0]
  i5790.hashCode = i5791[1]
  i5790.unicode = i5791[2]
  i5790.pivot = new pc.Vec2( i5791[3], i5791[4] )
  request.r(i5791[5], i5791[6], 0, i5790, 'sprite')
  i5790.id = i5791[7]
  i5790.x = i5791[8]
  i5790.y = i5791[9]
  i5790.width = i5791[10]
  i5790.height = i5791[11]
  i5790.xOffset = i5791[12]
  i5790.yOffset = i5791[13]
  i5790.xAdvance = i5791[14]
  i5790.scale = i5791[15]
  return i5790
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i5796 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i5797 = data
  i5796.m_Name = i5797[0]
  i5796.m_ElementType = i5797[1]
  i5796.m_Unicode = i5797[2]
  i5796.m_GlyphIndex = i5797[3]
  i5796.m_Scale = i5797[4]
  return i5796
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i5800 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i5801 = data
  request.r(i5801[0], i5801[1], 0, i5800, 'sprite')
  i5800.m_Index = i5801[2]
  i5800.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5801[3], i5800.m_Metrics)
  i5800.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5801[4], i5800.m_GlyphRect)
  i5800.m_Scale = i5801[5]
  i5800.m_AtlasIndex = i5801[6]
  i5800.m_ClassDefinitionType = i5801[7]
  return i5800
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i5802 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i5803 = data
  var i5805 = i5803[0]
  var i5804 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i5805.length; i += 1) {
    i5804.add(request.d('TMPro.TMP_Style', i5805[i + 0]));
  }
  i5802.m_StyleList = i5804
  return i5802
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i5808 = root || request.c( 'TMPro.TMP_Style' )
  var i5809 = data
  i5808.m_Name = i5809[0]
  i5808.m_HashCode = i5809[1]
  i5808.m_OpeningDefinition = i5809[2]
  i5808.m_ClosingDefinition = i5809[3]
  i5808.m_OpeningTagArray = i5809[4]
  i5808.m_ClosingTagArray = i5809[5]
  return i5808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i5810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i5811 = data
  var i5813 = i5811[0]
  var i5812 = []
  for(var i = 0; i < i5813.length; i += 1) {
    i5812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i5813[i + 0]) );
  }
  i5810.files = i5812
  i5810.componentToPrefabIds = i5811[1]
  return i5810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i5816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i5817 = data
  i5816.path = i5817[0]
  request.r(i5817[1], i5817[2], 0, i5816, 'unityObject')
  return i5816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i5818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i5819 = data
  var i5821 = i5819[0]
  var i5820 = []
  for(var i = 0; i < i5821.length; i += 1) {
    i5820.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i5821[i + 0]) );
  }
  i5818.scriptsExecutionOrder = i5820
  var i5823 = i5819[1]
  var i5822 = []
  for(var i = 0; i < i5823.length; i += 1) {
    i5822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i5823[i + 0]) );
  }
  i5818.sortingLayers = i5822
  var i5825 = i5819[2]
  var i5824 = []
  for(var i = 0; i < i5825.length; i += 1) {
    i5824.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i5825[i + 0]) );
  }
  i5818.cullingLayers = i5824
  i5818.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i5819[3], i5818.timeSettings)
  i5818.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i5819[4], i5818.physicsSettings)
  i5818.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i5819[5], i5818.physics2DSettings)
  i5818.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5819[6], i5818.qualitySettings)
  i5818.enableRealtimeShadows = !!i5819[7]
  i5818.enableAutoInstancing = !!i5819[8]
  i5818.enableStaticBatching = !!i5819[9]
  i5818.enableDynamicBatching = !!i5819[10]
  i5818.usePreservativeDynamicBatching = !!i5819[11]
  i5818.lightmapEncodingQuality = i5819[12]
  i5818.desiredColorSpace = i5819[13]
  var i5827 = i5819[14]
  var i5826 = []
  for(var i = 0; i < i5827.length; i += 1) {
    i5826.push( i5827[i + 0] );
  }
  i5818.allTags = i5826
  return i5818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i5830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i5831 = data
  i5830.name = i5831[0]
  i5830.value = i5831[1]
  return i5830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i5834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i5835 = data
  i5834.id = i5835[0]
  i5834.name = i5835[1]
  i5834.value = i5835[2]
  return i5834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i5838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i5839 = data
  i5838.id = i5839[0]
  i5838.name = i5839[1]
  return i5838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i5840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i5841 = data
  i5840.fixedDeltaTime = i5841[0]
  i5840.maximumDeltaTime = i5841[1]
  i5840.timeScale = i5841[2]
  i5840.maximumParticleTimestep = i5841[3]
  return i5840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i5842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i5843 = data
  i5842.gravity = new pc.Vec3( i5843[0], i5843[1], i5843[2] )
  i5842.defaultSolverIterations = i5843[3]
  i5842.bounceThreshold = i5843[4]
  i5842.autoSyncTransforms = !!i5843[5]
  i5842.autoSimulation = !!i5843[6]
  var i5845 = i5843[7]
  var i5844 = []
  for(var i = 0; i < i5845.length; i += 1) {
    i5844.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i5845[i + 0]) );
  }
  i5842.collisionMatrix = i5844
  return i5842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i5848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i5849 = data
  i5848.enabled = !!i5849[0]
  i5848.layerId = i5849[1]
  i5848.otherLayerId = i5849[2]
  return i5848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i5850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i5851 = data
  request.r(i5851[0], i5851[1], 0, i5850, 'material')
  i5850.gravity = new pc.Vec2( i5851[2], i5851[3] )
  i5850.positionIterations = i5851[4]
  i5850.velocityIterations = i5851[5]
  i5850.velocityThreshold = i5851[6]
  i5850.maxLinearCorrection = i5851[7]
  i5850.maxAngularCorrection = i5851[8]
  i5850.maxTranslationSpeed = i5851[9]
  i5850.maxRotationSpeed = i5851[10]
  i5850.baumgarteScale = i5851[11]
  i5850.baumgarteTOIScale = i5851[12]
  i5850.timeToSleep = i5851[13]
  i5850.linearSleepTolerance = i5851[14]
  i5850.angularSleepTolerance = i5851[15]
  i5850.defaultContactOffset = i5851[16]
  i5850.autoSimulation = !!i5851[17]
  i5850.queriesHitTriggers = !!i5851[18]
  i5850.queriesStartInColliders = !!i5851[19]
  i5850.callbacksOnDisable = !!i5851[20]
  i5850.reuseCollisionCallbacks = !!i5851[21]
  i5850.autoSyncTransforms = !!i5851[22]
  var i5853 = i5851[23]
  var i5852 = []
  for(var i = 0; i < i5853.length; i += 1) {
    i5852.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i5853[i + 0]) );
  }
  i5850.collisionMatrix = i5852
  return i5850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i5856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i5857 = data
  i5856.enabled = !!i5857[0]
  i5856.layerId = i5857[1]
  i5856.otherLayerId = i5857[2]
  return i5856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i5858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i5859 = data
  var i5861 = i5859[0]
  var i5860 = []
  for(var i = 0; i < i5861.length; i += 1) {
    i5860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5861[i + 0]) );
  }
  i5858.qualityLevels = i5860
  var i5863 = i5859[1]
  var i5862 = []
  for(var i = 0; i < i5863.length; i += 1) {
    i5862.push( i5863[i + 0] );
  }
  i5858.names = i5862
  i5858.shadows = i5859[2]
  i5858.anisotropicFiltering = i5859[3]
  i5858.antiAliasing = i5859[4]
  i5858.lodBias = i5859[5]
  i5858.shadowCascades = i5859[6]
  i5858.shadowDistance = i5859[7]
  i5858.shadowmaskMode = i5859[8]
  i5858.shadowProjection = i5859[9]
  i5858.shadowResolution = i5859[10]
  i5858.softParticles = !!i5859[11]
  i5858.softVegetation = !!i5859[12]
  i5858.activeColorSpace = i5859[13]
  i5858.desiredColorSpace = i5859[14]
  i5858.masterTextureLimit = i5859[15]
  i5858.maxQueuedFrames = i5859[16]
  i5858.particleRaycastBudget = i5859[17]
  i5858.pixelLightCount = i5859[18]
  i5858.realtimeReflectionProbes = !!i5859[19]
  i5858.shadowCascade2Split = i5859[20]
  i5858.shadowCascade4Split = new pc.Vec3( i5859[21], i5859[22], i5859[23] )
  i5858.streamingMipmapsActive = !!i5859[24]
  i5858.vSyncCount = i5859[25]
  i5858.asyncUploadBufferSize = i5859[26]
  i5858.asyncUploadTimeSlice = i5859[27]
  i5858.billboardsFaceCameraPosition = !!i5859[28]
  i5858.shadowNearPlaneOffset = i5859[29]
  i5858.streamingMipmapsMemoryBudget = i5859[30]
  i5858.maximumLODLevel = i5859[31]
  i5858.streamingMipmapsAddAllCameras = !!i5859[32]
  i5858.streamingMipmapsMaxLevelReduction = i5859[33]
  i5858.streamingMipmapsRenderersPerFrame = i5859[34]
  i5858.resolutionScalingFixedDPIFactor = i5859[35]
  i5858.streamingMipmapsMaxFileIORequests = i5859[36]
  i5858.currentQualityLevel = i5859[37]
  return i5858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i5868 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i5869 = data
  i5868.weight = i5869[0]
  i5868.vertices = i5869[1]
  i5868.normals = i5869[2]
  i5868.tangents = i5869[3]
  return i5868
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i5870 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i5871 = data
  i5870.xPlacement = i5871[0]
  i5870.yPlacement = i5871[1]
  i5870.xAdvance = i5871[2]
  i5870.yAdvance = i5871[3]
  return i5870
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"71":[72],"73":[72],"74":[72],"75":[72],"76":[72],"77":[72],"78":[53],"79":[38],"80":[81],"82":[81],"83":[81],"84":[81],"85":[81],"86":[81],"87":[88],"89":[88],"90":[88],"91":[88],"92":[88],"93":[88],"94":[88],"95":[88],"96":[88],"97":[88],"98":[88],"99":[88],"100":[88],"101":[38],"102":[1],"103":[104],"105":[104],"25":[24],"46":[52],"106":[6],"107":[27],"108":[22],"109":[38],"110":[111],"112":[24],"113":[32,24],"114":[1],"115":[32,24],"116":[24],"117":[24],"118":[1,24],"36":[24,32],"119":[120],"121":[120],"122":[120],"123":[24],"124":[24],"29":[25],"30":[32,24],"125":[24],"27":[25],"126":[24],"127":[24],"128":[24],"129":[24],"130":[24],"131":[24],"132":[24],"42":[24],"133":[24],"134":[32,24],"135":[24],"136":[24],"137":[24],"138":[24],"139":[32,24],"140":[24],"141":[55],"142":[55],"56":[55],"143":[55],"144":[38],"145":[38]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.Light","UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.MonoBehaviour","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonster","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.AudioSource","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","ScaleYoyo","GameButton","HideButton","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","UnityEngine.UI.Mask","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","FM3rdInput","UnityEngine.GameObject","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PlayableAudio","LunaController","PointerHand","ShineBurst","ScreenTransition","MorphHuntStory","MonsterSO","PlayableFrame","ControlsTutorial","BarrelFailWatcher","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","SolidBox","AutoCanvasScaler","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SBFM_V10";

Deserializers.lunaInitializationTime = "11/16/2026 04:44:43";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "39964";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1655";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4208";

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

Deserializers.buildID = "67ea1c9e-ff07-4414-9d7e-05bb467fa7a8";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

