var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i5012 = root || request.c( 'UnityEngine.JointSpring' )
  var i5013 = data
  i5012.spring = i5013[0]
  i5012.damper = i5013[1]
  i5012.targetPosition = i5013[2]
  return i5012
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i5014 = root || request.c( 'UnityEngine.JointMotor' )
  var i5015 = data
  i5014.m_TargetVelocity = i5015[0]
  i5014.m_Force = i5015[1]
  i5014.m_FreeSpin = i5015[2]
  return i5014
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i5016 = root || request.c( 'UnityEngine.JointLimits' )
  var i5017 = data
  i5016.m_Min = i5017[0]
  i5016.m_Max = i5017[1]
  i5016.m_Bounciness = i5017[2]
  i5016.m_BounceMinVelocity = i5017[3]
  i5016.m_ContactDistance = i5017[4]
  i5016.minBounce = i5017[5]
  i5016.maxBounce = i5017[6]
  return i5016
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i5018 = root || request.c( 'UnityEngine.JointDrive' )
  var i5019 = data
  i5018.m_PositionSpring = i5019[0]
  i5018.m_PositionDamper = i5019[1]
  i5018.m_MaximumForce = i5019[2]
  i5018.m_UseAcceleration = i5019[3]
  return i5018
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i5020 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i5021 = data
  i5020.m_Spring = i5021[0]
  i5020.m_Damper = i5021[1]
  return i5020
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i5022 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i5023 = data
  i5022.m_Limit = i5023[0]
  i5022.m_Bounciness = i5023[1]
  i5022.m_ContactDistance = i5023[2]
  return i5022
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i5024 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i5025 = data
  i5024.m_ExtremumSlip = i5025[0]
  i5024.m_ExtremumValue = i5025[1]
  i5024.m_AsymptoteSlip = i5025[2]
  i5024.m_AsymptoteValue = i5025[3]
  i5024.m_Stiffness = i5025[4]
  return i5024
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i5026 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i5027 = data
  i5026.m_LowerAngle = i5027[0]
  i5026.m_UpperAngle = i5027[1]
  return i5026
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i5028 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i5029 = data
  i5028.m_MotorSpeed = i5029[0]
  i5028.m_MaximumMotorTorque = i5029[1]
  return i5028
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i5030 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i5031 = data
  i5030.m_DampingRatio = i5031[0]
  i5030.m_Frequency = i5031[1]
  i5030.m_Angle = i5031[2]
  return i5030
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i5032 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i5033 = data
  i5032.m_LowerTranslation = i5033[0]
  i5032.m_UpperTranslation = i5033[1]
  return i5032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i5034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i5035 = data
  i5034.name = i5035[0]
  i5034.width = i5035[1]
  i5034.height = i5035[2]
  i5034.mipmapCount = i5035[3]
  i5034.anisoLevel = i5035[4]
  i5034.filterMode = i5035[5]
  i5034.hdr = !!i5035[6]
  i5034.format = i5035[7]
  i5034.wrapMode = i5035[8]
  i5034.alphaIsTransparency = !!i5035[9]
  i5034.alphaSource = i5035[10]
  i5034.graphicsFormat = i5035[11]
  i5034.sRGBTexture = !!i5035[12]
  i5034.desiredColorSpace = i5035[13]
  i5034.wrapU = i5035[14]
  i5034.wrapV = i5035[15]
  return i5034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i5036 = root || new pc.UnityMaterial()
  var i5037 = data
  i5036.name = i5037[0]
  request.r(i5037[1], i5037[2], 0, i5036, 'shader')
  i5036.renderQueue = i5037[3]
  i5036.enableInstancing = !!i5037[4]
  var i5039 = i5037[5]
  var i5038 = []
  for(var i = 0; i < i5039.length; i += 1) {
    i5038.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i5039[i + 0]) );
  }
  i5036.floatParameters = i5038
  var i5041 = i5037[6]
  var i5040 = []
  for(var i = 0; i < i5041.length; i += 1) {
    i5040.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i5041[i + 0]) );
  }
  i5036.colorParameters = i5040
  var i5043 = i5037[7]
  var i5042 = []
  for(var i = 0; i < i5043.length; i += 1) {
    i5042.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i5043[i + 0]) );
  }
  i5036.vectorParameters = i5042
  var i5045 = i5037[8]
  var i5044 = []
  for(var i = 0; i < i5045.length; i += 1) {
    i5044.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i5045[i + 0]) );
  }
  i5036.textureParameters = i5044
  var i5047 = i5037[9]
  var i5046 = []
  for(var i = 0; i < i5047.length; i += 1) {
    i5046.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i5047[i + 0]) );
  }
  i5036.materialFlags = i5046
  return i5036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i5050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i5051 = data
  i5050.name = i5051[0]
  i5050.value = i5051[1]
  return i5050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i5054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i5055 = data
  i5054.name = i5055[0]
  i5054.value = new pc.Color(i5055[1], i5055[2], i5055[3], i5055[4])
  return i5054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i5058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i5059 = data
  i5058.name = i5059[0]
  i5058.value = new pc.Vec4( i5059[1], i5059[2], i5059[3], i5059[4] )
  return i5058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i5062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i5063 = data
  i5062.name = i5063[0]
  request.r(i5063[1], i5063[2], 0, i5062, 'value')
  return i5062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i5066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i5067 = data
  i5066.name = i5067[0]
  i5066.enabled = !!i5067[1]
  return i5066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i5068 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i5069 = data
  i5068.name = i5069[0]
  i5068.halfPrecision = !!i5069[1]
  i5068.useSimplification = !!i5069[2]
  i5068.useUInt32IndexFormat = !!i5069[3]
  i5068.vertexCount = i5069[4]
  i5068.aabb = i5069[5]
  var i5071 = i5069[6]
  var i5070 = []
  for(var i = 0; i < i5071.length; i += 1) {
    i5070.push( !!i5071[i + 0] );
  }
  i5068.streams = i5070
  i5068.vertices = i5069[7]
  var i5073 = i5069[8]
  var i5072 = []
  for(var i = 0; i < i5073.length; i += 1) {
    i5072.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i5073[i + 0]) );
  }
  i5068.subMeshes = i5072
  var i5075 = i5069[9]
  var i5074 = []
  for(var i = 0; i < i5075.length; i += 16) {
    i5074.push( new pc.Mat4().setData(i5075[i + 0], i5075[i + 1], i5075[i + 2], i5075[i + 3],  i5075[i + 4], i5075[i + 5], i5075[i + 6], i5075[i + 7],  i5075[i + 8], i5075[i + 9], i5075[i + 10], i5075[i + 11],  i5075[i + 12], i5075[i + 13], i5075[i + 14], i5075[i + 15]) );
  }
  i5068.bindposes = i5074
  var i5077 = i5069[10]
  var i5076 = []
  for(var i = 0; i < i5077.length; i += 1) {
    i5076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i5077[i + 0]) );
  }
  i5068.blendShapes = i5076
  return i5068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i5082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i5083 = data
  i5082.triangles = i5083[0]
  return i5082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i5088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i5089 = data
  i5088.name = i5089[0]
  var i5091 = i5089[1]
  var i5090 = []
  for(var i = 0; i < i5091.length; i += 1) {
    i5090.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i5091[i + 0]) );
  }
  i5088.frames = i5090
  return i5088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i5092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i5093 = data
  i5092.position = new pc.Vec3( i5093[0], i5093[1], i5093[2] )
  i5092.scale = new pc.Vec3( i5093[3], i5093[4], i5093[5] )
  i5092.rotation = new pc.Quat(i5093[6], i5093[7], i5093[8], i5093[9])
  return i5092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i5094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i5095 = data
  i5094.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i5095[0], i5094.main)
  i5094.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i5095[1], i5094.colorBySpeed)
  i5094.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i5095[2], i5094.colorOverLifetime)
  i5094.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i5095[3], i5094.emission)
  i5094.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i5095[4], i5094.rotationBySpeed)
  i5094.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i5095[5], i5094.rotationOverLifetime)
  i5094.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i5095[6], i5094.shape)
  i5094.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i5095[7], i5094.sizeBySpeed)
  i5094.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i5095[8], i5094.sizeOverLifetime)
  i5094.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i5095[9], i5094.textureSheetAnimation)
  i5094.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i5095[10], i5094.velocityOverLifetime)
  i5094.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i5095[11], i5094.noise)
  i5094.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i5095[12], i5094.inheritVelocity)
  i5094.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i5095[13], i5094.forceOverLifetime)
  i5094.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i5095[14], i5094.limitVelocityOverLifetime)
  i5094.useAutoRandomSeed = !!i5095[15]
  i5094.randomSeed = i5095[16]
  return i5094
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i5096 = root || new pc.ParticleSystemMain()
  var i5097 = data
  i5096.duration = i5097[0]
  i5096.loop = !!i5097[1]
  i5096.prewarm = !!i5097[2]
  i5096.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[3], i5096.startDelay)
  i5096.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[4], i5096.startLifetime)
  i5096.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[5], i5096.startSpeed)
  i5096.startSize3D = !!i5097[6]
  i5096.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[7], i5096.startSizeX)
  i5096.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[8], i5096.startSizeY)
  i5096.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[9], i5096.startSizeZ)
  i5096.startRotation3D = !!i5097[10]
  i5096.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[11], i5096.startRotationX)
  i5096.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[12], i5096.startRotationY)
  i5096.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[13], i5096.startRotationZ)
  i5096.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5097[14], i5096.startColor)
  i5096.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5097[15], i5096.gravityModifier)
  i5096.simulationSpace = i5097[16]
  request.r(i5097[17], i5097[18], 0, i5096, 'customSimulationSpace')
  i5096.simulationSpeed = i5097[19]
  i5096.useUnscaledTime = !!i5097[20]
  i5096.scalingMode = i5097[21]
  i5096.playOnAwake = !!i5097[22]
  i5096.maxParticles = i5097[23]
  i5096.emitterVelocityMode = i5097[24]
  i5096.stopAction = i5097[25]
  return i5096
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i5098 = root || new pc.MinMaxCurve()
  var i5099 = data
  i5098.mode = i5099[0]
  i5098.curveMin = new pc.AnimationCurve( { keys_flow: i5099[1] } )
  i5098.curveMax = new pc.AnimationCurve( { keys_flow: i5099[2] } )
  i5098.curveMultiplier = i5099[3]
  i5098.constantMin = i5099[4]
  i5098.constantMax = i5099[5]
  return i5098
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i5100 = root || new pc.MinMaxGradient()
  var i5101 = data
  i5100.mode = i5101[0]
  i5100.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5101[1], i5100.gradientMin)
  i5100.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i5101[2], i5100.gradientMax)
  i5100.colorMin = new pc.Color(i5101[3], i5101[4], i5101[5], i5101[6])
  i5100.colorMax = new pc.Color(i5101[7], i5101[8], i5101[9], i5101[10])
  return i5100
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i5102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i5103 = data
  i5102.mode = i5103[0]
  var i5105 = i5103[1]
  var i5104 = []
  for(var i = 0; i < i5105.length; i += 1) {
    i5104.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i5105[i + 0]) );
  }
  i5102.colorKeys = i5104
  var i5107 = i5103[2]
  var i5106 = []
  for(var i = 0; i < i5107.length; i += 1) {
    i5106.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i5107[i + 0]) );
  }
  i5102.alphaKeys = i5106
  return i5102
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i5108 = root || new pc.ParticleSystemColorBySpeed()
  var i5109 = data
  i5108.enabled = !!i5109[0]
  i5108.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5109[1], i5108.color)
  i5108.range = new pc.Vec2( i5109[2], i5109[3] )
  return i5108
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i5112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i5113 = data
  i5112.color = new pc.Color(i5113[0], i5113[1], i5113[2], i5113[3])
  i5112.time = i5113[4]
  return i5112
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i5116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i5117 = data
  i5116.alpha = i5117[0]
  i5116.time = i5117[1]
  return i5116
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i5118 = root || new pc.ParticleSystemColorOverLifetime()
  var i5119 = data
  i5118.enabled = !!i5119[0]
  i5118.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i5119[1], i5118.color)
  return i5118
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i5120 = root || new pc.ParticleSystemEmitter()
  var i5121 = data
  i5120.enabled = !!i5121[0]
  i5120.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5121[1], i5120.rateOverTime)
  i5120.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5121[2], i5120.rateOverDistance)
  var i5123 = i5121[3]
  var i5122 = []
  for(var i = 0; i < i5123.length; i += 1) {
    i5122.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i5123[i + 0]) );
  }
  i5120.bursts = i5122
  return i5120
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i5126 = root || new pc.ParticleSystemBurst()
  var i5127 = data
  i5126.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5127[0], i5126.count)
  i5126.cycleCount = i5127[1]
  i5126.minCount = i5127[2]
  i5126.maxCount = i5127[3]
  i5126.repeatInterval = i5127[4]
  i5126.time = i5127[5]
  return i5126
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i5128 = root || new pc.ParticleSystemRotationBySpeed()
  var i5129 = data
  i5128.enabled = !!i5129[0]
  i5128.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5129[1], i5128.x)
  i5128.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5129[2], i5128.y)
  i5128.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5129[3], i5128.z)
  i5128.separateAxes = !!i5129[4]
  i5128.range = new pc.Vec2( i5129[5], i5129[6] )
  return i5128
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i5130 = root || new pc.ParticleSystemRotationOverLifetime()
  var i5131 = data
  i5130.enabled = !!i5131[0]
  i5130.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5131[1], i5130.x)
  i5130.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5131[2], i5130.y)
  i5130.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5131[3], i5130.z)
  i5130.separateAxes = !!i5131[4]
  return i5130
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i5132 = root || new pc.ParticleSystemShape()
  var i5133 = data
  i5132.enabled = !!i5133[0]
  i5132.shapeType = i5133[1]
  i5132.randomDirectionAmount = i5133[2]
  i5132.sphericalDirectionAmount = i5133[3]
  i5132.randomPositionAmount = i5133[4]
  i5132.alignToDirection = !!i5133[5]
  i5132.radius = i5133[6]
  i5132.radiusMode = i5133[7]
  i5132.radiusSpread = i5133[8]
  i5132.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5133[9], i5132.radiusSpeed)
  i5132.radiusThickness = i5133[10]
  i5132.angle = i5133[11]
  i5132.length = i5133[12]
  i5132.boxThickness = new pc.Vec3( i5133[13], i5133[14], i5133[15] )
  i5132.meshShapeType = i5133[16]
  request.r(i5133[17], i5133[18], 0, i5132, 'mesh')
  request.r(i5133[19], i5133[20], 0, i5132, 'meshRenderer')
  request.r(i5133[21], i5133[22], 0, i5132, 'skinnedMeshRenderer')
  i5132.useMeshMaterialIndex = !!i5133[23]
  i5132.meshMaterialIndex = i5133[24]
  i5132.useMeshColors = !!i5133[25]
  i5132.normalOffset = i5133[26]
  i5132.arc = i5133[27]
  i5132.arcMode = i5133[28]
  i5132.arcSpread = i5133[29]
  i5132.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5133[30], i5132.arcSpeed)
  i5132.donutRadius = i5133[31]
  i5132.position = new pc.Vec3( i5133[32], i5133[33], i5133[34] )
  i5132.rotation = new pc.Vec3( i5133[35], i5133[36], i5133[37] )
  i5132.scale = new pc.Vec3( i5133[38], i5133[39], i5133[40] )
  return i5132
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i5134 = root || new pc.ParticleSystemSizeBySpeed()
  var i5135 = data
  i5134.enabled = !!i5135[0]
  i5134.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5135[1], i5134.x)
  i5134.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5135[2], i5134.y)
  i5134.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5135[3], i5134.z)
  i5134.separateAxes = !!i5135[4]
  i5134.range = new pc.Vec2( i5135[5], i5135[6] )
  return i5134
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i5136 = root || new pc.ParticleSystemSizeOverLifetime()
  var i5137 = data
  i5136.enabled = !!i5137[0]
  i5136.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5137[1], i5136.x)
  i5136.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5137[2], i5136.y)
  i5136.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5137[3], i5136.z)
  i5136.separateAxes = !!i5137[4]
  return i5136
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i5138 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i5139 = data
  i5138.enabled = !!i5139[0]
  i5138.mode = i5139[1]
  i5138.animation = i5139[2]
  i5138.numTilesX = i5139[3]
  i5138.numTilesY = i5139[4]
  i5138.useRandomRow = !!i5139[5]
  i5138.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5139[6], i5138.frameOverTime)
  i5138.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5139[7], i5138.startFrame)
  i5138.cycleCount = i5139[8]
  i5138.rowIndex = i5139[9]
  i5138.flipU = i5139[10]
  i5138.flipV = i5139[11]
  i5138.spriteCount = i5139[12]
  var i5141 = i5139[13]
  var i5140 = []
  for(var i = 0; i < i5141.length; i += 2) {
  request.r(i5141[i + 0], i5141[i + 1], 2, i5140, '')
  }
  i5138.sprites = i5140
  return i5138
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i5144 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i5145 = data
  i5144.enabled = !!i5145[0]
  i5144.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[1], i5144.x)
  i5144.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[2], i5144.y)
  i5144.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[3], i5144.z)
  i5144.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[4], i5144.radial)
  i5144.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[5], i5144.speedModifier)
  i5144.space = i5145[6]
  i5144.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[7], i5144.orbitalX)
  i5144.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[8], i5144.orbitalY)
  i5144.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[9], i5144.orbitalZ)
  i5144.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[10], i5144.orbitalOffsetX)
  i5144.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[11], i5144.orbitalOffsetY)
  i5144.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5145[12], i5144.orbitalOffsetZ)
  return i5144
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i5146 = root || new pc.ParticleSystemNoise()
  var i5147 = data
  i5146.enabled = !!i5147[0]
  i5146.separateAxes = !!i5147[1]
  i5146.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[2], i5146.strengthX)
  i5146.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[3], i5146.strengthY)
  i5146.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[4], i5146.strengthZ)
  i5146.frequency = i5147[5]
  i5146.damping = !!i5147[6]
  i5146.octaveCount = i5147[7]
  i5146.octaveMultiplier = i5147[8]
  i5146.octaveScale = i5147[9]
  i5146.quality = i5147[10]
  i5146.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[11], i5146.scrollSpeed)
  i5146.scrollSpeedMultiplier = i5147[12]
  i5146.remapEnabled = !!i5147[13]
  i5146.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[14], i5146.remapX)
  i5146.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[15], i5146.remapY)
  i5146.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[16], i5146.remapZ)
  i5146.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[17], i5146.positionAmount)
  i5146.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[18], i5146.rotationAmount)
  i5146.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5147[19], i5146.sizeAmount)
  return i5146
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i5148 = root || new pc.ParticleSystemInheritVelocity()
  var i5149 = data
  i5148.enabled = !!i5149[0]
  i5148.mode = i5149[1]
  i5148.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5149[2], i5148.curve)
  return i5148
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i5150 = root || new pc.ParticleSystemForceOverLifetime()
  var i5151 = data
  i5150.enabled = !!i5151[0]
  i5150.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5151[1], i5150.x)
  i5150.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5151[2], i5150.y)
  i5150.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5151[3], i5150.z)
  i5150.space = i5151[4]
  i5150.randomized = !!i5151[5]
  return i5150
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i5152 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i5153 = data
  i5152.enabled = !!i5153[0]
  i5152.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5153[1], i5152.limit)
  i5152.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5153[2], i5152.limitX)
  i5152.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5153[3], i5152.limitY)
  i5152.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5153[4], i5152.limitZ)
  i5152.dampen = i5153[5]
  i5152.separateAxes = !!i5153[6]
  i5152.space = i5153[7]
  i5152.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i5153[8], i5152.drag)
  i5152.multiplyDragByParticleSize = !!i5153[9]
  i5152.multiplyDragByParticleVelocity = !!i5153[10]
  return i5152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i5154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i5155 = data
  request.r(i5155[0], i5155[1], 0, i5154, 'mesh')
  i5154.meshCount = i5155[2]
  i5154.activeVertexStreamsCount = i5155[3]
  i5154.alignment = i5155[4]
  i5154.renderMode = i5155[5]
  i5154.sortMode = i5155[6]
  i5154.lengthScale = i5155[7]
  i5154.velocityScale = i5155[8]
  i5154.cameraVelocityScale = i5155[9]
  i5154.normalDirection = i5155[10]
  i5154.sortingFudge = i5155[11]
  i5154.minParticleSize = i5155[12]
  i5154.maxParticleSize = i5155[13]
  i5154.pivot = new pc.Vec3( i5155[14], i5155[15], i5155[16] )
  request.r(i5155[17], i5155[18], 0, i5154, 'trailMaterial')
  i5154.applyActiveColorSpace = !!i5155[19]
  i5154.enabled = !!i5155[20]
  request.r(i5155[21], i5155[22], 0, i5154, 'sharedMaterial')
  var i5157 = i5155[23]
  var i5156 = []
  for(var i = 0; i < i5157.length; i += 2) {
  request.r(i5157[i + 0], i5157[i + 1], 2, i5156, '')
  }
  i5154.sharedMaterials = i5156
  i5154.receiveShadows = !!i5155[24]
  i5154.shadowCastingMode = i5155[25]
  i5154.sortingLayerID = i5155[26]
  i5154.sortingOrder = i5155[27]
  i5154.lightmapIndex = i5155[28]
  i5154.lightmapSceneIndex = i5155[29]
  i5154.lightmapScaleOffset = new pc.Vec4( i5155[30], i5155[31], i5155[32], i5155[33] )
  i5154.lightProbeUsage = i5155[34]
  i5154.reflectionProbeUsage = i5155[35]
  return i5154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i5160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i5161 = data
  i5160.name = i5161[0]
  i5160.tagId = i5161[1]
  i5160.enabled = !!i5161[2]
  i5160.isStatic = !!i5161[3]
  i5160.layer = i5161[4]
  return i5160
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i5162 = root || request.c( 'FindMonsterManager' )
  var i5163 = data
  request.r(i5163[0], i5163[1], 0, i5162, 'database')
  var i5165 = i5163[2]
  var i5164 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i5165.length; i += 2) {
  request.r(i5165[i + 0], i5165[i + 1], 1, i5164, '')
  }
  i5162.listRespawn = i5164
  request.r(i5163[3], i5163[4], 0, i5162, 'playerTransform')
  request.r(i5163[5], i5163[6], 0, i5162, 'targetTutorial')
  request.r(i5163[7], i5163[8], 0, i5162, 'arrowTut')
  var i5167 = i5163[9]
  var i5166 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i5167.length; i += 2) {
  request.r(i5167[i + 0], i5167[i + 1], 1, i5166, '')
  }
  i5162.monsters = i5166
  i5162.playerTouchSize = new pc.Vec3( i5163[10], i5163[11], i5163[12] )
  request.r(i5163[13], i5163[14], 0, i5162, 'hiddenMonsterPanel')
  return i5162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i5172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i5173 = data
  i5172.textureMode = i5173[0]
  i5172.alignment = i5173[1]
  i5172.widthCurve = new pc.AnimationCurve( { keys_flow: i5173[2] } )
  i5172.colorGradient = i5173[3] ? new pc.ColorGradient(i5173[3][0], i5173[3][1], i5173[3][2]) : null
  var i5175 = i5173[4]
  var i5174 = []
  for(var i = 0; i < i5175.length; i += 3) {
    i5174.push( new pc.Vec3( i5175[i + 0], i5175[i + 1], i5175[i + 2] ) );
  }
  i5172.positions = i5174
  i5172.positionCount = i5173[5]
  i5172.widthMultiplier = i5173[6]
  i5172.startWidth = i5173[7]
  i5172.endWidth = i5173[8]
  i5172.numCornerVertices = i5173[9]
  i5172.numCapVertices = i5173[10]
  i5172.useWorldSpace = !!i5173[11]
  i5172.loop = !!i5173[12]
  i5172.startColor = new pc.Color(i5173[13], i5173[14], i5173[15], i5173[16])
  i5172.endColor = new pc.Color(i5173[17], i5173[18], i5173[19], i5173[20])
  i5172.generateLightingData = !!i5173[21]
  i5172.enabled = !!i5173[22]
  request.r(i5173[23], i5173[24], 0, i5172, 'sharedMaterial')
  var i5177 = i5173[25]
  var i5176 = []
  for(var i = 0; i < i5177.length; i += 2) {
  request.r(i5177[i + 0], i5177[i + 1], 2, i5176, '')
  }
  i5172.sharedMaterials = i5176
  i5172.receiveShadows = !!i5173[26]
  i5172.shadowCastingMode = i5173[27]
  i5172.sortingLayerID = i5173[28]
  i5172.sortingOrder = i5173[29]
  i5172.lightmapIndex = i5173[30]
  i5172.lightmapSceneIndex = i5173[31]
  i5172.lightmapScaleOffset = new pc.Vec4( i5173[32], i5173[33], i5173[34], i5173[35] )
  i5172.lightProbeUsage = i5173[36]
  i5172.reflectionProbeUsage = i5173[37]
  return i5172
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i5180 = root || request.c( 'TurtorialArrow' )
  var i5181 = data
  request.r(i5181[0], i5181[1], 0, i5180, 'lineRenderer')
  i5180.offset = new pc.Vec3( i5181[2], i5181[3], i5181[4] )
  i5180.minimumGuideHeight = i5181[5]
  request.r(i5181[6], i5181[7], 0, i5180, 'guideTerrain')
  i5180.planetSegments = i5181[8]
  return i5180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i5182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i5183 = data
  i5182.center = new pc.Vec3( i5183[0], i5183[1], i5183[2] )
  i5182.size = new pc.Vec3( i5183[3], i5183[4], i5183[5] )
  i5182.enabled = !!i5183[6]
  i5182.isTrigger = !!i5183[7]
  request.r(i5183[8], i5183[9], 0, i5182, 'material')
  return i5182
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i5184 = root || request.c( 'HiddenMonster' )
  var i5185 = data
  request.r(i5185[0], i5185[1], 0, i5184, 'checkMark')
  request.r(i5185[2], i5185[3], 0, i5184, 'claimFx')
  return i5184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i5186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i5187 = data
  request.r(i5187[0], i5187[1], 0, i5186, 'sharedMesh')
  return i5186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i5188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i5189 = data
  request.r(i5189[0], i5189[1], 0, i5188, 'additionalVertexStreams')
  i5188.enabled = !!i5189[2]
  request.r(i5189[3], i5189[4], 0, i5188, 'sharedMaterial')
  var i5191 = i5189[5]
  var i5190 = []
  for(var i = 0; i < i5191.length; i += 2) {
  request.r(i5191[i + 0], i5191[i + 1], 2, i5190, '')
  }
  i5188.sharedMaterials = i5190
  i5188.receiveShadows = !!i5189[6]
  i5188.shadowCastingMode = i5189[7]
  i5188.sortingLayerID = i5189[8]
  i5188.sortingOrder = i5189[9]
  i5188.lightmapIndex = i5189[10]
  i5188.lightmapSceneIndex = i5189[11]
  i5188.lightmapScaleOffset = new pc.Vec4( i5189[12], i5189[13], i5189[14], i5189[15] )
  i5188.lightProbeUsage = i5189[16]
  i5188.reflectionProbeUsage = i5189[17]
  return i5188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i5192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i5193 = data
  i5192.pivot = new pc.Vec2( i5193[0], i5193[1] )
  i5192.anchorMin = new pc.Vec2( i5193[2], i5193[3] )
  i5192.anchorMax = new pc.Vec2( i5193[4], i5193[5] )
  i5192.sizeDelta = new pc.Vec2( i5193[6], i5193[7] )
  i5192.anchoredPosition3D = new pc.Vec3( i5193[8], i5193[9], i5193[10] )
  i5192.rotation = new pc.Quat(i5193[11], i5193[12], i5193[13], i5193[14])
  i5192.scale = new pc.Vec3( i5193[15], i5193[16], i5193[17] )
  return i5192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i5194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i5195 = data
  i5194.planeDistance = i5195[0]
  i5194.referencePixelsPerUnit = i5195[1]
  i5194.isFallbackOverlay = !!i5195[2]
  i5194.renderMode = i5195[3]
  i5194.renderOrder = i5195[4]
  i5194.sortingLayerName = i5195[5]
  i5194.sortingOrder = i5195[6]
  i5194.scaleFactor = i5195[7]
  request.r(i5195[8], i5195[9], 0, i5194, 'worldCamera')
  i5194.overrideSorting = !!i5195[10]
  i5194.pixelPerfect = !!i5195[11]
  i5194.targetDisplay = i5195[12]
  i5194.overridePixelPerfect = !!i5195[13]
  i5194.enabled = !!i5195[14]
  return i5194
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i5196 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i5197 = data
  i5196.m_UiScaleMode = i5197[0]
  i5196.m_ReferencePixelsPerUnit = i5197[1]
  i5196.m_ScaleFactor = i5197[2]
  i5196.m_ReferenceResolution = new pc.Vec2( i5197[3], i5197[4] )
  i5196.m_ScreenMatchMode = i5197[5]
  i5196.m_MatchWidthOrHeight = i5197[6]
  i5196.m_PhysicalUnit = i5197[7]
  i5196.m_FallbackScreenDPI = i5197[8]
  i5196.m_DefaultSpriteDPI = i5197[9]
  i5196.m_DynamicPixelsPerUnit = i5197[10]
  i5196.m_PresetInfoIsWorld = !!i5197[11]
  return i5196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i5198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i5199 = data
  i5198.m_Alpha = i5199[0]
  i5198.m_Interactable = !!i5199[1]
  i5198.m_BlocksRaycasts = !!i5199[2]
  i5198.m_IgnoreParentGroups = !!i5199[3]
  i5198.enabled = !!i5199[4]
  return i5198
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i5200 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i5201 = data
  i5200.m_IgnoreReversedGraphics = !!i5201[0]
  i5200.m_BlockingObjects = i5201[1]
  i5200.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i5201[2] )
  return i5200
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i5202 = root || request.c( 'HiddenMonsterPanel' )
  var i5203 = data
  request.r(i5203[0], i5203[1], 0, i5202, 'icon')
  i5202.openSound = request.d('FMAudio', i5203[2], i5202.openSound)
  request.r(i5203[3], i5203[4], 0, i5202, 'popRoot')
  i5202.popDuration = i5203[5]
  return i5202
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i5204 = root || request.c( 'FMAudio' )
  var i5205 = data
  request.r(i5205[0], i5205[1], 0, i5204, 'clip')
  i5204.channel = i5205[2]
  i5204.volume = i5205[3]
  return i5204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i5206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i5207 = data
  i5206.cullTransparentMesh = !!i5207[0]
  return i5206
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i5208 = root || request.c( 'UnityEngine.UI.Image' )
  var i5209 = data
  request.r(i5209[0], i5209[1], 0, i5208, 'm_Sprite')
  i5208.m_Type = i5209[2]
  i5208.m_PreserveAspect = !!i5209[3]
  i5208.m_FillCenter = !!i5209[4]
  i5208.m_FillMethod = i5209[5]
  i5208.m_FillAmount = i5209[6]
  i5208.m_FillClockwise = !!i5209[7]
  i5208.m_FillOrigin = i5209[8]
  i5208.m_UseSpriteMesh = !!i5209[9]
  i5208.m_PixelsPerUnitMultiplier = i5209[10]
  request.r(i5209[11], i5209[12], 0, i5208, 'm_Material')
  i5208.m_Maskable = !!i5209[13]
  i5208.m_Color = new pc.Color(i5209[14], i5209[15], i5209[16], i5209[17])
  i5208.m_RaycastTarget = !!i5209[18]
  i5208.m_RaycastPadding = new pc.Vec4( i5209[19], i5209[20], i5209[21], i5209[22] )
  return i5208
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i5210 = root || request.c( 'ScaleYoyo' )
  var i5211 = data
  i5210.delay = i5211[0]
  i5210.duration = i5211[1]
  i5210.easeType = i5211[2]
  i5210.loops = i5211[3]
  i5210.loopType = i5211[4]
  i5210.animationType = i5211[5]
  i5210.endValueV3 = new pc.Vec3( i5211[6], i5211[7], i5211[8] )
  i5210.isRelative = !!i5211[9]
  i5210.autoPlay = !!i5211[10]
  return i5210
}

Deserializers["GameButton"] = function (request, data, root) {
  var i5212 = root || request.c( 'GameButton' )
  var i5213 = data
  request.r(i5213[0], i5213[1], 0, i5212, 'background')
  request.r(i5213[2], i5213[3], 0, i5212, 'icon')
  request.r(i5213[4], i5213[5], 0, i5212, 'title')
  i5212.scale = new pc.Vec3( i5213[6], i5213[7], i5213[8] )
  i5212.pressAudio = request.d('FMAudio', i5213[9], i5212.pressAudio)
  i5212.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5213[10], i5212.m_OnClick)
  i5212.m_Navigation = request.d('UnityEngine.UI.Navigation', i5213[11], i5212.m_Navigation)
  i5212.m_Transition = i5213[12]
  i5212.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5213[13], i5212.m_Colors)
  i5212.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5213[14], i5212.m_SpriteState)
  i5212.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5213[15], i5212.m_AnimationTriggers)
  i5212.m_Interactable = !!i5213[16]
  request.r(i5213[17], i5213[18], 0, i5212, 'm_TargetGraphic')
  return i5212
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i5214 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i5215 = data
  i5214.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5215[0], i5214.m_PersistentCalls)
  return i5214
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i5216 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i5217 = data
  var i5219 = i5217[0]
  var i5218 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i5219.length; i += 1) {
    i5218.add(request.d('UnityEngine.Events.PersistentCall', i5219[i + 0]));
  }
  i5216.m_Calls = i5218
  return i5216
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i5222 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i5223 = data
  request.r(i5223[0], i5223[1], 0, i5222, 'm_Target')
  i5222.m_TargetAssemblyTypeName = i5223[2]
  i5222.m_MethodName = i5223[3]
  i5222.m_Mode = i5223[4]
  i5222.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i5223[5], i5222.m_Arguments)
  i5222.m_CallState = i5223[6]
  return i5222
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i5224 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i5225 = data
  i5224.m_Mode = i5225[0]
  i5224.m_WrapAround = !!i5225[1]
  request.r(i5225[2], i5225[3], 0, i5224, 'm_SelectOnUp')
  request.r(i5225[4], i5225[5], 0, i5224, 'm_SelectOnDown')
  request.r(i5225[6], i5225[7], 0, i5224, 'm_SelectOnLeft')
  request.r(i5225[8], i5225[9], 0, i5224, 'm_SelectOnRight')
  return i5224
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i5226 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i5227 = data
  i5226.m_NormalColor = new pc.Color(i5227[0], i5227[1], i5227[2], i5227[3])
  i5226.m_HighlightedColor = new pc.Color(i5227[4], i5227[5], i5227[6], i5227[7])
  i5226.m_PressedColor = new pc.Color(i5227[8], i5227[9], i5227[10], i5227[11])
  i5226.m_SelectedColor = new pc.Color(i5227[12], i5227[13], i5227[14], i5227[15])
  i5226.m_DisabledColor = new pc.Color(i5227[16], i5227[17], i5227[18], i5227[19])
  i5226.m_ColorMultiplier = i5227[20]
  i5226.m_FadeDuration = i5227[21]
  return i5226
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i5228 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i5229 = data
  request.r(i5229[0], i5229[1], 0, i5228, 'm_HighlightedSprite')
  request.r(i5229[2], i5229[3], 0, i5228, 'm_PressedSprite')
  request.r(i5229[4], i5229[5], 0, i5228, 'm_SelectedSprite')
  request.r(i5229[6], i5229[7], 0, i5228, 'm_DisabledSprite')
  return i5228
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i5230 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i5231 = data
  i5230.m_NormalTrigger = i5231[0]
  i5230.m_HighlightedTrigger = i5231[1]
  i5230.m_PressedTrigger = i5231[2]
  i5230.m_SelectedTrigger = i5231[3]
  i5230.m_DisabledTrigger = i5231[4]
  return i5230
}

Deserializers["HideButton"] = function (request, data, root) {
  var i5232 = root || request.c( 'HideButton' )
  var i5233 = data
  return i5232
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i5234 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i5235 = data
  request.r(i5235[0], i5235[1], 0, i5234, 'm_ObjectArgument')
  i5234.m_ObjectArgumentAssemblyTypeName = i5235[2]
  i5234.m_IntArgument = i5235[3]
  i5234.m_FloatArgument = i5235[4]
  i5234.m_StringArgument = i5235[5]
  i5234.m_BoolArgument = !!i5235[6]
  return i5234
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i5236 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i5237 = data
  i5236.m_hasFontAssetChanged = !!i5237[0]
  request.r(i5237[1], i5237[2], 0, i5236, 'm_baseMaterial')
  i5236.m_maskOffset = new pc.Vec4( i5237[3], i5237[4], i5237[5], i5237[6] )
  i5236.m_text = i5237[7]
  i5236.m_isRightToLeft = !!i5237[8]
  request.r(i5237[9], i5237[10], 0, i5236, 'm_fontAsset')
  request.r(i5237[11], i5237[12], 0, i5236, 'm_sharedMaterial')
  var i5239 = i5237[13]
  var i5238 = []
  for(var i = 0; i < i5239.length; i += 2) {
  request.r(i5239[i + 0], i5239[i + 1], 2, i5238, '')
  }
  i5236.m_fontSharedMaterials = i5238
  request.r(i5237[14], i5237[15], 0, i5236, 'm_fontMaterial')
  var i5241 = i5237[16]
  var i5240 = []
  for(var i = 0; i < i5241.length; i += 2) {
  request.r(i5241[i + 0], i5241[i + 1], 2, i5240, '')
  }
  i5236.m_fontMaterials = i5240
  i5236.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5237[17], i5237[18], i5237[19], i5237[20])
  i5236.m_fontColor = new pc.Color(i5237[21], i5237[22], i5237[23], i5237[24])
  i5236.m_enableVertexGradient = !!i5237[25]
  i5236.m_colorMode = i5237[26]
  i5236.m_fontColorGradient = request.d('TMPro.VertexGradient', i5237[27], i5236.m_fontColorGradient)
  request.r(i5237[28], i5237[29], 0, i5236, 'm_fontColorGradientPreset')
  request.r(i5237[30], i5237[31], 0, i5236, 'm_spriteAsset')
  i5236.m_tintAllSprites = !!i5237[32]
  request.r(i5237[33], i5237[34], 0, i5236, 'm_StyleSheet')
  i5236.m_TextStyleHashCode = i5237[35]
  i5236.m_overrideHtmlColors = !!i5237[36]
  i5236.m_faceColor = UnityEngine.Color32.ConstructColor(i5237[37], i5237[38], i5237[39], i5237[40])
  i5236.m_fontSize = i5237[41]
  i5236.m_fontSizeBase = i5237[42]
  i5236.m_fontWeight = i5237[43]
  i5236.m_enableAutoSizing = !!i5237[44]
  i5236.m_fontSizeMin = i5237[45]
  i5236.m_fontSizeMax = i5237[46]
  i5236.m_fontStyle = i5237[47]
  i5236.m_HorizontalAlignment = i5237[48]
  i5236.m_VerticalAlignment = i5237[49]
  i5236.m_textAlignment = i5237[50]
  i5236.m_characterSpacing = i5237[51]
  i5236.m_characterHorizontalScale = i5237[52]
  i5236.m_wordSpacing = i5237[53]
  i5236.m_lineSpacing = i5237[54]
  i5236.m_lineSpacingMax = i5237[55]
  i5236.m_paragraphSpacing = i5237[56]
  i5236.m_charWidthMaxAdj = i5237[57]
  i5236.m_TextWrappingMode = i5237[58]
  i5236.m_wordWrappingRatios = i5237[59]
  i5236.m_overflowMode = i5237[60]
  request.r(i5237[61], i5237[62], 0, i5236, 'm_linkedTextComponent')
  request.r(i5237[63], i5237[64], 0, i5236, 'parentLinkedComponent')
  i5236.m_enableKerning = !!i5237[65]
  var i5243 = i5237[66]
  var i5242 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i5243.length; i += 1) {
    i5242.add(i5243[i + 0]);
  }
  i5236.m_ActiveFontFeatures = i5242
  i5236.m_enableExtraPadding = !!i5237[67]
  i5236.checkPaddingRequired = !!i5237[68]
  i5236.m_isRichText = !!i5237[69]
  i5236.m_parseCtrlCharacters = !!i5237[70]
  i5236.m_isOrthographic = !!i5237[71]
  i5236.m_isCullingEnabled = !!i5237[72]
  i5236.m_horizontalMapping = i5237[73]
  i5236.m_verticalMapping = i5237[74]
  i5236.m_uvLineOffset = i5237[75]
  i5236.m_geometrySortingOrder = i5237[76]
  i5236.m_IsTextObjectScaleStatic = !!i5237[77]
  i5236.m_VertexBufferAutoSizeReduction = !!i5237[78]
  i5236.m_useMaxVisibleDescender = !!i5237[79]
  i5236.m_pageToDisplay = i5237[80]
  i5236.m_margin = new pc.Vec4( i5237[81], i5237[82], i5237[83], i5237[84] )
  i5236.m_isUsingLegacyAnimationComponent = !!i5237[85]
  i5236.m_isVolumetricText = !!i5237[86]
  request.r(i5237[87], i5237[88], 0, i5236, 'm_Material')
  i5236.m_EmojiFallbackSupport = !!i5237[89]
  i5236.m_Maskable = !!i5237[90]
  i5236.m_Color = new pc.Color(i5237[91], i5237[92], i5237[93], i5237[94])
  i5236.m_RaycastTarget = !!i5237[95]
  i5236.m_RaycastPadding = new pc.Vec4( i5237[96], i5237[97], i5237[98], i5237[99] )
  return i5236
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i5244 = root || request.c( 'TMPro.VertexGradient' )
  var i5245 = data
  i5244.topLeft = new pc.Color(i5245[0], i5245[1], i5245[2], i5245[3])
  i5244.topRight = new pc.Color(i5245[4], i5245[5], i5245[6], i5245[7])
  i5244.bottomLeft = new pc.Color(i5245[8], i5245[9], i5245[10], i5245[11])
  i5244.bottomRight = new pc.Color(i5245[12], i5245[13], i5245[14], i5245[15])
  return i5244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i5248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i5249 = data
  request.r(i5249[0], i5249[1], 0, i5248, 'sharedMesh')
  i5248.convex = !!i5249[2]
  i5248.enabled = !!i5249[3]
  i5248.isTrigger = !!i5249[4]
  request.r(i5249[5], i5249[6], 0, i5248, 'material')
  return i5248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i5250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i5251 = data
  i5250.mass = i5251[0]
  i5250.drag = i5251[1]
  i5250.angularDrag = i5251[2]
  i5250.useGravity = !!i5251[3]
  i5250.isKinematic = !!i5251[4]
  i5250.constraints = i5251[5]
  i5250.maxAngularVelocity = i5251[6]
  i5250.collisionDetectionMode = i5251[7]
  i5250.interpolation = i5251[8]
  return i5250
}

Deserializers["MovingPlatform"] = function (request, data, root) {
  var i5252 = root || request.c( 'MovingPlatform' )
  var i5253 = data
  request.r(i5253[0], i5253[1], 0, i5252, 'destination')
  i5252.speed = i5253[2]
  return i5252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i5254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i5255 = data
  i5254.name = i5255[0]
  i5254.atlasId = i5255[1]
  i5254.mipmapCount = i5255[2]
  i5254.hdr = !!i5255[3]
  i5254.size = i5255[4]
  i5254.anisoLevel = i5255[5]
  i5254.filterMode = i5255[6]
  var i5257 = i5255[7]
  var i5256 = []
  for(var i = 0; i < i5257.length; i += 4) {
    i5256.push( UnityEngine.Rect.MinMaxRect(i5257[i + 0], i5257[i + 1], i5257[i + 2], i5257[i + 3]) );
  }
  i5254.rects = i5256
  i5254.wrapU = i5255[8]
  i5254.wrapV = i5255[9]
  return i5254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i5260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i5261 = data
  i5260.name = i5261[0]
  i5260.index = i5261[1]
  i5260.startup = !!i5261[2]
  return i5260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i5262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i5263 = data
  i5262.aspect = i5263[0]
  i5262.orthographic = !!i5263[1]
  i5262.orthographicSize = i5263[2]
  i5262.backgroundColor = new pc.Color(i5263[3], i5263[4], i5263[5], i5263[6])
  i5262.nearClipPlane = i5263[7]
  i5262.farClipPlane = i5263[8]
  i5262.fieldOfView = i5263[9]
  i5262.depth = i5263[10]
  i5262.clearFlags = i5263[11]
  i5262.cullingMask = i5263[12]
  i5262.rect = i5263[13]
  request.r(i5263[14], i5263[15], 0, i5262, 'targetTexture')
  i5262.usePhysicalProperties = !!i5263[16]
  i5262.focalLength = i5263[17]
  i5262.sensorSize = new pc.Vec2( i5263[18], i5263[19] )
  i5262.lensShift = new pc.Vec2( i5263[20], i5263[21] )
  i5262.gateFit = i5263[22]
  i5262.commandBufferCount = i5263[23]
  i5262.cameraType = i5263[24]
  i5262.enabled = !!i5263[25]
  return i5262
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i5264 = root || request.c( 'ScreenDeltaInputSystem' )
  var i5265 = data
  return i5264
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i5266 = root || request.c( 'MonsterProgressBar' )
  var i5267 = data
  i5266.countSceneMonsters = !!i5267[0]
  i5266.startFound = i5267[1]
  i5266.total = i5267[2]
  request.r(i5267[3], i5267[4], 0, i5266, 'fill')
  request.r(i5267[5], i5267[6], 0, i5266, 'countText')
  request.r(i5267[7], i5267[8], 0, i5266, 'icon')
  i5266.fillSpeed = i5267[9]
  return i5266
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i5268 = root || request.c( 'UnityEngine.UI.Mask' )
  var i5269 = data
  i5268.m_ShowMaskGraphic = !!i5269[0]
  return i5268
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i5270 = root || request.c( 'StoryTextView' )
  var i5271 = data
  request.r(i5271[0], i5271[1], 0, i5270, 'label')
  i5270.popDuration = i5271[2]
  i5270.pulseAmount = i5271[3]
  i5270.pulseSpeed = i5271[4]
  i5270.fadeDuration = i5271[5]
  return i5270
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i5272 = root || request.c( 'UnityEngine.UI.Button' )
  var i5273 = data
  i5272.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5273[0], i5272.m_OnClick)
  i5272.m_Navigation = request.d('UnityEngine.UI.Navigation', i5273[1], i5272.m_Navigation)
  i5272.m_Transition = i5273[2]
  i5272.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5273[3], i5272.m_Colors)
  i5272.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5273[4], i5272.m_SpriteState)
  i5272.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5273[5], i5272.m_AnimationTriggers)
  i5272.m_Interactable = !!i5273[6]
  request.r(i5273[7], i5273[8], 0, i5272, 'm_TargetGraphic')
  return i5272
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i5274 = root || request.c( 'JumpButton' )
  var i5275 = data
  request.r(i5275[0], i5275[1], 0, i5274, 'character')
  return i5274
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i5276 = root || request.c( 'PlayableJoystick' )
  var i5277 = data
  i5276.handleRange = i5277[0]
  i5276.deadZone = i5277[1]
  i5276.floating = !!i5277[2]
  request.r(i5277[3], i5277[4], 0, i5276, 'background')
  request.r(i5277[5], i5277[6], 0, i5276, 'knob')
  return i5276
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i5278 = root || request.c( 'FMCharacter' )
  var i5279 = data
  request.r(i5279[0], i5279[1], 0, i5278, 'planetTransform')
  request.r(i5279[2], i5279[3], 0, i5278, 'animator')
  request.r(i5279[4], i5279[5], 0, i5278, 'joystick')
  i5278._rotationRate = i5279[6]
  i5278._maxWalkSpeed = i5279[7]
  i5278._maxAcceleration = i5279[8]
  i5278._brakingDecelerationWalking = i5279[9]
  i5278._airControl = i5279[10]
  i5278._jumpImpulse = i5279[11]
  i5278._gravity = new pc.Vec3( i5279[12], i5279[13], i5279[14] )
  i5278._gravityScale = i5279[15]
  request.r(i5279[16], i5279[17], 0, i5278, '_camera')
  i5278.jumpSound = request.d('FMAudio', i5279[18], i5278.jumpSound)
  i5278.stepHeight = i5279[19]
  return i5278
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i5280 = root || request.c( 'FM3rdInput' )
  var i5281 = data
  request.r(i5281[0], i5281[1], 0, i5280, 'followTarget')
  i5280.followDistance = i5281[2]
  i5280.followMinDistance = i5281[3]
  i5280.followMaxDistance = i5281[4]
  i5280.maxPitch = i5281[5]
  i5280.minPitch = i5281[6]
  i5280.invertLook = !!i5281[7]
  i5280.lookSensitivity = new pc.Vec2( i5281[8], i5281[9] )
  request.r(i5281[10], i5281[11], 0, i5280, 'planetTransform')
  i5280.cameraDistance = i5281[12]
  i5280.cameraRadius = i5281[13]
  request.r(i5281[14], i5281[15], 0, i5280, 'cam')
  request.r(i5281[16], i5281[17], 0, i5280, 'lookArea')
  i5280.extraRoll = i5281[18]
  i5280.autoReturnDelay = i5281[19]
  i5280.autoReturnSpeed = i5281[20]
  i5280.defaultPitch = i5281[21]
  i5280.enableAutoReturn = !!i5281[22]
  i5280.forwardSpeedMultiplier = i5281[23]
  i5280.backwardSpeedMultiplier = i5281[24]
  return i5280
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i5282 = root || request.c( 'FindMonsterPlayerControl' )
  var i5283 = data
  request.r(i5283[0], i5283[1], 0, i5282, 'playerSO')
  request.r(i5283[2], i5283[3], 0, i5282, 'playerBase')
  request.r(i5283[4], i5283[5], 0, i5282, 'morphRoot')
  request.r(i5283[6], i5283[7], 0, i5282, 'poopFx')
  request.r(i5283[8], i5283[9], 0, i5282, 'poopRoot')
  request.r(i5283[10], i5283[11], 0, i5282, 'trailSpeed')
  i5282.popSound = request.d('FMAudio', i5283[12], i5282.popSound)
  return i5282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i5284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i5285 = data
  i5284.enabled = !!i5285[0]
  i5284.center = new pc.Vec3( i5285[1], i5285[2], i5285[3] )
  i5284.radius = i5285[4]
  i5284.height = i5285[5]
  i5284.minMoveDistance = i5285[6]
  i5284.skinWidth = i5285[7]
  i5284.enableOverlapRecovery = !!i5285[8]
  return i5284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i5286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i5287 = data
  request.r(i5287[0], i5287[1], 0, i5286, 'animatorController')
  request.r(i5287[2], i5287[3], 0, i5286, 'avatar')
  i5286.updateMode = i5287[4]
  i5286.hasTransformHierarchy = !!i5287[5]
  i5286.applyRootMotion = !!i5287[6]
  var i5289 = i5287[7]
  var i5288 = []
  for(var i = 0; i < i5289.length; i += 2) {
  request.r(i5289[i + 0], i5289[i + 1], 2, i5288, '')
  }
  i5286.humanBones = i5288
  i5286.enabled = !!i5287[8]
  return i5286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i5292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i5293 = data
  request.r(i5293[0], i5293[1], 0, i5292, 'sharedMesh')
  var i5295 = i5293[2]
  var i5294 = []
  for(var i = 0; i < i5295.length; i += 2) {
  request.r(i5295[i + 0], i5295[i + 1], 2, i5294, '')
  }
  i5292.bones = i5294
  i5292.updateWhenOffscreen = !!i5293[3]
  i5292.localBounds = i5293[4]
  request.r(i5293[5], i5293[6], 0, i5292, 'rootBone')
  var i5297 = i5293[7]
  var i5296 = []
  for(var i = 0; i < i5297.length; i += 1) {
    i5296.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i5297[i + 0]) );
  }
  i5292.blendShapesWeights = i5296
  i5292.enabled = !!i5293[8]
  request.r(i5293[9], i5293[10], 0, i5292, 'sharedMaterial')
  var i5299 = i5293[11]
  var i5298 = []
  for(var i = 0; i < i5299.length; i += 2) {
  request.r(i5299[i + 0], i5299[i + 1], 2, i5298, '')
  }
  i5292.sharedMaterials = i5298
  i5292.receiveShadows = !!i5293[12]
  i5292.shadowCastingMode = i5293[13]
  i5292.sortingLayerID = i5293[14]
  i5292.sortingOrder = i5293[15]
  i5292.lightmapIndex = i5293[16]
  i5292.lightmapSceneIndex = i5293[17]
  i5292.lightmapScaleOffset = new pc.Vec4( i5293[18], i5293[19], i5293[20], i5293[21] )
  i5292.lightProbeUsage = i5293[22]
  i5292.reflectionProbeUsage = i5293[23]
  return i5292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i5302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i5303 = data
  i5302.weight = i5303[0]
  return i5302
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i5304 = root || request.c( 'CharacterFootstep' )
  var i5305 = data
  request.r(i5305[0], i5305[1], 0, i5304, 'ecmCharacter')
  i5304.audioSource = request.d('FMAudio', i5305[2], i5304.audioSource)
  i5304.speed = i5305[3]
  return i5304
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i5306 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i5307 = data
  request.r(i5307[0], i5307[1], 0, i5306, 'm_FirstSelected')
  i5306.m_sendNavigationEvents = !!i5307[2]
  i5306.m_DragThreshold = i5307[3]
  return i5306
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i5308 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i5309 = data
  i5308.m_HorizontalAxis = i5309[0]
  i5308.m_VerticalAxis = i5309[1]
  i5308.m_SubmitButton = i5309[2]
  i5308.m_CancelButton = i5309[3]
  i5308.m_InputActionsPerSecond = i5309[4]
  i5308.m_RepeatDelay = i5309[5]
  i5308.m_ForceModuleActive = !!i5309[6]
  i5308.m_SendPointerHoverToParent = !!i5309[7]
  return i5308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i5310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i5311 = data
  request.r(i5311[0], i5311[1], 0, i5310, 'clip')
  request.r(i5311[2], i5311[3], 0, i5310, 'outputAudioMixerGroup')
  i5310.playOnAwake = !!i5311[4]
  i5310.loop = !!i5311[5]
  i5310.time = i5311[6]
  i5310.volume = i5311[7]
  i5310.pitch = i5311[8]
  i5310.enabled = !!i5311[9]
  return i5310
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i5312 = root || request.c( 'PlayableAudio' )
  var i5313 = data
  request.r(i5313[0], i5313[1], 0, i5312, 'source')
  request.r(i5313[2], i5313[3], 0, i5312, 'buttonClick')
  return i5312
}

Deserializers["LunaController"] = function (request, data, root) {
  var i5314 = root || request.c( 'LunaController' )
  var i5315 = data
  i5314.LimitTimePlay = !!i5315[0]
  i5314.TimePlay = i5315[1]
  request.r(i5315[2], i5315[3], 0, i5314, 'BGM')
  request.r(i5315[4], i5315[5], 0, i5314, 'musicSource')
  i5314.musicVolume = i5315[6]
  var i5317 = i5315[7]
  var i5316 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i5317.length; i += 2) {
  request.r(i5317[i + 0], i5317[i + 1], 1, i5316, '')
  }
  i5314.CTA = i5316
  request.r(i5315[8], i5315[9], 0, i5314, 'endCard')
  request.r(i5315[10], i5315[11], 0, i5314, 'endUI')
  return i5314
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i5320 = root || request.c( 'PointerHand' )
  var i5321 = data
  request.r(i5321[0], i5321[1], 0, i5320, 'pivot')
  request.r(i5321[2], i5321[3], 0, i5320, 'visual')
  request.r(i5321[4], i5321[5], 0, i5320, 'ripple')
  i5320.height = i5321[6]
  i5320.fingerDirection = new pc.Vec2( i5321[7], i5321[8] )
  i5320.cycle = i5321[9]
  i5320.pause = i5321[10]
  i5320.liftDistance = i5321[11]
  i5320.rippleScale = i5321[12]
  i5320.appearDuration = i5321[13]
  return i5320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i5322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i5323 = data
  i5322.color = new pc.Color(i5323[0], i5323[1], i5323[2], i5323[3])
  request.r(i5323[4], i5323[5], 0, i5322, 'sprite')
  i5322.flipX = !!i5323[6]
  i5322.flipY = !!i5323[7]
  i5322.drawMode = i5323[8]
  i5322.size = new pc.Vec2( i5323[9], i5323[10] )
  i5322.tileMode = i5323[11]
  i5322.adaptiveModeThreshold = i5323[12]
  i5322.maskInteraction = i5323[13]
  i5322.spriteSortPoint = i5323[14]
  i5322.enabled = !!i5323[15]
  request.r(i5323[16], i5323[17], 0, i5322, 'sharedMaterial')
  var i5325 = i5323[18]
  var i5324 = []
  for(var i = 0; i < i5325.length; i += 2) {
  request.r(i5325[i + 0], i5325[i + 1], 2, i5324, '')
  }
  i5322.sharedMaterials = i5324
  i5322.receiveShadows = !!i5323[19]
  i5322.shadowCastingMode = i5323[20]
  i5322.sortingLayerID = i5323[21]
  i5322.sortingOrder = i5323[22]
  i5322.lightmapIndex = i5323[23]
  i5322.lightmapSceneIndex = i5323[24]
  i5322.lightmapScaleOffset = new pc.Vec4( i5323[25], i5323[26], i5323[27], i5323[28] )
  i5322.lightProbeUsage = i5323[29]
  i5322.reflectionProbeUsage = i5323[30]
  return i5322
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i5326 = root || request.c( 'ShineBurst' )
  var i5327 = data
  request.r(i5327[0], i5327[1], 0, i5326, 'sprite')
  i5326.duration = i5327[2]
  i5326.startScale = i5327[3]
  i5326.endScale = i5327[4]
  return i5326
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i5328 = root || request.c( 'ScreenTransition' )
  var i5329 = data
  request.r(i5329[0], i5329[1], 0, i5328, 'overlay')
  request.r(i5329[2], i5329[3], 0, i5328, 'glow')
  request.r(i5329[4], i5329[5], 0, i5328, 'swirl')
  request.r(i5329[6], i5329[7], 0, i5328, 'swirlInner')
  request.r(i5329[8], i5329[9], 0, i5328, 'flash')
  var i5331 = i5329[10]
  var i5330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i5331.length; i += 2) {
  request.r(i5331[i + 0], i5331[i + 1], 1, i5330, '')
  }
  i5328.sparkles = i5330
  request.r(i5329[11], i5329[12], 0, i5328, 'vortex')
  var i5333 = i5329[13]
  var i5332 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i5333.length; i += 2) {
  request.r(i5333[i + 0], i5333[i + 1], 1, i5332, '')
  }
  i5328.vortexArms = i5332
  i5328.coverDuration = i5329[14]
  i5328.holdDuration = i5329[15]
  i5328.revealDuration = i5329[16]
  i5328.swirlSpeed = i5329[17]
  i5328.swirlMaxScale = i5329[18]
  i5328.sparkleRadius = i5329[19]
  i5328.sparkleInnerRadius = i5329[20]
  i5328.overlayPulseColor = new pc.Color(i5329[21], i5329[22], i5329[23], i5329[24])
  i5328.vortexSpeed = i5329[25]
  i5328.sparkleSpin = i5329[26]
  request.r(i5329[27], i5329[28], 0, i5328, 'warpCamera')
  i5328.warpFov = i5329[29]
  request.r(i5329[30], i5329[31], 0, i5328, 'cameraRig')
  i5328.rollDegrees = i5329[32]
  return i5328
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i5336 = root || request.c( 'MorphHuntStory' )
  var i5337 = data
  request.r(i5337[0], i5337[1], 0, i5336, 'player')
  request.r(i5337[2], i5337[3], 0, i5336, 'look')
  i5336.openingView = new pc.Vec2( i5337[4], i5337[5] )
  request.r(i5337[6], i5337[7], 0, i5336, 'jumpPoint')
  i5336.jumpPromptRadius = i5337[8]
  request.r(i5337[9], i5337[10], 0, i5336, 'track')
  request.r(i5337[11], i5337[12], 0, i5336, 'bee')
  request.r(i5337[13], i5337[14], 0, i5336, 'storyText')
  request.r(i5337[15], i5337[16], 0, i5336, 'unlockText')
  request.r(i5337[17], i5337[18], 0, i5336, 'shine')
  i5336.challenge = i5337[19]
  return i5336
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i5338 = root || request.c( 'ControlsTutorial' )
  var i5339 = data
  request.r(i5339[0], i5339[1], 0, i5338, 'player')
  request.r(i5339[2], i5339[3], 0, i5338, 'look')
  request.r(i5339[4], i5339[5], 0, i5338, 'hand')
  request.r(i5339[6], i5339[7], 0, i5338, 'text')
  request.r(i5339[8], i5339[9], 0, i5338, 'viewFrom')
  request.r(i5339[10], i5339[11], 0, i5338, 'viewTo')
  request.r(i5339[12], i5339[13], 0, i5338, 'joystickRing')
  request.r(i5339[14], i5339[15], 0, i5338, 'jumpButton')
  i5338.viewText = i5339[16]
  i5338.moveText = i5339[17]
  i5338.jumpText = i5339[18]
  i5338.lookDegrees = i5339[19]
  i5338.moveDistance = i5339[20]
  i5338.jumps = i5339[21]
  i5338.jumpStep = !!i5339[22]
  i5338.startDelay = i5339[23]
  i5338.stepGap = i5339[24]
  i5338.swipeDuration = i5339[25]
  i5338.joystickSwipe = i5339[26]
  return i5338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i5340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i5341 = data
  i5340.type = i5341[0]
  i5340.color = new pc.Color(i5341[1], i5341[2], i5341[3], i5341[4])
  i5340.cullingMask = i5341[5]
  i5340.intensity = i5341[6]
  i5340.range = i5341[7]
  i5340.spotAngle = i5341[8]
  i5340.shadows = i5341[9]
  i5340.shadowNormalBias = i5341[10]
  i5340.shadowBias = i5341[11]
  i5340.shadowStrength = i5341[12]
  i5340.shadowResolution = i5341[13]
  i5340.lightmapBakeType = i5341[14]
  i5340.renderMode = i5341[15]
  request.r(i5341[16], i5341[17], 0, i5340, 'cookie')
  i5340.cookieSize = i5341[18]
  i5340.shadowNearPlane = i5341[19]
  i5340.occlusionMaskChannel = i5341[20]
  i5340.isBaked = !!i5341[21]
  i5340.mixedLightingMode = i5341[22]
  i5340.enabled = !!i5341[23]
  return i5340
}

Deserializers["Billboard"] = function (request, data, root) {
  var i5342 = root || request.c( 'Billboard' )
  var i5343 = data
  i5342.distanceToBillborad = i5343[0]
  i5342.bobAmplitude = i5343[1]
  i5342.bobPeriod = i5343[2]
  return i5342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i5344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i5345 = data
  i5344.ambientIntensity = i5345[0]
  i5344.reflectionIntensity = i5345[1]
  i5344.ambientMode = i5345[2]
  i5344.ambientLight = new pc.Color(i5345[3], i5345[4], i5345[5], i5345[6])
  i5344.ambientSkyColor = new pc.Color(i5345[7], i5345[8], i5345[9], i5345[10])
  i5344.ambientGroundColor = new pc.Color(i5345[11], i5345[12], i5345[13], i5345[14])
  i5344.ambientEquatorColor = new pc.Color(i5345[15], i5345[16], i5345[17], i5345[18])
  i5344.fogColor = new pc.Color(i5345[19], i5345[20], i5345[21], i5345[22])
  i5344.fogEndDistance = i5345[23]
  i5344.fogStartDistance = i5345[24]
  i5344.fogDensity = i5345[25]
  i5344.fog = !!i5345[26]
  request.r(i5345[27], i5345[28], 0, i5344, 'skybox')
  i5344.fogMode = i5345[29]
  var i5347 = i5345[30]
  var i5346 = []
  for(var i = 0; i < i5347.length; i += 1) {
    i5346.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i5347[i + 0]) );
  }
  i5344.lightmaps = i5346
  i5344.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i5345[31], i5344.lightProbes)
  i5344.lightmapsMode = i5345[32]
  i5344.mixedBakeMode = i5345[33]
  i5344.environmentLightingMode = i5345[34]
  i5344.ambientProbe = new pc.SphericalHarmonicsL2(i5345[35])
  request.r(i5345[36], i5345[37], 0, i5344, 'customReflection')
  request.r(i5345[38], i5345[39], 0, i5344, 'defaultReflection')
  i5344.defaultReflectionMode = i5345[40]
  i5344.defaultReflectionResolution = i5345[41]
  i5344.sunLightObjectId = i5345[42]
  i5344.pixelLightCount = i5345[43]
  i5344.defaultReflectionHDR = !!i5345[44]
  i5344.hasLightDataAsset = !!i5345[45]
  i5344.hasManualGenerate = !!i5345[46]
  return i5344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i5350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i5351 = data
  request.r(i5351[0], i5351[1], 0, i5350, 'lightmapColor')
  request.r(i5351[2], i5351[3], 0, i5350, 'lightmapDirection')
  request.r(i5351[4], i5351[5], 0, i5350, 'shadowMask')
  return i5350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i5352 = root || new UnityEngine.LightProbes()
  var i5353 = data
  return i5352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i5358 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i5359 = data
  var i5361 = i5359[0]
  var i5360 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i5361.length; i += 1) {
    i5360.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i5361[i + 0]));
  }
  i5358.ShaderCompilationErrors = i5360
  i5358.name = i5359[1]
  i5358.guid = i5359[2]
  var i5363 = i5359[3]
  var i5362 = []
  for(var i = 0; i < i5363.length; i += 1) {
    i5362.push( i5363[i + 0] );
  }
  i5358.shaderDefinedKeywords = i5362
  var i5365 = i5359[4]
  var i5364 = []
  for(var i = 0; i < i5365.length; i += 1) {
    i5364.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i5365[i + 0]) );
  }
  i5358.passes = i5364
  var i5367 = i5359[5]
  var i5366 = []
  for(var i = 0; i < i5367.length; i += 1) {
    i5366.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i5367[i + 0]) );
  }
  i5358.usePasses = i5366
  var i5369 = i5359[6]
  var i5368 = []
  for(var i = 0; i < i5369.length; i += 1) {
    i5368.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i5369[i + 0]) );
  }
  i5358.defaultParameterValues = i5368
  request.r(i5359[7], i5359[8], 0, i5358, 'unityFallbackShader')
  i5358.readDepth = !!i5359[9]
  i5358.hasDepthOnlyPass = !!i5359[10]
  i5358.isCreatedByShaderGraph = !!i5359[11]
  i5358.disableBatching = !!i5359[12]
  i5358.compiled = !!i5359[13]
  return i5358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i5372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i5373 = data
  i5372.shaderName = i5373[0]
  i5372.errorMessage = i5373[1]
  return i5372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i5378 = root || new pc.UnityShaderPass()
  var i5379 = data
  i5378.id = i5379[0]
  i5378.subShaderIndex = i5379[1]
  i5378.name = i5379[2]
  i5378.passType = i5379[3]
  i5378.grabPassTextureName = i5379[4]
  i5378.usePass = !!i5379[5]
  i5378.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[6], i5378.zTest)
  i5378.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[7], i5378.zWrite)
  i5378.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[8], i5378.culling)
  i5378.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5379[9], i5378.blending)
  i5378.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5379[10], i5378.alphaBlending)
  i5378.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[11], i5378.colorWriteMask)
  i5378.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[12], i5378.offsetUnits)
  i5378.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[13], i5378.offsetFactor)
  i5378.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[14], i5378.stencilRef)
  i5378.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[15], i5378.stencilReadMask)
  i5378.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5379[16], i5378.stencilWriteMask)
  i5378.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5379[17], i5378.stencilOp)
  i5378.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5379[18], i5378.stencilOpFront)
  i5378.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5379[19], i5378.stencilOpBack)
  var i5381 = i5379[20]
  var i5380 = []
  for(var i = 0; i < i5381.length; i += 1) {
    i5380.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i5381[i + 0]) );
  }
  i5378.tags = i5380
  var i5383 = i5379[21]
  var i5382 = []
  for(var i = 0; i < i5383.length; i += 1) {
    i5382.push( i5383[i + 0] );
  }
  i5378.passDefinedKeywords = i5382
  var i5385 = i5379[22]
  var i5384 = []
  for(var i = 0; i < i5385.length; i += 1) {
    i5384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i5385[i + 0]) );
  }
  i5378.passDefinedKeywordGroups = i5384
  var i5387 = i5379[23]
  var i5386 = []
  for(var i = 0; i < i5387.length; i += 1) {
    i5386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5387[i + 0]) );
  }
  i5378.variants = i5386
  var i5389 = i5379[24]
  var i5388 = []
  for(var i = 0; i < i5389.length; i += 1) {
    i5388.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5389[i + 0]) );
  }
  i5378.excludedVariants = i5388
  i5378.hasDepthReader = !!i5379[25]
  return i5378
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i5390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i5391 = data
  i5390.val = i5391[0]
  i5390.name = i5391[1]
  return i5390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i5392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i5393 = data
  i5392.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5393[0], i5392.src)
  i5392.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5393[1], i5392.dst)
  i5392.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5393[2], i5392.op)
  return i5392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i5394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i5395 = data
  i5394.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5395[0], i5394.pass)
  i5394.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5395[1], i5394.fail)
  i5394.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5395[2], i5394.zFail)
  i5394.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5395[3], i5394.comp)
  return i5394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i5398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i5399 = data
  i5398.name = i5399[0]
  i5398.value = i5399[1]
  return i5398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i5402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i5403 = data
  var i5405 = i5403[0]
  var i5404 = []
  for(var i = 0; i < i5405.length; i += 1) {
    i5404.push( i5405[i + 0] );
  }
  i5402.keywords = i5404
  i5402.hasDiscard = !!i5403[1]
  return i5402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i5408 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i5409 = data
  i5408.passId = i5409[0]
  i5408.subShaderIndex = i5409[1]
  var i5411 = i5409[2]
  var i5410 = []
  for(var i = 0; i < i5411.length; i += 1) {
    i5410.push( i5411[i + 0] );
  }
  i5408.keywords = i5410
  i5408.vertexProgram = i5409[3]
  i5408.fragmentProgram = i5409[4]
  i5408.exportedForWebGl2 = !!i5409[5]
  i5408.readDepth = !!i5409[6]
  return i5408
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i5414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i5415 = data
  request.r(i5415[0], i5415[1], 0, i5414, 'shader')
  i5414.pass = i5415[2]
  return i5414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i5418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i5419 = data
  i5418.name = i5419[0]
  i5418.type = i5419[1]
  i5418.value = new pc.Vec4( i5419[2], i5419[3], i5419[4], i5419[5] )
  i5418.textureValue = i5419[6]
  i5418.shaderPropertyFlag = i5419[7]
  return i5418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i5420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i5421 = data
  i5420.name = i5421[0]
  request.r(i5421[1], i5421[2], 0, i5420, 'texture')
  i5420.aabb = i5421[3]
  i5420.vertices = i5421[4]
  i5420.triangles = i5421[5]
  i5420.textureRect = UnityEngine.Rect.MinMaxRect(i5421[6], i5421[7], i5421[8], i5421[9])
  i5420.packedRect = UnityEngine.Rect.MinMaxRect(i5421[10], i5421[11], i5421[12], i5421[13])
  i5420.border = new pc.Vec4( i5421[14], i5421[15], i5421[16], i5421[17] )
  i5420.transparency = i5421[18]
  i5420.bounds = i5421[19]
  i5420.pixelsPerUnit = i5421[20]
  i5420.textureWidth = i5421[21]
  i5420.textureHeight = i5421[22]
  i5420.nativeSize = new pc.Vec2( i5421[23], i5421[24] )
  i5420.pivot = new pc.Vec2( i5421[25], i5421[26] )
  i5420.textureRectOffset = new pc.Vec2( i5421[27], i5421[28] )
  return i5420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i5422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i5423 = data
  i5422.name = i5423[0]
  return i5422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i5424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i5425 = data
  i5424.name = i5425[0]
  i5424.wrapMode = i5425[1]
  i5424.isLooping = !!i5425[2]
  i5424.length = i5425[3]
  var i5427 = i5425[4]
  var i5426 = []
  for(var i = 0; i < i5427.length; i += 1) {
    i5426.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i5427[i + 0]) );
  }
  i5424.curves = i5426
  var i5429 = i5425[5]
  var i5428 = []
  for(var i = 0; i < i5429.length; i += 1) {
    i5428.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i5429[i + 0]) );
  }
  i5424.events = i5428
  i5424.halfPrecision = !!i5425[6]
  i5424._frameRate = i5425[7]
  i5424.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i5425[8], i5424.localBounds)
  i5424.hasMuscleCurves = !!i5425[9]
  var i5431 = i5425[10]
  var i5430 = []
  for(var i = 0; i < i5431.length; i += 1) {
    i5430.push( i5431[i + 0] );
  }
  i5424.clipMuscleConstant = i5430
  i5424.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i5425[11], i5424.clipBindingConstant)
  return i5424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i5434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i5435 = data
  i5434.path = i5435[0]
  i5434.hash = i5435[1]
  i5434.componentType = i5435[2]
  i5434.property = i5435[3]
  i5434.keys = i5435[4]
  var i5437 = i5435[5]
  var i5436 = []
  for(var i = 0; i < i5437.length; i += 1) {
    i5436.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i5437[i + 0]) );
  }
  i5434.objectReferenceKeys = i5436
  return i5434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i5440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i5441 = data
  i5440.time = i5441[0]
  request.r(i5441[1], i5441[2], 0, i5440, 'value')
  return i5440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i5444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i5445 = data
  i5444.functionName = i5445[0]
  i5444.floatParameter = i5445[1]
  i5444.intParameter = i5445[2]
  i5444.stringParameter = i5445[3]
  request.r(i5445[4], i5445[5], 0, i5444, 'objectReferenceParameter')
  i5444.time = i5445[6]
  return i5444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i5446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i5447 = data
  i5446.center = new pc.Vec3( i5447[0], i5447[1], i5447[2] )
  i5446.extends = new pc.Vec3( i5447[3], i5447[4], i5447[5] )
  return i5446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i5450 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i5451 = data
  var i5453 = i5451[0]
  var i5452 = []
  for(var i = 0; i < i5453.length; i += 1) {
    i5452.push( i5453[i + 0] );
  }
  i5450.genericBindings = i5452
  var i5455 = i5451[1]
  var i5454 = []
  for(var i = 0; i < i5455.length; i += 1) {
    i5454.push( i5455[i + 0] );
  }
  i5450.pptrCurveMapping = i5454
  return i5450
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i5456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i5457 = data
  i5456.name = i5457[0]
  var i5459 = i5457[1]
  var i5458 = []
  for(var i = 0; i < i5459.length; i += 1) {
    i5458.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i5459[i + 0]) );
  }
  i5456.layers = i5458
  var i5461 = i5457[2]
  var i5460 = []
  for(var i = 0; i < i5461.length; i += 1) {
    i5460.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i5461[i + 0]) );
  }
  i5456.parameters = i5460
  i5456.animationClips = i5457[3]
  i5456.avatarUnsupported = i5457[4]
  return i5456
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i5464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i5465 = data
  i5464.name = i5465[0]
  i5464.defaultWeight = i5465[1]
  i5464.blendingMode = i5465[2]
  i5464.avatarMask = i5465[3]
  i5464.syncedLayerIndex = i5465[4]
  i5464.syncedLayerAffectsTiming = !!i5465[5]
  i5464.syncedLayers = i5465[6]
  i5464.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5465[7], i5464.stateMachine)
  return i5464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i5466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i5467 = data
  i5466.id = i5467[0]
  i5466.name = i5467[1]
  i5466.path = i5467[2]
  var i5469 = i5467[3]
  var i5468 = []
  for(var i = 0; i < i5469.length; i += 1) {
    i5468.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i5469[i + 0]) );
  }
  i5466.states = i5468
  var i5471 = i5467[4]
  var i5470 = []
  for(var i = 0; i < i5471.length; i += 1) {
    i5470.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5471[i + 0]) );
  }
  i5466.machines = i5470
  var i5473 = i5467[5]
  var i5472 = []
  for(var i = 0; i < i5473.length; i += 1) {
    i5472.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5473[i + 0]) );
  }
  i5466.entryStateTransitions = i5472
  var i5475 = i5467[6]
  var i5474 = []
  for(var i = 0; i < i5475.length; i += 1) {
    i5474.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5475[i + 0]) );
  }
  i5466.exitStateTransitions = i5474
  var i5477 = i5467[7]
  var i5476 = []
  for(var i = 0; i < i5477.length; i += 1) {
    i5476.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5477[i + 0]) );
  }
  i5466.anyStateTransitions = i5476
  i5466.defaultStateId = i5467[8]
  return i5466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i5480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i5481 = data
  i5480.id = i5481[0]
  i5480.name = i5481[1]
  i5480.cycleOffset = i5481[2]
  i5480.cycleOffsetParameter = i5481[3]
  i5480.cycleOffsetParameterActive = !!i5481[4]
  i5480.mirror = !!i5481[5]
  i5480.mirrorParameter = i5481[6]
  i5480.mirrorParameterActive = !!i5481[7]
  i5480.motionId = i5481[8]
  i5480.nameHash = i5481[9]
  i5480.fullPathHash = i5481[10]
  i5480.speed = i5481[11]
  i5480.speedParameter = i5481[12]
  i5480.speedParameterActive = !!i5481[13]
  i5480.tag = i5481[14]
  i5480.tagHash = i5481[15]
  i5480.writeDefaultValues = !!i5481[16]
  var i5483 = i5481[17]
  var i5482 = []
  for(var i = 0; i < i5483.length; i += 2) {
  request.r(i5483[i + 0], i5483[i + 1], 2, i5482, '')
  }
  i5480.behaviours = i5482
  var i5485 = i5481[18]
  var i5484 = []
  for(var i = 0; i < i5485.length; i += 1) {
    i5484.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5485[i + 0]) );
  }
  i5480.transitions = i5484
  return i5480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i5490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i5491 = data
  i5490.fullPath = i5491[0]
  i5490.canTransitionToSelf = !!i5491[1]
  i5490.duration = i5491[2]
  i5490.exitTime = i5491[3]
  i5490.hasExitTime = !!i5491[4]
  i5490.hasFixedDuration = !!i5491[5]
  i5490.interruptionSource = i5491[6]
  i5490.offset = i5491[7]
  i5490.orderedInterruption = !!i5491[8]
  i5490.destinationStateId = i5491[9]
  i5490.isExit = !!i5491[10]
  i5490.mute = !!i5491[11]
  i5490.solo = !!i5491[12]
  var i5493 = i5491[13]
  var i5492 = []
  for(var i = 0; i < i5493.length; i += 1) {
    i5492.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5493[i + 0]) );
  }
  i5490.conditions = i5492
  return i5490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i5496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i5497 = data
  i5496.mode = i5497[0]
  i5496.parameter = i5497[1]
  i5496.threshold = i5497[2]
  return i5496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i5502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i5503 = data
  i5502.destinationStateId = i5503[0]
  i5502.isExit = !!i5503[1]
  i5502.mute = !!i5503[2]
  i5502.solo = !!i5503[3]
  var i5505 = i5503[4]
  var i5504 = []
  for(var i = 0; i < i5505.length; i += 1) {
    i5504.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5505[i + 0]) );
  }
  i5502.conditions = i5504
  return i5502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i5508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i5509 = data
  i5508.defaultBool = !!i5509[0]
  i5508.defaultFloat = i5509[1]
  i5508.defaultInt = i5509[2]
  i5508.name = i5509[3]
  i5508.nameHash = i5509[4]
  i5508.type = i5509[5]
  return i5508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i5510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i5511 = data
  i5510.name = i5511[0]
  i5510.bytes64 = i5511[1]
  i5510.data = i5511[2]
  return i5510
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i5512 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i5513 = data
  i5512.normalStyle = i5513[0]
  i5512.normalSpacingOffset = i5513[1]
  i5512.boldStyle = i5513[2]
  i5512.boldSpacing = i5513[3]
  i5512.italicStyle = i5513[4]
  i5512.tabSize = i5513[5]
  request.r(i5513[6], i5513[7], 0, i5512, 'atlas')
  i5512.m_SourceFontFileGUID = i5513[8]
  i5512.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i5513[9], i5512.m_CreationSettings)
  request.r(i5513[10], i5513[11], 0, i5512, 'm_SourceFontFile')
  i5512.m_SourceFontFilePath = i5513[12]
  i5512.m_AtlasPopulationMode = i5513[13]
  i5512.InternalDynamicOS = !!i5513[14]
  var i5515 = i5513[15]
  var i5514 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i5515.length; i += 1) {
    i5514.add(request.d('UnityEngine.TextCore.Glyph', i5515[i + 0]));
  }
  i5512.m_GlyphTable = i5514
  var i5517 = i5513[16]
  var i5516 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i5517.length; i += 1) {
    i5516.add(request.d('TMPro.TMP_Character', i5517[i + 0]));
  }
  i5512.m_CharacterTable = i5516
  var i5519 = i5513[17]
  var i5518 = []
  for(var i = 0; i < i5519.length; i += 2) {
  request.r(i5519[i + 0], i5519[i + 1], 2, i5518, '')
  }
  i5512.m_AtlasTextures = i5518
  i5512.m_AtlasTextureIndex = i5513[18]
  i5512.m_IsMultiAtlasTexturesEnabled = !!i5513[19]
  i5512.m_GetFontFeatures = !!i5513[20]
  i5512.m_ClearDynamicDataOnBuild = !!i5513[21]
  i5512.m_AtlasWidth = i5513[22]
  i5512.m_AtlasHeight = i5513[23]
  i5512.m_AtlasPadding = i5513[24]
  i5512.m_AtlasRenderMode = i5513[25]
  var i5521 = i5513[26]
  var i5520 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5521.length; i += 1) {
    i5520.add(request.d('UnityEngine.TextCore.GlyphRect', i5521[i + 0]));
  }
  i5512.m_UsedGlyphRects = i5520
  var i5523 = i5513[27]
  var i5522 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5523.length; i += 1) {
    i5522.add(request.d('UnityEngine.TextCore.GlyphRect', i5523[i + 0]));
  }
  i5512.m_FreeGlyphRects = i5522
  i5512.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i5513[28], i5512.m_FontFeatureTable)
  i5512.m_ShouldReimportFontFeatures = !!i5513[29]
  var i5525 = i5513[30]
  var i5524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5525.length; i += 2) {
  request.r(i5525[i + 0], i5525[i + 1], 1, i5524, '')
  }
  i5512.m_FallbackFontAssetTable = i5524
  var i5527 = i5513[31]
  var i5526 = []
  for(var i = 0; i < i5527.length; i += 1) {
    i5526.push( request.d('TMPro.TMP_FontWeightPair', i5527[i + 0]) );
  }
  i5512.m_FontWeightTable = i5526
  var i5529 = i5513[32]
  var i5528 = []
  for(var i = 0; i < i5529.length; i += 1) {
    i5528.push( request.d('TMPro.TMP_FontWeightPair', i5529[i + 0]) );
  }
  i5512.fontWeights = i5528
  i5512.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i5513[33], i5512.m_fontInfo)
  var i5531 = i5513[34]
  var i5530 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i5531.length; i += 1) {
    i5530.add(request.d('TMPro.TMP_Glyph', i5531[i + 0]));
  }
  i5512.m_glyphInfoList = i5530
  i5512.m_KerningTable = request.d('TMPro.KerningTable', i5513[35], i5512.m_KerningTable)
  var i5533 = i5513[36]
  var i5532 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5533.length; i += 2) {
  request.r(i5533[i + 0], i5533[i + 1], 1, i5532, '')
  }
  i5512.fallbackFontAssets = i5532
  i5512.m_Version = i5513[37]
  i5512.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5513[38], i5512.m_FaceInfo)
  request.r(i5513[39], i5513[40], 0, i5512, 'm_Material')
  return i5512
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i5534 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i5535 = data
  i5534.sourceFontFileName = i5535[0]
  i5534.sourceFontFileGUID = i5535[1]
  i5534.faceIndex = i5535[2]
  i5534.pointSizeSamplingMode = i5535[3]
  i5534.pointSize = i5535[4]
  i5534.padding = i5535[5]
  i5534.paddingMode = i5535[6]
  i5534.packingMode = i5535[7]
  i5534.atlasWidth = i5535[8]
  i5534.atlasHeight = i5535[9]
  i5534.characterSetSelectionMode = i5535[10]
  i5534.characterSequence = i5535[11]
  i5534.referencedFontAssetGUID = i5535[12]
  i5534.referencedTextAssetGUID = i5535[13]
  i5534.fontStyle = i5535[14]
  i5534.fontStyleModifier = i5535[15]
  i5534.renderMode = i5535[16]
  i5534.includeFontFeatures = !!i5535[17]
  return i5534
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i5538 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i5539 = data
  i5538.m_Index = i5539[0]
  i5538.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5539[1], i5538.m_Metrics)
  i5538.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5539[2], i5538.m_GlyphRect)
  i5538.m_Scale = i5539[3]
  i5538.m_AtlasIndex = i5539[4]
  i5538.m_ClassDefinitionType = i5539[5]
  return i5538
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i5540 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i5541 = data
  i5540.m_Width = i5541[0]
  i5540.m_Height = i5541[1]
  i5540.m_HorizontalBearingX = i5541[2]
  i5540.m_HorizontalBearingY = i5541[3]
  i5540.m_HorizontalAdvance = i5541[4]
  return i5540
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i5542 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i5543 = data
  i5542.m_X = i5543[0]
  i5542.m_Y = i5543[1]
  i5542.m_Width = i5543[2]
  i5542.m_Height = i5543[3]
  return i5542
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i5546 = root || request.c( 'TMPro.TMP_Character' )
  var i5547 = data
  i5546.m_ElementType = i5547[0]
  i5546.m_Unicode = i5547[1]
  i5546.m_GlyphIndex = i5547[2]
  i5546.m_Scale = i5547[3]
  return i5546
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i5552 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i5553 = data
  var i5555 = i5553[0]
  var i5554 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i5555.length; i += 1) {
    i5554.add(request.d('TMPro.MultipleSubstitutionRecord', i5555[i + 0]));
  }
  i5552.m_MultipleSubstitutionRecords = i5554
  var i5557 = i5553[1]
  var i5556 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i5557.length; i += 1) {
    i5556.add(request.d('TMPro.LigatureSubstitutionRecord', i5557[i + 0]));
  }
  i5552.m_LigatureSubstitutionRecords = i5556
  var i5559 = i5553[2]
  var i5558 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i5559.length; i += 1) {
    i5558.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i5559[i + 0]));
  }
  i5552.m_GlyphPairAdjustmentRecords = i5558
  var i5561 = i5553[3]
  var i5560 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i5561.length; i += 1) {
    i5560.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i5561[i + 0]));
  }
  i5552.m_MarkToBaseAdjustmentRecords = i5560
  var i5563 = i5553[4]
  var i5562 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i5563.length; i += 1) {
    i5562.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i5563[i + 0]));
  }
  i5552.m_MarkToMarkAdjustmentRecords = i5562
  return i5552
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i5566 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i5567 = data
  i5566.m_TargetGlyphID = i5567[0]
  i5566.m_SubstituteGlyphIDs = i5567[1]
  return i5566
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i5570 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i5571 = data
  i5570.m_ComponentGlyphIDs = i5571[0]
  i5570.m_LigatureGlyphID = i5571[1]
  return i5570
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i5574 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i5575 = data
  i5574.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i5575[0], i5574.m_FirstAdjustmentRecord)
  i5574.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i5575[1], i5574.m_SecondAdjustmentRecord)
  i5574.m_FeatureLookupFlags = i5575[2]
  return i5574
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i5576 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i5577 = data
  i5576.m_GlyphIndex = i5577[0]
  i5576.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i5577[1], i5576.m_GlyphValueRecord)
  return i5576
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i5578 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i5579 = data
  i5578.m_XPlacement = i5579[0]
  i5578.m_YPlacement = i5579[1]
  i5578.m_XAdvance = i5579[2]
  i5578.m_YAdvance = i5579[3]
  return i5578
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i5582 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i5583 = data
  i5582.m_BaseGlyphID = i5583[0]
  i5582.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i5583[1], i5582.m_BaseGlyphAnchorPoint)
  i5582.m_MarkGlyphID = i5583[2]
  i5582.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i5583[3], i5582.m_MarkPositionAdjustment)
  return i5582
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i5584 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i5585 = data
  i5584.m_XCoordinate = i5585[0]
  i5584.m_YCoordinate = i5585[1]
  return i5584
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i5586 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i5587 = data
  i5586.m_XPositionAdjustment = i5587[0]
  i5586.m_YPositionAdjustment = i5587[1]
  return i5586
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i5590 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i5591 = data
  i5590.m_BaseMarkGlyphID = i5591[0]
  i5590.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i5591[1], i5590.m_BaseMarkGlyphAnchorPoint)
  i5590.m_CombiningMarkGlyphID = i5591[2]
  i5590.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i5591[3], i5590.m_CombiningMarkPositionAdjustment)
  return i5590
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i5596 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i5597 = data
  request.r(i5597[0], i5597[1], 0, i5596, 'regularTypeface')
  request.r(i5597[2], i5597[3], 0, i5596, 'italicTypeface')
  return i5596
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i5598 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i5599 = data
  i5598.Name = i5599[0]
  i5598.PointSize = i5599[1]
  i5598.Scale = i5599[2]
  i5598.CharacterCount = i5599[3]
  i5598.LineHeight = i5599[4]
  i5598.Baseline = i5599[5]
  i5598.Ascender = i5599[6]
  i5598.CapHeight = i5599[7]
  i5598.Descender = i5599[8]
  i5598.CenterLine = i5599[9]
  i5598.SuperscriptOffset = i5599[10]
  i5598.SubscriptOffset = i5599[11]
  i5598.SubSize = i5599[12]
  i5598.Underline = i5599[13]
  i5598.UnderlineThickness = i5599[14]
  i5598.strikethrough = i5599[15]
  i5598.strikethroughThickness = i5599[16]
  i5598.TabWidth = i5599[17]
  i5598.Padding = i5599[18]
  i5598.AtlasWidth = i5599[19]
  i5598.AtlasHeight = i5599[20]
  return i5598
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i5602 = root || request.c( 'TMPro.TMP_Glyph' )
  var i5603 = data
  i5602.id = i5603[0]
  i5602.x = i5603[1]
  i5602.y = i5603[2]
  i5602.width = i5603[3]
  i5602.height = i5603[4]
  i5602.xOffset = i5603[5]
  i5602.yOffset = i5603[6]
  i5602.xAdvance = i5603[7]
  i5602.scale = i5603[8]
  return i5602
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i5604 = root || request.c( 'TMPro.KerningTable' )
  var i5605 = data
  var i5607 = i5605[0]
  var i5606 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i5607.length; i += 1) {
    i5606.add(request.d('TMPro.KerningPair', i5607[i + 0]));
  }
  i5604.kerningPairs = i5606
  return i5604
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i5610 = root || request.c( 'TMPro.KerningPair' )
  var i5611 = data
  i5610.xOffset = i5611[0]
  i5610.m_FirstGlyph = i5611[1]
  i5610.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5611[2], i5610.m_FirstGlyphAdjustments)
  i5610.m_SecondGlyph = i5611[3]
  i5610.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5611[4], i5610.m_SecondGlyphAdjustments)
  i5610.m_IgnoreSpacingAdjustments = !!i5611[5]
  return i5610
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i5612 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i5613 = data
  i5612.m_FaceIndex = i5613[0]
  i5612.m_FamilyName = i5613[1]
  i5612.m_StyleName = i5613[2]
  i5612.m_PointSize = i5613[3]
  i5612.m_Scale = i5613[4]
  i5612.m_UnitsPerEM = i5613[5]
  i5612.m_LineHeight = i5613[6]
  i5612.m_AscentLine = i5613[7]
  i5612.m_CapLine = i5613[8]
  i5612.m_MeanLine = i5613[9]
  i5612.m_Baseline = i5613[10]
  i5612.m_DescentLine = i5613[11]
  i5612.m_SuperscriptOffset = i5613[12]
  i5612.m_SuperscriptSize = i5613[13]
  i5612.m_SubscriptOffset = i5613[14]
  i5612.m_SubscriptSize = i5613[15]
  i5612.m_UnderlineOffset = i5613[16]
  i5612.m_UnderlineThickness = i5613[17]
  i5612.m_StrikethroughOffset = i5613[18]
  i5612.m_StrikethroughThickness = i5613[19]
  i5612.m_TabWidth = i5613[20]
  return i5612
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i5614 = root || request.c( 'PlayerSO' )
  var i5615 = data
  i5614.maxSpeed = i5615[0]
  i5614.jumpImpulse = i5615[1]
  return i5614
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i5616 = root || request.c( 'FindMonsterDatabase' )
  var i5617 = data
  var i5619 = i5617[0]
  var i5618 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i5619.length; i += 2) {
  request.r(i5619[i + 0], i5619[i + 1], 1, i5618, '')
  }
  i5616.database = i5618
  return i5616
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i5622 = root || request.c( 'MonsterSO' )
  var i5623 = data
  i5622.id = i5623[0]
  i5622.displayName = i5623[1]
  request.r(i5623[2], i5623[3], 0, i5622, 'icon')
  request.r(i5623[4], i5623[5], 0, i5622, 'prefab')
  return i5622
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i5624 = root || request.c( 'TMPro.TMP_Settings' )
  var i5625 = data
  i5624.assetVersion = i5625[0]
  i5624.m_TextWrappingMode = i5625[1]
  i5624.m_enableKerning = !!i5625[2]
  var i5627 = i5625[3]
  var i5626 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i5627.length; i += 1) {
    i5626.add(i5627[i + 0]);
  }
  i5624.m_ActiveFontFeatures = i5626
  i5624.m_enableExtraPadding = !!i5625[4]
  i5624.m_enableTintAllSprites = !!i5625[5]
  i5624.m_enableParseEscapeCharacters = !!i5625[6]
  i5624.m_EnableRaycastTarget = !!i5625[7]
  i5624.m_GetFontFeaturesAtRuntime = !!i5625[8]
  i5624.m_missingGlyphCharacter = i5625[9]
  i5624.m_ClearDynamicDataOnBuild = !!i5625[10]
  i5624.m_warningsDisabled = !!i5625[11]
  request.r(i5625[12], i5625[13], 0, i5624, 'm_defaultFontAsset')
  i5624.m_defaultFontAssetPath = i5625[14]
  i5624.m_defaultFontSize = i5625[15]
  i5624.m_defaultAutoSizeMinRatio = i5625[16]
  i5624.m_defaultAutoSizeMaxRatio = i5625[17]
  i5624.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i5625[18], i5625[19] )
  i5624.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i5625[20], i5625[21] )
  i5624.m_autoSizeTextContainer = !!i5625[22]
  i5624.m_IsTextObjectScaleStatic = !!i5625[23]
  var i5629 = i5625[24]
  var i5628 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5629.length; i += 2) {
  request.r(i5629[i + 0], i5629[i + 1], 1, i5628, '')
  }
  i5624.m_fallbackFontAssets = i5628
  i5624.m_matchMaterialPreset = !!i5625[25]
  i5624.m_HideSubTextObjects = !!i5625[26]
  request.r(i5625[27], i5625[28], 0, i5624, 'm_defaultSpriteAsset')
  i5624.m_defaultSpriteAssetPath = i5625[29]
  i5624.m_enableEmojiSupport = !!i5625[30]
  i5624.m_MissingCharacterSpriteUnicode = i5625[31]
  var i5631 = i5625[32]
  var i5630 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i5631.length; i += 2) {
  request.r(i5631[i + 0], i5631[i + 1], 1, i5630, '')
  }
  i5624.m_EmojiFallbackTextAssets = i5630
  i5624.m_defaultColorGradientPresetsPath = i5625[33]
  request.r(i5625[34], i5625[35], 0, i5624, 'm_defaultStyleSheet')
  i5624.m_StyleSheetsResourcePath = i5625[36]
  request.r(i5625[37], i5625[38], 0, i5624, 'm_leadingCharacters')
  request.r(i5625[39], i5625[40], 0, i5624, 'm_followingCharacters')
  i5624.m_UseModernHangulLineBreakingRules = !!i5625[41]
  return i5624
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i5634 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i5635 = data
  request.r(i5635[0], i5635[1], 0, i5634, 'spriteSheet')
  var i5637 = i5635[2]
  var i5636 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i5637.length; i += 1) {
    i5636.add(request.d('TMPro.TMP_Sprite', i5637[i + 0]));
  }
  i5634.spriteInfoList = i5636
  var i5639 = i5635[3]
  var i5638 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i5639.length; i += 2) {
  request.r(i5639[i + 0], i5639[i + 1], 1, i5638, '')
  }
  i5634.fallbackSpriteAssets = i5638
  var i5641 = i5635[4]
  var i5640 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i5641.length; i += 1) {
    i5640.add(request.d('TMPro.TMP_SpriteCharacter', i5641[i + 0]));
  }
  i5634.m_SpriteCharacterTable = i5640
  var i5643 = i5635[5]
  var i5642 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i5643.length; i += 1) {
    i5642.add(request.d('TMPro.TMP_SpriteGlyph', i5643[i + 0]));
  }
  i5634.m_GlyphTable = i5642
  i5634.m_Version = i5635[6]
  i5634.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5635[7], i5634.m_FaceInfo)
  request.r(i5635[8], i5635[9], 0, i5634, 'm_Material')
  return i5634
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i5646 = root || request.c( 'TMPro.TMP_Sprite' )
  var i5647 = data
  i5646.name = i5647[0]
  i5646.hashCode = i5647[1]
  i5646.unicode = i5647[2]
  i5646.pivot = new pc.Vec2( i5647[3], i5647[4] )
  request.r(i5647[5], i5647[6], 0, i5646, 'sprite')
  i5646.id = i5647[7]
  i5646.x = i5647[8]
  i5646.y = i5647[9]
  i5646.width = i5647[10]
  i5646.height = i5647[11]
  i5646.xOffset = i5647[12]
  i5646.yOffset = i5647[13]
  i5646.xAdvance = i5647[14]
  i5646.scale = i5647[15]
  return i5646
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i5652 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i5653 = data
  i5652.m_Name = i5653[0]
  i5652.m_ElementType = i5653[1]
  i5652.m_Unicode = i5653[2]
  i5652.m_GlyphIndex = i5653[3]
  i5652.m_Scale = i5653[4]
  return i5652
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i5656 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i5657 = data
  request.r(i5657[0], i5657[1], 0, i5656, 'sprite')
  i5656.m_Index = i5657[2]
  i5656.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5657[3], i5656.m_Metrics)
  i5656.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5657[4], i5656.m_GlyphRect)
  i5656.m_Scale = i5657[5]
  i5656.m_AtlasIndex = i5657[6]
  i5656.m_ClassDefinitionType = i5657[7]
  return i5656
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i5658 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i5659 = data
  var i5661 = i5659[0]
  var i5660 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i5661.length; i += 1) {
    i5660.add(request.d('TMPro.TMP_Style', i5661[i + 0]));
  }
  i5658.m_StyleList = i5660
  return i5658
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i5664 = root || request.c( 'TMPro.TMP_Style' )
  var i5665 = data
  i5664.m_Name = i5665[0]
  i5664.m_HashCode = i5665[1]
  i5664.m_OpeningDefinition = i5665[2]
  i5664.m_ClosingDefinition = i5665[3]
  i5664.m_OpeningTagArray = i5665[4]
  i5664.m_ClosingTagArray = i5665[5]
  return i5664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i5666 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i5667 = data
  var i5669 = i5667[0]
  var i5668 = []
  for(var i = 0; i < i5669.length; i += 1) {
    i5668.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i5669[i + 0]) );
  }
  i5666.files = i5668
  i5666.componentToPrefabIds = i5667[1]
  return i5666
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i5672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i5673 = data
  i5672.path = i5673[0]
  request.r(i5673[1], i5673[2], 0, i5672, 'unityObject')
  return i5672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i5674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i5675 = data
  var i5677 = i5675[0]
  var i5676 = []
  for(var i = 0; i < i5677.length; i += 1) {
    i5676.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i5677[i + 0]) );
  }
  i5674.scriptsExecutionOrder = i5676
  var i5679 = i5675[1]
  var i5678 = []
  for(var i = 0; i < i5679.length; i += 1) {
    i5678.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i5679[i + 0]) );
  }
  i5674.sortingLayers = i5678
  var i5681 = i5675[2]
  var i5680 = []
  for(var i = 0; i < i5681.length; i += 1) {
    i5680.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i5681[i + 0]) );
  }
  i5674.cullingLayers = i5680
  i5674.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i5675[3], i5674.timeSettings)
  i5674.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i5675[4], i5674.physicsSettings)
  i5674.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i5675[5], i5674.physics2DSettings)
  i5674.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5675[6], i5674.qualitySettings)
  i5674.enableRealtimeShadows = !!i5675[7]
  i5674.enableAutoInstancing = !!i5675[8]
  i5674.enableStaticBatching = !!i5675[9]
  i5674.enableDynamicBatching = !!i5675[10]
  i5674.usePreservativeDynamicBatching = !!i5675[11]
  i5674.lightmapEncodingQuality = i5675[12]
  i5674.desiredColorSpace = i5675[13]
  var i5683 = i5675[14]
  var i5682 = []
  for(var i = 0; i < i5683.length; i += 1) {
    i5682.push( i5683[i + 0] );
  }
  i5674.allTags = i5682
  return i5674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i5686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i5687 = data
  i5686.name = i5687[0]
  i5686.value = i5687[1]
  return i5686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i5690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i5691 = data
  i5690.id = i5691[0]
  i5690.name = i5691[1]
  i5690.value = i5691[2]
  return i5690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i5694 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i5695 = data
  i5694.id = i5695[0]
  i5694.name = i5695[1]
  return i5694
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i5696 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i5697 = data
  i5696.fixedDeltaTime = i5697[0]
  i5696.maximumDeltaTime = i5697[1]
  i5696.timeScale = i5697[2]
  i5696.maximumParticleTimestep = i5697[3]
  return i5696
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i5698 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i5699 = data
  i5698.gravity = new pc.Vec3( i5699[0], i5699[1], i5699[2] )
  i5698.defaultSolverIterations = i5699[3]
  i5698.bounceThreshold = i5699[4]
  i5698.autoSyncTransforms = !!i5699[5]
  i5698.autoSimulation = !!i5699[6]
  var i5701 = i5699[7]
  var i5700 = []
  for(var i = 0; i < i5701.length; i += 1) {
    i5700.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i5701[i + 0]) );
  }
  i5698.collisionMatrix = i5700
  return i5698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i5704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i5705 = data
  i5704.enabled = !!i5705[0]
  i5704.layerId = i5705[1]
  i5704.otherLayerId = i5705[2]
  return i5704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i5706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i5707 = data
  request.r(i5707[0], i5707[1], 0, i5706, 'material')
  i5706.gravity = new pc.Vec2( i5707[2], i5707[3] )
  i5706.positionIterations = i5707[4]
  i5706.velocityIterations = i5707[5]
  i5706.velocityThreshold = i5707[6]
  i5706.maxLinearCorrection = i5707[7]
  i5706.maxAngularCorrection = i5707[8]
  i5706.maxTranslationSpeed = i5707[9]
  i5706.maxRotationSpeed = i5707[10]
  i5706.baumgarteScale = i5707[11]
  i5706.baumgarteTOIScale = i5707[12]
  i5706.timeToSleep = i5707[13]
  i5706.linearSleepTolerance = i5707[14]
  i5706.angularSleepTolerance = i5707[15]
  i5706.defaultContactOffset = i5707[16]
  i5706.autoSimulation = !!i5707[17]
  i5706.queriesHitTriggers = !!i5707[18]
  i5706.queriesStartInColliders = !!i5707[19]
  i5706.callbacksOnDisable = !!i5707[20]
  i5706.reuseCollisionCallbacks = !!i5707[21]
  i5706.autoSyncTransforms = !!i5707[22]
  var i5709 = i5707[23]
  var i5708 = []
  for(var i = 0; i < i5709.length; i += 1) {
    i5708.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i5709[i + 0]) );
  }
  i5706.collisionMatrix = i5708
  return i5706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i5712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i5713 = data
  i5712.enabled = !!i5713[0]
  i5712.layerId = i5713[1]
  i5712.otherLayerId = i5713[2]
  return i5712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i5714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i5715 = data
  var i5717 = i5715[0]
  var i5716 = []
  for(var i = 0; i < i5717.length; i += 1) {
    i5716.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5717[i + 0]) );
  }
  i5714.qualityLevels = i5716
  var i5719 = i5715[1]
  var i5718 = []
  for(var i = 0; i < i5719.length; i += 1) {
    i5718.push( i5719[i + 0] );
  }
  i5714.names = i5718
  i5714.shadows = i5715[2]
  i5714.anisotropicFiltering = i5715[3]
  i5714.antiAliasing = i5715[4]
  i5714.lodBias = i5715[5]
  i5714.shadowCascades = i5715[6]
  i5714.shadowDistance = i5715[7]
  i5714.shadowmaskMode = i5715[8]
  i5714.shadowProjection = i5715[9]
  i5714.shadowResolution = i5715[10]
  i5714.softParticles = !!i5715[11]
  i5714.softVegetation = !!i5715[12]
  i5714.activeColorSpace = i5715[13]
  i5714.desiredColorSpace = i5715[14]
  i5714.masterTextureLimit = i5715[15]
  i5714.maxQueuedFrames = i5715[16]
  i5714.particleRaycastBudget = i5715[17]
  i5714.pixelLightCount = i5715[18]
  i5714.realtimeReflectionProbes = !!i5715[19]
  i5714.shadowCascade2Split = i5715[20]
  i5714.shadowCascade4Split = new pc.Vec3( i5715[21], i5715[22], i5715[23] )
  i5714.streamingMipmapsActive = !!i5715[24]
  i5714.vSyncCount = i5715[25]
  i5714.asyncUploadBufferSize = i5715[26]
  i5714.asyncUploadTimeSlice = i5715[27]
  i5714.billboardsFaceCameraPosition = !!i5715[28]
  i5714.shadowNearPlaneOffset = i5715[29]
  i5714.streamingMipmapsMemoryBudget = i5715[30]
  i5714.maximumLODLevel = i5715[31]
  i5714.streamingMipmapsAddAllCameras = !!i5715[32]
  i5714.streamingMipmapsMaxLevelReduction = i5715[33]
  i5714.streamingMipmapsRenderersPerFrame = i5715[34]
  i5714.resolutionScalingFixedDPIFactor = i5715[35]
  i5714.streamingMipmapsMaxFileIORequests = i5715[36]
  i5714.currentQualityLevel = i5715[37]
  return i5714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i5724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i5725 = data
  i5724.weight = i5725[0]
  i5724.vertices = i5725[1]
  i5724.normals = i5725[2]
  i5724.tangents = i5725[3]
  return i5724
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i5726 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i5727 = data
  i5726.xPlacement = i5727[0]
  i5726.yPlacement = i5727[1]
  i5726.xAdvance = i5727[2]
  i5726.yAdvance = i5727[3]
  return i5726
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

Deserializers.creativeName = "C1_2612_TamNTM_FSAHM_V16_HoaiTT";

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

Deserializers.buildID = "11a22887-3261-4706-bb5c-645b95a091de";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

