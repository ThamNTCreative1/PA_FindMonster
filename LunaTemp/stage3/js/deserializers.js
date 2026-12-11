var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.JointSpring' )
  var i751 = data
  i750.spring = i751[0]
  i750.damper = i751[1]
  i750.targetPosition = i751[2]
  return i750
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i752 = root || request.c( 'UnityEngine.JointMotor' )
  var i753 = data
  i752.m_TargetVelocity = i753[0]
  i752.m_Force = i753[1]
  i752.m_FreeSpin = i753[2]
  return i752
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i754 = root || request.c( 'UnityEngine.JointLimits' )
  var i755 = data
  i754.m_Min = i755[0]
  i754.m_Max = i755[1]
  i754.m_Bounciness = i755[2]
  i754.m_BounceMinVelocity = i755[3]
  i754.m_ContactDistance = i755[4]
  i754.minBounce = i755[5]
  i754.maxBounce = i755[6]
  return i754
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i756 = root || request.c( 'UnityEngine.JointDrive' )
  var i757 = data
  i756.m_PositionSpring = i757[0]
  i756.m_PositionDamper = i757[1]
  i756.m_MaximumForce = i757[2]
  i756.m_UseAcceleration = i757[3]
  return i756
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i758 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i759 = data
  i758.m_Spring = i759[0]
  i758.m_Damper = i759[1]
  return i758
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i761 = data
  i760.m_Limit = i761[0]
  i760.m_Bounciness = i761[1]
  i760.m_ContactDistance = i761[2]
  return i760
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i763 = data
  i762.m_ExtremumSlip = i763[0]
  i762.m_ExtremumValue = i763[1]
  i762.m_AsymptoteSlip = i763[2]
  i762.m_AsymptoteValue = i763[3]
  i762.m_Stiffness = i763[4]
  return i762
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i765 = data
  i764.m_LowerAngle = i765[0]
  i764.m_UpperAngle = i765[1]
  return i764
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i766 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i767 = data
  i766.m_MotorSpeed = i767[0]
  i766.m_MaximumMotorTorque = i767[1]
  return i766
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i768 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i769 = data
  i768.m_DampingRatio = i769[0]
  i768.m_Frequency = i769[1]
  i768.m_Angle = i769[2]
  return i768
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i770 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i771 = data
  i770.m_LowerTranslation = i771[0]
  i770.m_UpperTranslation = i771[1]
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i772 = root || new pc.UnityMaterial()
  var i773 = data
  i772.name = i773[0]
  request.r(i773[1], i773[2], 0, i772, 'shader')
  i772.renderQueue = i773[3]
  i772.enableInstancing = !!i773[4]
  var i775 = i773[5]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i775[i + 0]) );
  }
  i772.floatParameters = i774
  var i777 = i773[6]
  var i776 = []
  for(var i = 0; i < i777.length; i += 1) {
    i776.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i777[i + 0]) );
  }
  i772.colorParameters = i776
  var i779 = i773[7]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i779[i + 0]) );
  }
  i772.vectorParameters = i778
  var i781 = i773[8]
  var i780 = []
  for(var i = 0; i < i781.length; i += 1) {
    i780.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i781[i + 0]) );
  }
  i772.textureParameters = i780
  var i783 = i773[9]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i783[i + 0]) );
  }
  i772.materialFlags = i782
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i787 = data
  i786.name = i787[0]
  i786.value = i787[1]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i791 = data
  i790.name = i791[0]
  i790.value = new pc.Color(i791[1], i791[2], i791[3], i791[4])
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i795 = data
  i794.name = i795[0]
  i794.value = new pc.Vec4( i795[1], i795[2], i795[3], i795[4] )
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i799 = data
  i798.name = i799[0]
  request.r(i799[1], i799[2], 0, i798, 'value')
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i803 = data
  i802.name = i803[0]
  i802.enabled = !!i803[1]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i805 = data
  i804.name = i805[0]
  i804.width = i805[1]
  i804.height = i805[2]
  i804.mipmapCount = i805[3]
  i804.anisoLevel = i805[4]
  i804.filterMode = i805[5]
  i804.hdr = !!i805[6]
  i804.format = i805[7]
  i804.wrapMode = i805[8]
  i804.alphaIsTransparency = !!i805[9]
  i804.alphaSource = i805[10]
  i804.graphicsFormat = i805[11]
  i804.sRGBTexture = !!i805[12]
  i804.desiredColorSpace = i805[13]
  i804.wrapU = i805[14]
  i804.wrapV = i805[15]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i807 = data
  i806.name = i807[0]
  i806.halfPrecision = !!i807[1]
  i806.useSimplification = !!i807[2]
  i806.useUInt32IndexFormat = !!i807[3]
  i806.vertexCount = i807[4]
  i806.aabb = i807[5]
  var i809 = i807[6]
  var i808 = []
  for(var i = 0; i < i809.length; i += 1) {
    i808.push( !!i809[i + 0] );
  }
  i806.streams = i808
  i806.vertices = i807[7]
  var i811 = i807[8]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i811[i + 0]) );
  }
  i806.subMeshes = i810
  var i813 = i807[9]
  var i812 = []
  for(var i = 0; i < i813.length; i += 16) {
    i812.push( new pc.Mat4().setData(i813[i + 0], i813[i + 1], i813[i + 2], i813[i + 3],  i813[i + 4], i813[i + 5], i813[i + 6], i813[i + 7],  i813[i + 8], i813[i + 9], i813[i + 10], i813[i + 11],  i813[i + 12], i813[i + 13], i813[i + 14], i813[i + 15]) );
  }
  i806.bindposes = i812
  var i815 = i807[10]
  var i814 = []
  for(var i = 0; i < i815.length; i += 1) {
    i814.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i815[i + 0]) );
  }
  i806.blendShapes = i814
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i821 = data
  i820.triangles = i821[0]
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i827 = data
  i826.name = i827[0]
  var i829 = i827[1]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i829[i + 0]) );
  }
  i826.frames = i828
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i831 = data
  i830.position = new pc.Vec3( i831[0], i831[1], i831[2] )
  i830.scale = new pc.Vec3( i831[3], i831[4], i831[5] )
  i830.rotation = new pc.Quat(i831[6], i831[7], i831[8], i831[9])
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i833 = data
  i832.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i833[0], i832.main)
  i832.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i833[1], i832.colorBySpeed)
  i832.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i833[2], i832.colorOverLifetime)
  i832.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i833[3], i832.emission)
  i832.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i833[4], i832.rotationBySpeed)
  i832.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i833[5], i832.rotationOverLifetime)
  i832.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i833[6], i832.shape)
  i832.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i833[7], i832.sizeBySpeed)
  i832.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i833[8], i832.sizeOverLifetime)
  i832.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i833[9], i832.textureSheetAnimation)
  i832.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i833[10], i832.velocityOverLifetime)
  i832.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i833[11], i832.noise)
  i832.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i833[12], i832.inheritVelocity)
  i832.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i833[13], i832.forceOverLifetime)
  i832.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i833[14], i832.limitVelocityOverLifetime)
  i832.useAutoRandomSeed = !!i833[15]
  i832.randomSeed = i833[16]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i834 = root || new pc.ParticleSystemMain()
  var i835 = data
  i834.duration = i835[0]
  i834.loop = !!i835[1]
  i834.prewarm = !!i835[2]
  i834.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[3], i834.startDelay)
  i834.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[4], i834.startLifetime)
  i834.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[5], i834.startSpeed)
  i834.startSize3D = !!i835[6]
  i834.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[7], i834.startSizeX)
  i834.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[8], i834.startSizeY)
  i834.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[9], i834.startSizeZ)
  i834.startRotation3D = !!i835[10]
  i834.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[11], i834.startRotationX)
  i834.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[12], i834.startRotationY)
  i834.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[13], i834.startRotationZ)
  i834.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i835[14], i834.startColor)
  i834.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[15], i834.gravityModifier)
  i834.simulationSpace = i835[16]
  request.r(i835[17], i835[18], 0, i834, 'customSimulationSpace')
  i834.simulationSpeed = i835[19]
  i834.useUnscaledTime = !!i835[20]
  i834.scalingMode = i835[21]
  i834.playOnAwake = !!i835[22]
  i834.maxParticles = i835[23]
  i834.emitterVelocityMode = i835[24]
  i834.stopAction = i835[25]
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i836 = root || new pc.MinMaxCurve()
  var i837 = data
  i836.mode = i837[0]
  i836.curveMin = new pc.AnimationCurve( { keys_flow: i837[1] } )
  i836.curveMax = new pc.AnimationCurve( { keys_flow: i837[2] } )
  i836.curveMultiplier = i837[3]
  i836.constantMin = i837[4]
  i836.constantMax = i837[5]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i838 = root || new pc.MinMaxGradient()
  var i839 = data
  i838.mode = i839[0]
  i838.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i839[1], i838.gradientMin)
  i838.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i839[2], i838.gradientMax)
  i838.colorMin = new pc.Color(i839[3], i839[4], i839[5], i839[6])
  i838.colorMax = new pc.Color(i839[7], i839[8], i839[9], i839[10])
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i841 = data
  i840.mode = i841[0]
  var i843 = i841[1]
  var i842 = []
  for(var i = 0; i < i843.length; i += 1) {
    i842.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i843[i + 0]) );
  }
  i840.colorKeys = i842
  var i845 = i841[2]
  var i844 = []
  for(var i = 0; i < i845.length; i += 1) {
    i844.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i845[i + 0]) );
  }
  i840.alphaKeys = i844
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i846 = root || new pc.ParticleSystemColorBySpeed()
  var i847 = data
  i846.enabled = !!i847[0]
  i846.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i847[1], i846.color)
  i846.range = new pc.Vec2( i847[2], i847[3] )
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i851 = data
  i850.color = new pc.Color(i851[0], i851[1], i851[2], i851[3])
  i850.time = i851[4]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i854 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i855 = data
  i854.alpha = i855[0]
  i854.time = i855[1]
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i856 = root || new pc.ParticleSystemColorOverLifetime()
  var i857 = data
  i856.enabled = !!i857[0]
  i856.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i857[1], i856.color)
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i858 = root || new pc.ParticleSystemEmitter()
  var i859 = data
  i858.enabled = !!i859[0]
  i858.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[1], i858.rateOverTime)
  i858.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[2], i858.rateOverDistance)
  var i861 = i859[3]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i861[i + 0]) );
  }
  i858.bursts = i860
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i864 = root || new pc.ParticleSystemBurst()
  var i865 = data
  i864.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[0], i864.count)
  i864.cycleCount = i865[1]
  i864.minCount = i865[2]
  i864.maxCount = i865[3]
  i864.repeatInterval = i865[4]
  i864.time = i865[5]
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i866 = root || new pc.ParticleSystemRotationBySpeed()
  var i867 = data
  i866.enabled = !!i867[0]
  i866.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[1], i866.x)
  i866.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[2], i866.y)
  i866.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[3], i866.z)
  i866.separateAxes = !!i867[4]
  i866.range = new pc.Vec2( i867[5], i867[6] )
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i868 = root || new pc.ParticleSystemRotationOverLifetime()
  var i869 = data
  i868.enabled = !!i869[0]
  i868.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[1], i868.x)
  i868.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[2], i868.y)
  i868.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[3], i868.z)
  i868.separateAxes = !!i869[4]
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i870 = root || new pc.ParticleSystemShape()
  var i871 = data
  i870.enabled = !!i871[0]
  i870.shapeType = i871[1]
  i870.randomDirectionAmount = i871[2]
  i870.sphericalDirectionAmount = i871[3]
  i870.randomPositionAmount = i871[4]
  i870.alignToDirection = !!i871[5]
  i870.radius = i871[6]
  i870.radiusMode = i871[7]
  i870.radiusSpread = i871[8]
  i870.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[9], i870.radiusSpeed)
  i870.radiusThickness = i871[10]
  i870.angle = i871[11]
  i870.length = i871[12]
  i870.boxThickness = new pc.Vec3( i871[13], i871[14], i871[15] )
  i870.meshShapeType = i871[16]
  request.r(i871[17], i871[18], 0, i870, 'mesh')
  request.r(i871[19], i871[20], 0, i870, 'meshRenderer')
  request.r(i871[21], i871[22], 0, i870, 'skinnedMeshRenderer')
  i870.useMeshMaterialIndex = !!i871[23]
  i870.meshMaterialIndex = i871[24]
  i870.useMeshColors = !!i871[25]
  i870.normalOffset = i871[26]
  i870.arc = i871[27]
  i870.arcMode = i871[28]
  i870.arcSpread = i871[29]
  i870.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[30], i870.arcSpeed)
  i870.donutRadius = i871[31]
  i870.position = new pc.Vec3( i871[32], i871[33], i871[34] )
  i870.rotation = new pc.Vec3( i871[35], i871[36], i871[37] )
  i870.scale = new pc.Vec3( i871[38], i871[39], i871[40] )
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i872 = root || new pc.ParticleSystemSizeBySpeed()
  var i873 = data
  i872.enabled = !!i873[0]
  i872.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[1], i872.x)
  i872.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[2], i872.y)
  i872.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[3], i872.z)
  i872.separateAxes = !!i873[4]
  i872.range = new pc.Vec2( i873[5], i873[6] )
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i874 = root || new pc.ParticleSystemSizeOverLifetime()
  var i875 = data
  i874.enabled = !!i875[0]
  i874.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i875[1], i874.x)
  i874.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i875[2], i874.y)
  i874.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i875[3], i874.z)
  i874.separateAxes = !!i875[4]
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i876 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i877 = data
  i876.enabled = !!i877[0]
  i876.mode = i877[1]
  i876.animation = i877[2]
  i876.numTilesX = i877[3]
  i876.numTilesY = i877[4]
  i876.useRandomRow = !!i877[5]
  i876.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[6], i876.frameOverTime)
  i876.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[7], i876.startFrame)
  i876.cycleCount = i877[8]
  i876.rowIndex = i877[9]
  i876.flipU = i877[10]
  i876.flipV = i877[11]
  i876.spriteCount = i877[12]
  var i879 = i877[13]
  var i878 = []
  for(var i = 0; i < i879.length; i += 2) {
  request.r(i879[i + 0], i879[i + 1], 2, i878, '')
  }
  i876.sprites = i878
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i882 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i883 = data
  i882.enabled = !!i883[0]
  i882.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[1], i882.x)
  i882.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[2], i882.y)
  i882.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[3], i882.z)
  i882.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[4], i882.radial)
  i882.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[5], i882.speedModifier)
  i882.space = i883[6]
  i882.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[7], i882.orbitalX)
  i882.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[8], i882.orbitalY)
  i882.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[9], i882.orbitalZ)
  i882.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[10], i882.orbitalOffsetX)
  i882.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[11], i882.orbitalOffsetY)
  i882.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[12], i882.orbitalOffsetZ)
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i884 = root || new pc.ParticleSystemNoise()
  var i885 = data
  i884.enabled = !!i885[0]
  i884.separateAxes = !!i885[1]
  i884.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[2], i884.strengthX)
  i884.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[3], i884.strengthY)
  i884.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[4], i884.strengthZ)
  i884.frequency = i885[5]
  i884.damping = !!i885[6]
  i884.octaveCount = i885[7]
  i884.octaveMultiplier = i885[8]
  i884.octaveScale = i885[9]
  i884.quality = i885[10]
  i884.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[11], i884.scrollSpeed)
  i884.scrollSpeedMultiplier = i885[12]
  i884.remapEnabled = !!i885[13]
  i884.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[14], i884.remapX)
  i884.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[15], i884.remapY)
  i884.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[16], i884.remapZ)
  i884.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[17], i884.positionAmount)
  i884.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[18], i884.rotationAmount)
  i884.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[19], i884.sizeAmount)
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i886 = root || new pc.ParticleSystemInheritVelocity()
  var i887 = data
  i886.enabled = !!i887[0]
  i886.mode = i887[1]
  i886.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[2], i886.curve)
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i888 = root || new pc.ParticleSystemForceOverLifetime()
  var i889 = data
  i888.enabled = !!i889[0]
  i888.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i889[1], i888.x)
  i888.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i889[2], i888.y)
  i888.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i889[3], i888.z)
  i888.space = i889[4]
  i888.randomized = !!i889[5]
  return i888
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i890 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i891 = data
  i890.enabled = !!i891[0]
  i890.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[1], i890.limit)
  i890.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[2], i890.limitX)
  i890.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[3], i890.limitY)
  i890.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[4], i890.limitZ)
  i890.dampen = i891[5]
  i890.separateAxes = !!i891[6]
  i890.space = i891[7]
  i890.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i891[8], i890.drag)
  i890.multiplyDragByParticleSize = !!i891[9]
  i890.multiplyDragByParticleVelocity = !!i891[10]
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'mesh')
  i892.meshCount = i893[2]
  i892.activeVertexStreamsCount = i893[3]
  i892.alignment = i893[4]
  i892.renderMode = i893[5]
  i892.sortMode = i893[6]
  i892.lengthScale = i893[7]
  i892.velocityScale = i893[8]
  i892.cameraVelocityScale = i893[9]
  i892.normalDirection = i893[10]
  i892.sortingFudge = i893[11]
  i892.minParticleSize = i893[12]
  i892.maxParticleSize = i893[13]
  i892.pivot = new pc.Vec3( i893[14], i893[15], i893[16] )
  request.r(i893[17], i893[18], 0, i892, 'trailMaterial')
  i892.applyActiveColorSpace = !!i893[19]
  i892.enabled = !!i893[20]
  request.r(i893[21], i893[22], 0, i892, 'sharedMaterial')
  var i895 = i893[23]
  var i894 = []
  for(var i = 0; i < i895.length; i += 2) {
  request.r(i895[i + 0], i895[i + 1], 2, i894, '')
  }
  i892.sharedMaterials = i894
  i892.receiveShadows = !!i893[24]
  i892.shadowCastingMode = i893[25]
  i892.sortingLayerID = i893[26]
  i892.sortingOrder = i893[27]
  i892.lightmapIndex = i893[28]
  i892.lightmapSceneIndex = i893[29]
  i892.lightmapScaleOffset = new pc.Vec4( i893[30], i893[31], i893[32], i893[33] )
  i892.lightProbeUsage = i893[34]
  i892.reflectionProbeUsage = i893[35]
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i899 = data
  i898.name = i899[0]
  i898.tagId = i899[1]
  i898.enabled = !!i899[2]
  i898.isStatic = !!i899[3]
  i898.layer = i899[4]
  return i898
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i900 = root || request.c( 'FindMonsterManager' )
  var i901 = data
  request.r(i901[0], i901[1], 0, i900, 'database')
  var i903 = i901[2]
  var i902 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i903.length; i += 2) {
  request.r(i903[i + 0], i903[i + 1], 1, i902, '')
  }
  i900.listRespawn = i902
  request.r(i901[3], i901[4], 0, i900, 'playerTransform')
  request.r(i901[5], i901[6], 0, i900, 'targetTutorial')
  request.r(i901[7], i901[8], 0, i900, 'arrowTut')
  var i905 = i901[9]
  var i904 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i905.length; i += 2) {
  request.r(i905[i + 0], i905[i + 1], 1, i904, '')
  }
  i900.monsters = i904
  i900.playerTouchSize = new pc.Vec3( i901[10], i901[11], i901[12] )
  request.r(i901[13], i901[14], 0, i900, 'hiddenMonsterPanel')
  return i900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i911 = data
  i910.textureMode = i911[0]
  i910.alignment = i911[1]
  i910.widthCurve = new pc.AnimationCurve( { keys_flow: i911[2] } )
  i910.colorGradient = i911[3] ? new pc.ColorGradient(i911[3][0], i911[3][1], i911[3][2]) : null
  var i913 = i911[4]
  var i912 = []
  for(var i = 0; i < i913.length; i += 3) {
    i912.push( new pc.Vec3( i913[i + 0], i913[i + 1], i913[i + 2] ) );
  }
  i910.positions = i912
  i910.positionCount = i911[5]
  i910.widthMultiplier = i911[6]
  i910.startWidth = i911[7]
  i910.endWidth = i911[8]
  i910.numCornerVertices = i911[9]
  i910.numCapVertices = i911[10]
  i910.useWorldSpace = !!i911[11]
  i910.loop = !!i911[12]
  i910.startColor = new pc.Color(i911[13], i911[14], i911[15], i911[16])
  i910.endColor = new pc.Color(i911[17], i911[18], i911[19], i911[20])
  i910.generateLightingData = !!i911[21]
  i910.enabled = !!i911[22]
  request.r(i911[23], i911[24], 0, i910, 'sharedMaterial')
  var i915 = i911[25]
  var i914 = []
  for(var i = 0; i < i915.length; i += 2) {
  request.r(i915[i + 0], i915[i + 1], 2, i914, '')
  }
  i910.sharedMaterials = i914
  i910.receiveShadows = !!i911[26]
  i910.shadowCastingMode = i911[27]
  i910.sortingLayerID = i911[28]
  i910.sortingOrder = i911[29]
  i910.lightmapIndex = i911[30]
  i910.lightmapSceneIndex = i911[31]
  i910.lightmapScaleOffset = new pc.Vec4( i911[32], i911[33], i911[34], i911[35] )
  i910.lightProbeUsage = i911[36]
  i910.reflectionProbeUsage = i911[37]
  return i910
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i918 = root || request.c( 'TurtorialArrow' )
  var i919 = data
  request.r(i919[0], i919[1], 0, i918, 'lineRenderer')
  i918.offset = new pc.Vec3( i919[2], i919[3], i919[4] )
  i918.planetSegments = i919[5]
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i921 = data
  request.r(i921[0], i921[1], 0, i920, 'animatorController')
  request.r(i921[2], i921[3], 0, i920, 'avatar')
  i920.updateMode = i921[4]
  i920.hasTransformHierarchy = !!i921[5]
  i920.applyRootMotion = !!i921[6]
  var i923 = i921[7]
  var i922 = []
  for(var i = 0; i < i923.length; i += 2) {
  request.r(i923[i + 0], i923[i + 1], 2, i922, '')
  }
  i920.humanBones = i922
  i920.enabled = !!i921[8]
  return i920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i927 = data
  request.r(i927[0], i927[1], 0, i926, 'clip')
  request.r(i927[2], i927[3], 0, i926, 'outputAudioMixerGroup')
  i926.playOnAwake = !!i927[4]
  i926.loop = !!i927[5]
  i926.time = i927[6]
  i926.volume = i927[7]
  i926.pitch = i927[8]
  i926.enabled = !!i927[9]
  return i926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i929 = data
  request.r(i929[0], i929[1], 0, i928, 'sharedMesh')
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i931 = data
  request.r(i931[0], i931[1], 0, i930, 'additionalVertexStreams')
  i930.enabled = !!i931[2]
  request.r(i931[3], i931[4], 0, i930, 'sharedMaterial')
  var i933 = i931[5]
  var i932 = []
  for(var i = 0; i < i933.length; i += 2) {
  request.r(i933[i + 0], i933[i + 1], 2, i932, '')
  }
  i930.sharedMaterials = i932
  i930.receiveShadows = !!i931[6]
  i930.shadowCastingMode = i931[7]
  i930.sortingLayerID = i931[8]
  i930.sortingOrder = i931[9]
  i930.lightmapIndex = i931[10]
  i930.lightmapSceneIndex = i931[11]
  i930.lightmapScaleOffset = new pc.Vec4( i931[12], i931[13], i931[14], i931[15] )
  i930.lightProbeUsage = i931[16]
  i930.reflectionProbeUsage = i931[17]
  return i930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i935 = data
  i934.color = new pc.Color(i935[0], i935[1], i935[2], i935[3])
  request.r(i935[4], i935[5], 0, i934, 'sprite')
  i934.flipX = !!i935[6]
  i934.flipY = !!i935[7]
  i934.drawMode = i935[8]
  i934.size = new pc.Vec2( i935[9], i935[10] )
  i934.tileMode = i935[11]
  i934.adaptiveModeThreshold = i935[12]
  i934.maskInteraction = i935[13]
  i934.spriteSortPoint = i935[14]
  i934.enabled = !!i935[15]
  request.r(i935[16], i935[17], 0, i934, 'sharedMaterial')
  var i937 = i935[18]
  var i936 = []
  for(var i = 0; i < i937.length; i += 2) {
  request.r(i937[i + 0], i937[i + 1], 2, i936, '')
  }
  i934.sharedMaterials = i936
  i934.receiveShadows = !!i935[19]
  i934.shadowCastingMode = i935[20]
  i934.sortingLayerID = i935[21]
  i934.sortingOrder = i935[22]
  i934.lightmapIndex = i935[23]
  i934.lightmapSceneIndex = i935[24]
  i934.lightmapScaleOffset = new pc.Vec4( i935[25], i935[26], i935[27], i935[28] )
  i934.lightProbeUsage = i935[29]
  i934.reflectionProbeUsage = i935[30]
  return i934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i939 = data
  i938.pivot = new pc.Vec2( i939[0], i939[1] )
  i938.anchorMin = new pc.Vec2( i939[2], i939[3] )
  i938.anchorMax = new pc.Vec2( i939[4], i939[5] )
  i938.sizeDelta = new pc.Vec2( i939[6], i939[7] )
  i938.anchoredPosition3D = new pc.Vec3( i939[8], i939[9], i939[10] )
  i938.rotation = new pc.Quat(i939[11], i939[12], i939[13], i939[14])
  i938.scale = new pc.Vec3( i939[15], i939[16], i939[17] )
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i941 = data
  i940.planeDistance = i941[0]
  i940.referencePixelsPerUnit = i941[1]
  i940.isFallbackOverlay = !!i941[2]
  i940.renderMode = i941[3]
  i940.renderOrder = i941[4]
  i940.sortingLayerName = i941[5]
  i940.sortingOrder = i941[6]
  i940.scaleFactor = i941[7]
  request.r(i941[8], i941[9], 0, i940, 'worldCamera')
  i940.overrideSorting = !!i941[10]
  i940.pixelPerfect = !!i941[11]
  i940.targetDisplay = i941[12]
  i940.overridePixelPerfect = !!i941[13]
  i940.enabled = !!i941[14]
  return i940
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i942 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i943 = data
  i942.m_UiScaleMode = i943[0]
  i942.m_ReferencePixelsPerUnit = i943[1]
  i942.m_ScaleFactor = i943[2]
  i942.m_ReferenceResolution = new pc.Vec2( i943[3], i943[4] )
  i942.m_ScreenMatchMode = i943[5]
  i942.m_MatchWidthOrHeight = i943[6]
  i942.m_PhysicalUnit = i943[7]
  i942.m_FallbackScreenDPI = i943[8]
  i942.m_DefaultSpriteDPI = i943[9]
  i942.m_DynamicPixelsPerUnit = i943[10]
  i942.m_PresetInfoIsWorld = !!i943[11]
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i945 = data
  i944.m_Alpha = i945[0]
  i944.m_Interactable = !!i945[1]
  i944.m_BlocksRaycasts = !!i945[2]
  i944.m_IgnoreParentGroups = !!i945[3]
  i944.enabled = !!i945[4]
  return i944
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i947 = data
  i946.m_IgnoreReversedGraphics = !!i947[0]
  i946.m_BlockingObjects = i947[1]
  i946.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i947[2] )
  return i946
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i948 = root || request.c( 'HiddenMonsterPanel' )
  var i949 = data
  request.r(i949[0], i949[1], 0, i948, 'icon')
  i948.openSound = request.d('FMAudio', i949[2], i948.openSound)
  request.r(i949[3], i949[4], 0, i948, 'popRoot')
  i948.popDuration = i949[5]
  return i948
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i950 = root || request.c( 'FMAudio' )
  var i951 = data
  request.r(i951[0], i951[1], 0, i950, 'clip')
  i950.channel = i951[2]
  i950.volume = i951[3]
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i952 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i953 = data
  i952.cullTransparentMesh = !!i953[0]
  return i952
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i954 = root || request.c( 'UnityEngine.UI.Image' )
  var i955 = data
  request.r(i955[0], i955[1], 0, i954, 'm_Sprite')
  i954.m_Type = i955[2]
  i954.m_PreserveAspect = !!i955[3]
  i954.m_FillCenter = !!i955[4]
  i954.m_FillMethod = i955[5]
  i954.m_FillAmount = i955[6]
  i954.m_FillClockwise = !!i955[7]
  i954.m_FillOrigin = i955[8]
  i954.m_UseSpriteMesh = !!i955[9]
  i954.m_PixelsPerUnitMultiplier = i955[10]
  request.r(i955[11], i955[12], 0, i954, 'm_Material')
  i954.m_Maskable = !!i955[13]
  i954.m_Color = new pc.Color(i955[14], i955[15], i955[16], i955[17])
  i954.m_RaycastTarget = !!i955[18]
  i954.m_RaycastPadding = new pc.Vec4( i955[19], i955[20], i955[21], i955[22] )
  return i954
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i956 = root || request.c( 'ScaleYoyo' )
  var i957 = data
  i956.delay = i957[0]
  i956.duration = i957[1]
  i956.easeType = i957[2]
  i956.loops = i957[3]
  i956.loopType = i957[4]
  i956.animationType = i957[5]
  i956.endValueV3 = new pc.Vec3( i957[6], i957[7], i957[8] )
  i956.isRelative = !!i957[9]
  i956.autoPlay = !!i957[10]
  return i956
}

Deserializers["GameButton"] = function (request, data, root) {
  var i958 = root || request.c( 'GameButton' )
  var i959 = data
  request.r(i959[0], i959[1], 0, i958, 'background')
  request.r(i959[2], i959[3], 0, i958, 'icon')
  request.r(i959[4], i959[5], 0, i958, 'title')
  i958.scale = new pc.Vec3( i959[6], i959[7], i959[8] )
  i958.pressAudio = request.d('FMAudio', i959[9], i958.pressAudio)
  i958.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i959[10], i958.m_OnClick)
  i958.m_Navigation = request.d('UnityEngine.UI.Navigation', i959[11], i958.m_Navigation)
  i958.m_Transition = i959[12]
  i958.m_Colors = request.d('UnityEngine.UI.ColorBlock', i959[13], i958.m_Colors)
  i958.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i959[14], i958.m_SpriteState)
  i958.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i959[15], i958.m_AnimationTriggers)
  i958.m_Interactable = !!i959[16]
  request.r(i959[17], i959[18], 0, i958, 'm_TargetGraphic')
  return i958
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i960 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i961 = data
  i960.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i961[0], i960.m_PersistentCalls)
  return i960
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i963 = data
  var i965 = i963[0]
  var i964 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i965.length; i += 1) {
    i964.add(request.d('UnityEngine.Events.PersistentCall', i965[i + 0]));
  }
  i962.m_Calls = i964
  return i962
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i969 = data
  request.r(i969[0], i969[1], 0, i968, 'm_Target')
  i968.m_TargetAssemblyTypeName = i969[2]
  i968.m_MethodName = i969[3]
  i968.m_Mode = i969[4]
  i968.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i969[5], i968.m_Arguments)
  i968.m_CallState = i969[6]
  return i968
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i970 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i971 = data
  i970.m_Mode = i971[0]
  i970.m_WrapAround = !!i971[1]
  request.r(i971[2], i971[3], 0, i970, 'm_SelectOnUp')
  request.r(i971[4], i971[5], 0, i970, 'm_SelectOnDown')
  request.r(i971[6], i971[7], 0, i970, 'm_SelectOnLeft')
  request.r(i971[8], i971[9], 0, i970, 'm_SelectOnRight')
  return i970
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i972 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i973 = data
  i972.m_NormalColor = new pc.Color(i973[0], i973[1], i973[2], i973[3])
  i972.m_HighlightedColor = new pc.Color(i973[4], i973[5], i973[6], i973[7])
  i972.m_PressedColor = new pc.Color(i973[8], i973[9], i973[10], i973[11])
  i972.m_SelectedColor = new pc.Color(i973[12], i973[13], i973[14], i973[15])
  i972.m_DisabledColor = new pc.Color(i973[16], i973[17], i973[18], i973[19])
  i972.m_ColorMultiplier = i973[20]
  i972.m_FadeDuration = i973[21]
  return i972
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i975 = data
  request.r(i975[0], i975[1], 0, i974, 'm_HighlightedSprite')
  request.r(i975[2], i975[3], 0, i974, 'm_PressedSprite')
  request.r(i975[4], i975[5], 0, i974, 'm_SelectedSprite')
  request.r(i975[6], i975[7], 0, i974, 'm_DisabledSprite')
  return i974
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i976 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i977 = data
  i976.m_NormalTrigger = i977[0]
  i976.m_HighlightedTrigger = i977[1]
  i976.m_PressedTrigger = i977[2]
  i976.m_SelectedTrigger = i977[3]
  i976.m_DisabledTrigger = i977[4]
  return i976
}

Deserializers["HideButton"] = function (request, data, root) {
  var i978 = root || request.c( 'HideButton' )
  var i979 = data
  return i978
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i981 = data
  request.r(i981[0], i981[1], 0, i980, 'm_ObjectArgument')
  i980.m_ObjectArgumentAssemblyTypeName = i981[2]
  i980.m_IntArgument = i981[3]
  i980.m_FloatArgument = i981[4]
  i980.m_StringArgument = i981[5]
  i980.m_BoolArgument = !!i981[6]
  return i980
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i982 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i983 = data
  i982.m_hasFontAssetChanged = !!i983[0]
  request.r(i983[1], i983[2], 0, i982, 'm_baseMaterial')
  i982.m_maskOffset = new pc.Vec4( i983[3], i983[4], i983[5], i983[6] )
  i982.m_text = i983[7]
  i982.m_isRightToLeft = !!i983[8]
  request.r(i983[9], i983[10], 0, i982, 'm_fontAsset')
  request.r(i983[11], i983[12], 0, i982, 'm_sharedMaterial')
  var i985 = i983[13]
  var i984 = []
  for(var i = 0; i < i985.length; i += 2) {
  request.r(i985[i + 0], i985[i + 1], 2, i984, '')
  }
  i982.m_fontSharedMaterials = i984
  request.r(i983[14], i983[15], 0, i982, 'm_fontMaterial')
  var i987 = i983[16]
  var i986 = []
  for(var i = 0; i < i987.length; i += 2) {
  request.r(i987[i + 0], i987[i + 1], 2, i986, '')
  }
  i982.m_fontMaterials = i986
  i982.m_fontColor32 = UnityEngine.Color32.ConstructColor(i983[17], i983[18], i983[19], i983[20])
  i982.m_fontColor = new pc.Color(i983[21], i983[22], i983[23], i983[24])
  i982.m_enableVertexGradient = !!i983[25]
  i982.m_colorMode = i983[26]
  i982.m_fontColorGradient = request.d('TMPro.VertexGradient', i983[27], i982.m_fontColorGradient)
  request.r(i983[28], i983[29], 0, i982, 'm_fontColorGradientPreset')
  request.r(i983[30], i983[31], 0, i982, 'm_spriteAsset')
  i982.m_tintAllSprites = !!i983[32]
  request.r(i983[33], i983[34], 0, i982, 'm_StyleSheet')
  i982.m_TextStyleHashCode = i983[35]
  i982.m_overrideHtmlColors = !!i983[36]
  i982.m_faceColor = UnityEngine.Color32.ConstructColor(i983[37], i983[38], i983[39], i983[40])
  i982.m_fontSize = i983[41]
  i982.m_fontSizeBase = i983[42]
  i982.m_fontWeight = i983[43]
  i982.m_enableAutoSizing = !!i983[44]
  i982.m_fontSizeMin = i983[45]
  i982.m_fontSizeMax = i983[46]
  i982.m_fontStyle = i983[47]
  i982.m_HorizontalAlignment = i983[48]
  i982.m_VerticalAlignment = i983[49]
  i982.m_textAlignment = i983[50]
  i982.m_characterSpacing = i983[51]
  i982.m_characterHorizontalScale = i983[52]
  i982.m_wordSpacing = i983[53]
  i982.m_lineSpacing = i983[54]
  i982.m_lineSpacingMax = i983[55]
  i982.m_paragraphSpacing = i983[56]
  i982.m_charWidthMaxAdj = i983[57]
  i982.m_TextWrappingMode = i983[58]
  i982.m_wordWrappingRatios = i983[59]
  i982.m_overflowMode = i983[60]
  request.r(i983[61], i983[62], 0, i982, 'm_linkedTextComponent')
  request.r(i983[63], i983[64], 0, i982, 'parentLinkedComponent')
  i982.m_enableKerning = !!i983[65]
  var i989 = i983[66]
  var i988 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i989.length; i += 1) {
    i988.add(i989[i + 0]);
  }
  i982.m_ActiveFontFeatures = i988
  i982.m_enableExtraPadding = !!i983[67]
  i982.checkPaddingRequired = !!i983[68]
  i982.m_isRichText = !!i983[69]
  i982.m_parseCtrlCharacters = !!i983[70]
  i982.m_isOrthographic = !!i983[71]
  i982.m_isCullingEnabled = !!i983[72]
  i982.m_horizontalMapping = i983[73]
  i982.m_verticalMapping = i983[74]
  i982.m_uvLineOffset = i983[75]
  i982.m_geometrySortingOrder = i983[76]
  i982.m_IsTextObjectScaleStatic = !!i983[77]
  i982.m_VertexBufferAutoSizeReduction = !!i983[78]
  i982.m_useMaxVisibleDescender = !!i983[79]
  i982.m_pageToDisplay = i983[80]
  i982.m_margin = new pc.Vec4( i983[81], i983[82], i983[83], i983[84] )
  i982.m_isUsingLegacyAnimationComponent = !!i983[85]
  i982.m_isVolumetricText = !!i983[86]
  request.r(i983[87], i983[88], 0, i982, 'm_Material')
  i982.m_EmojiFallbackSupport = !!i983[89]
  i982.m_Maskable = !!i983[90]
  i982.m_Color = new pc.Color(i983[91], i983[92], i983[93], i983[94])
  i982.m_RaycastTarget = !!i983[95]
  i982.m_RaycastPadding = new pc.Vec4( i983[96], i983[97], i983[98], i983[99] )
  return i982
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i990 = root || request.c( 'TMPro.VertexGradient' )
  var i991 = data
  i990.topLeft = new pc.Color(i991[0], i991[1], i991[2], i991[3])
  i990.topRight = new pc.Color(i991[4], i991[5], i991[6], i991[7])
  i990.bottomLeft = new pc.Color(i991[8], i991[9], i991[10], i991[11])
  i990.bottomRight = new pc.Color(i991[12], i991[13], i991[14], i991[15])
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i995 = data
  request.r(i995[0], i995[1], 0, i994, 'sharedMesh')
  i994.convex = !!i995[2]
  i994.enabled = !!i995[3]
  i994.isTrigger = !!i995[4]
  request.r(i995[5], i995[6], 0, i994, 'material')
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i997 = data
  i996.center = new pc.Vec3( i997[0], i997[1], i997[2] )
  i996.size = new pc.Vec3( i997[3], i997[4], i997[5] )
  i996.enabled = !!i997[6]
  i996.isTrigger = !!i997[7]
  request.r(i997[8], i997[9], 0, i996, 'material')
  return i996
}

Deserializers["SolidBox"] = function (request, data, root) {
  var i998 = root || request.c( 'SolidBox' )
  var i999 = data
  i998.liftOntoTop = i999[0]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i1001 = data
  i1000.mass = i1001[0]
  i1000.drag = i1001[1]
  i1000.angularDrag = i1001[2]
  i1000.useGravity = !!i1001[3]
  i1000.isKinematic = !!i1001[4]
  i1000.constraints = i1001[5]
  i1000.maxAngularVelocity = i1001[6]
  i1000.collisionDetectionMode = i1001[7]
  i1000.interpolation = i1001[8]
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i1003 = data
  i1002.center = new pc.Vec3( i1003[0], i1003[1], i1003[2] )
  i1002.radius = i1003[3]
  i1002.height = i1003[4]
  i1002.direction = i1003[5]
  i1002.enabled = !!i1003[6]
  i1002.isTrigger = !!i1003[7]
  request.r(i1003[8], i1003[9], 0, i1002, 'material')
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i1005 = data
  i1004.type = i1005[0]
  i1004.color = new pc.Color(i1005[1], i1005[2], i1005[3], i1005[4])
  i1004.cullingMask = i1005[5]
  i1004.intensity = i1005[6]
  i1004.range = i1005[7]
  i1004.spotAngle = i1005[8]
  i1004.shadows = i1005[9]
  i1004.shadowNormalBias = i1005[10]
  i1004.shadowBias = i1005[11]
  i1004.shadowStrength = i1005[12]
  i1004.shadowResolution = i1005[13]
  i1004.lightmapBakeType = i1005[14]
  i1004.renderMode = i1005[15]
  request.r(i1005[16], i1005[17], 0, i1004, 'cookie')
  i1004.cookieSize = i1005[18]
  i1004.shadowNearPlane = i1005[19]
  i1004.occlusionMaskChannel = i1005[20]
  i1004.isBaked = !!i1005[21]
  i1004.mixedLightingMode = i1005[22]
  i1004.enabled = !!i1005[23]
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1007 = data
  i1006.name = i1007[0]
  i1006.index = i1007[1]
  i1006.startup = !!i1007[2]
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1009 = data
  i1008.aspect = i1009[0]
  i1008.orthographic = !!i1009[1]
  i1008.orthographicSize = i1009[2]
  i1008.backgroundColor = new pc.Color(i1009[3], i1009[4], i1009[5], i1009[6])
  i1008.nearClipPlane = i1009[7]
  i1008.farClipPlane = i1009[8]
  i1008.fieldOfView = i1009[9]
  i1008.depth = i1009[10]
  i1008.clearFlags = i1009[11]
  i1008.cullingMask = i1009[12]
  i1008.rect = i1009[13]
  request.r(i1009[14], i1009[15], 0, i1008, 'targetTexture')
  i1008.usePhysicalProperties = !!i1009[16]
  i1008.focalLength = i1009[17]
  i1008.sensorSize = new pc.Vec2( i1009[18], i1009[19] )
  i1008.lensShift = new pc.Vec2( i1009[20], i1009[21] )
  i1008.gateFit = i1009[22]
  i1008.commandBufferCount = i1009[23]
  i1008.cameraType = i1009[24]
  i1008.enabled = !!i1009[25]
  return i1008
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i1010 = root || request.c( 'ScreenDeltaInputSystem' )
  var i1011 = data
  return i1010
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i1012 = root || request.c( 'MonsterProgressBar' )
  var i1013 = data
  i1012.countSceneMonsters = !!i1013[0]
  i1012.startFound = i1013[1]
  i1012.total = i1013[2]
  request.r(i1013[3], i1013[4], 0, i1012, 'fill')
  request.r(i1013[5], i1013[6], 0, i1012, 'countText')
  request.r(i1013[7], i1013[8], 0, i1012, 'icon')
  i1012.fillSpeed = i1013[9]
  return i1012
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.UI.Mask' )
  var i1015 = data
  i1014.m_ShowMaskGraphic = !!i1015[0]
  return i1014
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i1016 = root || request.c( 'StoryTextView' )
  var i1017 = data
  request.r(i1017[0], i1017[1], 0, i1016, 'label')
  i1016.popDuration = i1017[2]
  i1016.pulseAmount = i1017[3]
  i1016.pulseSpeed = i1017[4]
  i1016.fadeDuration = i1017[5]
  return i1016
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1018 = root || request.c( 'UnityEngine.UI.Button' )
  var i1019 = data
  i1018.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1019[0], i1018.m_OnClick)
  i1018.m_Navigation = request.d('UnityEngine.UI.Navigation', i1019[1], i1018.m_Navigation)
  i1018.m_Transition = i1019[2]
  i1018.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1019[3], i1018.m_Colors)
  i1018.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1019[4], i1018.m_SpriteState)
  i1018.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1019[5], i1018.m_AnimationTriggers)
  i1018.m_Interactable = !!i1019[6]
  request.r(i1019[7], i1019[8], 0, i1018, 'm_TargetGraphic')
  return i1018
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i1020 = root || request.c( 'JumpButton' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'character')
  return i1020
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i1022 = root || request.c( 'PlayableJoystick' )
  var i1023 = data
  i1022.handleRange = i1023[0]
  i1022.deadZone = i1023[1]
  i1022.floating = !!i1023[2]
  request.r(i1023[3], i1023[4], 0, i1022, 'background')
  request.r(i1023[5], i1023[6], 0, i1022, 'knob')
  return i1022
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i1024 = root || request.c( 'FMCharacter' )
  var i1025 = data
  request.r(i1025[0], i1025[1], 0, i1024, 'planetTransform')
  request.r(i1025[2], i1025[3], 0, i1024, 'animator')
  request.r(i1025[4], i1025[5], 0, i1024, 'joystick')
  i1024._rotationRate = i1025[6]
  i1024._maxWalkSpeed = i1025[7]
  i1024._maxAcceleration = i1025[8]
  i1024._brakingDecelerationWalking = i1025[9]
  i1024._airControl = i1025[10]
  i1024._jumpImpulse = i1025[11]
  i1024._gravity = new pc.Vec3( i1025[12], i1025[13], i1025[14] )
  i1024._gravityScale = i1025[15]
  request.r(i1025[16], i1025[17], 0, i1024, '_camera')
  i1024.jumpSound = request.d('FMAudio', i1025[18], i1024.jumpSound)
  i1024.stepHeight = i1025[19]
  i1024.sceneryLayers = UnityEngine.LayerMask.FromIntegerValue( i1025[20] )
  return i1024
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i1026 = root || request.c( 'FM3rdInput' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'followTarget')
  i1026.followDistance = i1027[2]
  i1026.followMinDistance = i1027[3]
  i1026.followMaxDistance = i1027[4]
  i1026.maxPitch = i1027[5]
  i1026.minPitch = i1027[6]
  i1026.invertLook = !!i1027[7]
  i1026.lookSensitivity = new pc.Vec2( i1027[8], i1027[9] )
  request.r(i1027[10], i1027[11], 0, i1026, 'planetTransform')
  i1026.cameraDistance = i1027[12]
  i1026.cameraRadius = i1027[13]
  i1026.cameraReturnSpeed = i1027[14]
  request.r(i1027[15], i1027[16], 0, i1026, 'cam')
  request.r(i1027[17], i1027[18], 0, i1026, 'lookArea')
  i1026.extraRoll = i1027[19]
  i1026.autoReturnDelay = i1027[20]
  i1026.autoReturnSpeed = i1027[21]
  i1026.defaultPitch = i1027[22]
  i1026.enableAutoReturn = !!i1027[23]
  i1026.forwardSpeedMultiplier = i1027[24]
  i1026.backwardSpeedMultiplier = i1027[25]
  return i1026
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i1028 = root || request.c( 'FindMonsterPlayerControl' )
  var i1029 = data
  request.r(i1029[0], i1029[1], 0, i1028, 'playerSO')
  request.r(i1029[2], i1029[3], 0, i1028, 'playerBase')
  request.r(i1029[4], i1029[5], 0, i1028, 'morphRoot')
  request.r(i1029[6], i1029[7], 0, i1028, 'poopFx')
  request.r(i1029[8], i1029[9], 0, i1028, 'poopRoot')
  request.r(i1029[10], i1029[11], 0, i1028, 'trailSpeed')
  i1028.popSound = request.d('FMAudio', i1029[12], i1028.popSound)
  i1028.respawnBelowY = i1029[13]
  return i1028
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i1030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i1031 = data
  i1030.enabled = !!i1031[0]
  i1030.center = new pc.Vec3( i1031[1], i1031[2], i1031[3] )
  i1030.radius = i1031[4]
  i1030.height = i1031[5]
  i1030.minMoveDistance = i1031[6]
  i1030.skinWidth = i1031[7]
  i1030.enableOverlapRecovery = !!i1031[8]
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1033 = data
  request.r(i1033[0], i1033[1], 0, i1032, 'sharedMesh')
  var i1035 = i1033[2]
  var i1034 = []
  for(var i = 0; i < i1035.length; i += 2) {
  request.r(i1035[i + 0], i1035[i + 1], 2, i1034, '')
  }
  i1032.bones = i1034
  i1032.updateWhenOffscreen = !!i1033[3]
  i1032.localBounds = i1033[4]
  request.r(i1033[5], i1033[6], 0, i1032, 'rootBone')
  var i1037 = i1033[7]
  var i1036 = []
  for(var i = 0; i < i1037.length; i += 1) {
    i1036.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1037[i + 0]) );
  }
  i1032.blendShapesWeights = i1036
  i1032.enabled = !!i1033[8]
  request.r(i1033[9], i1033[10], 0, i1032, 'sharedMaterial')
  var i1039 = i1033[11]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 2) {
  request.r(i1039[i + 0], i1039[i + 1], 2, i1038, '')
  }
  i1032.sharedMaterials = i1038
  i1032.receiveShadows = !!i1033[12]
  i1032.shadowCastingMode = i1033[13]
  i1032.sortingLayerID = i1033[14]
  i1032.sortingOrder = i1033[15]
  i1032.lightmapIndex = i1033[16]
  i1032.lightmapSceneIndex = i1033[17]
  i1032.lightmapScaleOffset = new pc.Vec4( i1033[18], i1033[19], i1033[20], i1033[21] )
  i1032.lightProbeUsage = i1033[22]
  i1032.reflectionProbeUsage = i1033[23]
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1043 = data
  i1042.weight = i1043[0]
  return i1042
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i1044 = root || request.c( 'CharacterFootstep' )
  var i1045 = data
  request.r(i1045[0], i1045[1], 0, i1044, 'ecmCharacter')
  i1044.audioSource = request.d('FMAudio', i1045[2], i1044.audioSource)
  i1044.speed = i1045[3]
  return i1044
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1046 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1047 = data
  request.r(i1047[0], i1047[1], 0, i1046, 'm_FirstSelected')
  i1046.m_sendNavigationEvents = !!i1047[2]
  i1046.m_DragThreshold = i1047[3]
  return i1046
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1048 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1049 = data
  i1048.m_HorizontalAxis = i1049[0]
  i1048.m_VerticalAxis = i1049[1]
  i1048.m_SubmitButton = i1049[2]
  i1048.m_CancelButton = i1049[3]
  i1048.m_InputActionsPerSecond = i1049[4]
  i1048.m_RepeatDelay = i1049[5]
  i1048.m_ForceModuleActive = !!i1049[6]
  i1048.m_SendPointerHoverToParent = !!i1049[7]
  return i1048
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i1050 = root || request.c( 'PlayableAudio' )
  var i1051 = data
  request.r(i1051[0], i1051[1], 0, i1050, 'source')
  request.r(i1051[2], i1051[3], 0, i1050, 'buttonClick')
  return i1050
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1052 = root || request.c( 'LunaController' )
  var i1053 = data
  i1052.LimitTimePlay = !!i1053[0]
  i1052.TimePlay = i1053[1]
  i1052.LimitClick = !!i1053[2]
  i1052.MaxClick = i1053[3]
  request.r(i1053[4], i1053[5], 0, i1052, 'BGM')
  request.r(i1053[6], i1053[7], 0, i1052, 'musicSource')
  i1052.musicVolume = i1053[8]
  var i1055 = i1053[9]
  var i1054 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1055.length; i += 2) {
  request.r(i1055[i + 0], i1055[i + 1], 1, i1054, '')
  }
  i1052.CTA = i1054
  request.r(i1053[10], i1053[11], 0, i1052, 'endCard')
  request.r(i1053[12], i1053[13], 0, i1052, 'clickLimitCard')
  return i1052
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i1058 = root || request.c( 'PointerHand' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'pivot')
  request.r(i1059[2], i1059[3], 0, i1058, 'visual')
  request.r(i1059[4], i1059[5], 0, i1058, 'ripple')
  i1058.height = i1059[6]
  i1058.fingerDirection = new pc.Vec2( i1059[7], i1059[8] )
  i1058.cycle = i1059[9]
  i1058.pause = i1059[10]
  i1058.liftDistance = i1059[11]
  i1058.rippleScale = i1059[12]
  i1058.appearDuration = i1059[13]
  return i1058
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i1060 = root || request.c( 'ShineBurst' )
  var i1061 = data
  request.r(i1061[0], i1061[1], 0, i1060, 'sprite')
  i1060.duration = i1061[2]
  i1060.startScale = i1061[3]
  i1060.endScale = i1061[4]
  return i1060
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i1062 = root || request.c( 'ScreenTransition' )
  var i1063 = data
  request.r(i1063[0], i1063[1], 0, i1062, 'overlay')
  request.r(i1063[2], i1063[3], 0, i1062, 'glow')
  request.r(i1063[4], i1063[5], 0, i1062, 'swirl')
  request.r(i1063[6], i1063[7], 0, i1062, 'swirlInner')
  request.r(i1063[8], i1063[9], 0, i1062, 'flash')
  var i1065 = i1063[10]
  var i1064 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1065.length; i += 2) {
  request.r(i1065[i + 0], i1065[i + 1], 1, i1064, '')
  }
  i1062.sparkles = i1064
  request.r(i1063[11], i1063[12], 0, i1062, 'vortex')
  var i1067 = i1063[13]
  var i1066 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1067.length; i += 2) {
  request.r(i1067[i + 0], i1067[i + 1], 1, i1066, '')
  }
  i1062.vortexArms = i1066
  i1062.coverDuration = i1063[14]
  i1062.holdDuration = i1063[15]
  i1062.revealDuration = i1063[16]
  i1062.swirlSpeed = i1063[17]
  i1062.swirlMaxScale = i1063[18]
  i1062.sparkleRadius = i1063[19]
  i1062.sparkleInnerRadius = i1063[20]
  i1062.overlayPulseColor = new pc.Color(i1063[21], i1063[22], i1063[23], i1063[24])
  i1062.vortexSpeed = i1063[25]
  i1062.sparkleSpin = i1063[26]
  request.r(i1063[27], i1063[28], 0, i1062, 'warpCamera')
  i1062.warpFov = i1063[29]
  request.r(i1063[30], i1063[31], 0, i1062, 'cameraRig')
  i1062.rollDegrees = i1063[32]
  return i1062
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i1070 = root || request.c( 'MorphHuntStory' )
  var i1071 = data
  request.r(i1071[0], i1071[1], 0, i1070, 'player')
  request.r(i1071[2], i1071[3], 0, i1070, 'look')
  var i1073 = i1071[4]
  var i1072 = []
  for(var i = 0; i < i1073.length; i += 2) {
  request.r(i1073[i + 0], i1073[i + 1], 2, i1072, '')
  }
  i1070.morphs = i1072
  var i1075 = i1071[5]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 2) {
  request.r(i1075[i + 0], i1075[i + 1], 2, i1074, '')
  }
  i1070.finalIcons = i1074
  request.r(i1071[6], i1071[7], 0, i1070, 'startLookAt')
  i1070.startPitch = i1071[8]
  request.r(i1071[9], i1071[10], 0, i1070, 'hand')
  i1070.handOffset = new pc.Vec3( i1071[11], i1071[12], i1071[13] )
  request.r(i1071[14], i1071[15], 0, i1070, 'storyText')
  request.r(i1071[16], i1071[17], 0, i1070, 'unlockText')
  request.r(i1071[18], i1071[19], 0, i1070, 'shine')
  request.r(i1071[20], i1071[21], 0, i1070, 'finalPanel')
  request.r(i1071[22], i1071[23], 0, i1070, 'snow')
  var i1077 = i1071[24]
  var i1076 = []
  for(var i = 0; i < i1077.length; i += 2) {
  request.r(i1077[i + 0], i1077[i + 1], 2, i1076, '')
  }
  i1070.confetti = i1076
  i1070.introText = i1071[25]
  i1070.unlockedFormat = i1071[26]
  i1070.introDelay = i1071[27]
  i1070.handHideDistance = i1071[28]
  i1070.finalDuration = i1071[29]
  return i1070
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i1084 = root || request.c( 'PlayableFrame' )
  var i1085 = data
  request.r(i1085[0], i1085[1], 0, i1084, 'popRoot')
  i1084.popDuration = i1085[2]
  return i1084
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i1086 = root || request.c( 'ControlsTutorial' )
  var i1087 = data
  request.r(i1087[0], i1087[1], 0, i1086, 'player')
  request.r(i1087[2], i1087[3], 0, i1086, 'look')
  request.r(i1087[4], i1087[5], 0, i1086, 'hand')
  request.r(i1087[6], i1087[7], 0, i1086, 'text')
  request.r(i1087[8], i1087[9], 0, i1086, 'viewFrom')
  request.r(i1087[10], i1087[11], 0, i1086, 'viewTo')
  request.r(i1087[12], i1087[13], 0, i1086, 'joystickRing')
  request.r(i1087[14], i1087[15], 0, i1086, 'jumpButton')
  i1086.viewText = i1087[16]
  i1086.moveText = i1087[17]
  i1086.jumpText = i1087[18]
  i1086.lookDegrees = i1087[19]
  i1086.moveDistance = i1087[20]
  i1086.jumps = i1087[21]
  i1086.jumpStep = !!i1087[22]
  i1086.startDelay = i1087[23]
  i1086.stepGap = i1087[24]
  i1086.swipeDuration = i1087[25]
  i1086.joystickSwipe = i1087[26]
  return i1086
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i1088 = root || request.c( 'HiddenMonster' )
  var i1089 = data
  request.r(i1089[0], i1089[1], 0, i1088, 'checkMark')
  request.r(i1089[2], i1089[3], 0, i1088, 'claimFx')
  return i1088
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i1090 = root || request.c( 'BarrelFailWatcher' )
  var i1091 = data
  request.r(i1091[0], i1091[1], 0, i1090, 'player')
  request.r(i1091[2], i1091[3], 0, i1090, 'target')
  i1090.zoneCenter = new pc.Vec3( i1091[4], i1091[5], i1091[6] )
  i1090.zoneSize = new pc.Vec3( i1091[7], i1091[8], i1091[9] )
  i1090.floorY = i1091[10]
  i1090.floorTolerance = i1091[11]
  i1090.minRise = i1091[12]
  i1090.voidY = i1091[13]
  request.r(i1091[14], i1091[15], 0, i1090, 'failText')
  i1090.message = i1091[16]
  i1090.showDuration = i1091[17]
  i1090.failSound = request.d('FMAudio', i1091[18], i1090.failSound)
  return i1090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1093 = data
  i1092.ambientIntensity = i1093[0]
  i1092.reflectionIntensity = i1093[1]
  i1092.ambientMode = i1093[2]
  i1092.ambientLight = new pc.Color(i1093[3], i1093[4], i1093[5], i1093[6])
  i1092.ambientSkyColor = new pc.Color(i1093[7], i1093[8], i1093[9], i1093[10])
  i1092.ambientGroundColor = new pc.Color(i1093[11], i1093[12], i1093[13], i1093[14])
  i1092.ambientEquatorColor = new pc.Color(i1093[15], i1093[16], i1093[17], i1093[18])
  i1092.fogColor = new pc.Color(i1093[19], i1093[20], i1093[21], i1093[22])
  i1092.fogEndDistance = i1093[23]
  i1092.fogStartDistance = i1093[24]
  i1092.fogDensity = i1093[25]
  i1092.fog = !!i1093[26]
  request.r(i1093[27], i1093[28], 0, i1092, 'skybox')
  i1092.fogMode = i1093[29]
  var i1095 = i1093[30]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1095[i + 0]) );
  }
  i1092.lightmaps = i1094
  i1092.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1093[31], i1092.lightProbes)
  i1092.lightmapsMode = i1093[32]
  i1092.mixedBakeMode = i1093[33]
  i1092.environmentLightingMode = i1093[34]
  i1092.ambientProbe = new pc.SphericalHarmonicsL2(i1093[35])
  request.r(i1093[36], i1093[37], 0, i1092, 'customReflection')
  request.r(i1093[38], i1093[39], 0, i1092, 'defaultReflection')
  i1092.defaultReflectionMode = i1093[40]
  i1092.defaultReflectionResolution = i1093[41]
  i1092.sunLightObjectId = i1093[42]
  i1092.pixelLightCount = i1093[43]
  i1092.defaultReflectionHDR = !!i1093[44]
  i1092.hasLightDataAsset = !!i1093[45]
  i1092.hasManualGenerate = !!i1093[46]
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1099 = data
  request.r(i1099[0], i1099[1], 0, i1098, 'lightmapColor')
  request.r(i1099[2], i1099[3], 0, i1098, 'lightmapDirection')
  request.r(i1099[4], i1099[5], 0, i1098, 'shadowMask')
  return i1098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1100 = root || new UnityEngine.LightProbes()
  var i1101 = data
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1107 = data
  var i1109 = i1107[0]
  var i1108 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1109.length; i += 1) {
    i1108.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1109[i + 0]));
  }
  i1106.ShaderCompilationErrors = i1108
  i1106.name = i1107[1]
  i1106.guid = i1107[2]
  var i1111 = i1107[3]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 1) {
    i1110.push( i1111[i + 0] );
  }
  i1106.shaderDefinedKeywords = i1110
  var i1113 = i1107[4]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1113[i + 0]) );
  }
  i1106.passes = i1112
  var i1115 = i1107[5]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1115[i + 0]) );
  }
  i1106.usePasses = i1114
  var i1117 = i1107[6]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1117[i + 0]) );
  }
  i1106.defaultParameterValues = i1116
  request.r(i1107[7], i1107[8], 0, i1106, 'unityFallbackShader')
  i1106.readDepth = !!i1107[9]
  i1106.hasDepthOnlyPass = !!i1107[10]
  i1106.isCreatedByShaderGraph = !!i1107[11]
  i1106.disableBatching = !!i1107[12]
  i1106.compiled = !!i1107[13]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1121 = data
  i1120.shaderName = i1121[0]
  i1120.errorMessage = i1121[1]
  return i1120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1126 = root || new pc.UnityShaderPass()
  var i1127 = data
  i1126.id = i1127[0]
  i1126.subShaderIndex = i1127[1]
  i1126.name = i1127[2]
  i1126.passType = i1127[3]
  i1126.grabPassTextureName = i1127[4]
  i1126.usePass = !!i1127[5]
  i1126.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[6], i1126.zTest)
  i1126.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[7], i1126.zWrite)
  i1126.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[8], i1126.culling)
  i1126.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1127[9], i1126.blending)
  i1126.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1127[10], i1126.alphaBlending)
  i1126.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[11], i1126.colorWriteMask)
  i1126.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[12], i1126.offsetUnits)
  i1126.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[13], i1126.offsetFactor)
  i1126.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[14], i1126.stencilRef)
  i1126.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[15], i1126.stencilReadMask)
  i1126.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[16], i1126.stencilWriteMask)
  i1126.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1127[17], i1126.stencilOp)
  i1126.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1127[18], i1126.stencilOpFront)
  i1126.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1127[19], i1126.stencilOpBack)
  var i1129 = i1127[20]
  var i1128 = []
  for(var i = 0; i < i1129.length; i += 1) {
    i1128.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1129[i + 0]) );
  }
  i1126.tags = i1128
  var i1131 = i1127[21]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 1) {
    i1130.push( i1131[i + 0] );
  }
  i1126.passDefinedKeywords = i1130
  var i1133 = i1127[22]
  var i1132 = []
  for(var i = 0; i < i1133.length; i += 1) {
    i1132.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1133[i + 0]) );
  }
  i1126.passDefinedKeywordGroups = i1132
  var i1135 = i1127[23]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 1) {
    i1134.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1135[i + 0]) );
  }
  i1126.variants = i1134
  var i1137 = i1127[24]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 1) {
    i1136.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1137[i + 0]) );
  }
  i1126.excludedVariants = i1136
  i1126.hasDepthReader = !!i1127[25]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1139 = data
  i1138.val = i1139[0]
  i1138.name = i1139[1]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1141 = data
  i1140.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[0], i1140.src)
  i1140.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[1], i1140.dst)
  i1140.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[2], i1140.op)
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1143 = data
  i1142.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1143[0], i1142.pass)
  i1142.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1143[1], i1142.fail)
  i1142.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1143[2], i1142.zFail)
  i1142.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1143[3], i1142.comp)
  return i1142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1147 = data
  i1146.name = i1147[0]
  i1146.value = i1147[1]
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1151 = data
  var i1153 = i1151[0]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 1) {
    i1152.push( i1153[i + 0] );
  }
  i1150.keywords = i1152
  i1150.hasDiscard = !!i1151[1]
  return i1150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1157 = data
  i1156.passId = i1157[0]
  i1156.subShaderIndex = i1157[1]
  var i1159 = i1157[2]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.push( i1159[i + 0] );
  }
  i1156.keywords = i1158
  i1156.vertexProgram = i1157[3]
  i1156.fragmentProgram = i1157[4]
  i1156.exportedForWebGl2 = !!i1157[5]
  i1156.readDepth = !!i1157[6]
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1163 = data
  request.r(i1163[0], i1163[1], 0, i1162, 'shader')
  i1162.pass = i1163[2]
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1167 = data
  i1166.name = i1167[0]
  i1166.type = i1167[1]
  i1166.value = new pc.Vec4( i1167[2], i1167[3], i1167[4], i1167[5] )
  i1166.textureValue = i1167[6]
  i1166.shaderPropertyFlag = i1167[7]
  return i1166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1169 = data
  i1168.name = i1169[0]
  request.r(i1169[1], i1169[2], 0, i1168, 'texture')
  i1168.aabb = i1169[3]
  i1168.vertices = i1169[4]
  i1168.triangles = i1169[5]
  i1168.textureRect = UnityEngine.Rect.MinMaxRect(i1169[6], i1169[7], i1169[8], i1169[9])
  i1168.packedRect = UnityEngine.Rect.MinMaxRect(i1169[10], i1169[11], i1169[12], i1169[13])
  i1168.border = new pc.Vec4( i1169[14], i1169[15], i1169[16], i1169[17] )
  i1168.transparency = i1169[18]
  i1168.bounds = i1169[19]
  i1168.pixelsPerUnit = i1169[20]
  i1168.textureWidth = i1169[21]
  i1168.textureHeight = i1169[22]
  i1168.nativeSize = new pc.Vec2( i1169[23], i1169[24] )
  i1168.pivot = new pc.Vec2( i1169[25], i1169[26] )
  i1168.textureRectOffset = new pc.Vec2( i1169[27], i1169[28] )
  return i1168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1171 = data
  i1170.name = i1171[0]
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1173 = data
  i1172.name = i1173[0]
  i1172.wrapMode = i1173[1]
  i1172.isLooping = !!i1173[2]
  i1172.length = i1173[3]
  var i1175 = i1173[4]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1175[i + 0]) );
  }
  i1172.curves = i1174
  var i1177 = i1173[5]
  var i1176 = []
  for(var i = 0; i < i1177.length; i += 1) {
    i1176.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1177[i + 0]) );
  }
  i1172.events = i1176
  i1172.halfPrecision = !!i1173[6]
  i1172._frameRate = i1173[7]
  i1172.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1173[8], i1172.localBounds)
  i1172.hasMuscleCurves = !!i1173[9]
  var i1179 = i1173[10]
  var i1178 = []
  for(var i = 0; i < i1179.length; i += 1) {
    i1178.push( i1179[i + 0] );
  }
  i1172.clipMuscleConstant = i1178
  i1172.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1173[11], i1172.clipBindingConstant)
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1183 = data
  i1182.path = i1183[0]
  i1182.hash = i1183[1]
  i1182.componentType = i1183[2]
  i1182.property = i1183[3]
  i1182.keys = i1183[4]
  var i1185 = i1183[5]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1185[i + 0]) );
  }
  i1182.objectReferenceKeys = i1184
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1189 = data
  i1188.time = i1189[0]
  request.r(i1189[1], i1189[2], 0, i1188, 'value')
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1193 = data
  i1192.functionName = i1193[0]
  i1192.floatParameter = i1193[1]
  i1192.intParameter = i1193[2]
  i1192.stringParameter = i1193[3]
  request.r(i1193[4], i1193[5], 0, i1192, 'objectReferenceParameter')
  i1192.time = i1193[6]
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1195 = data
  i1194.center = new pc.Vec3( i1195[0], i1195[1], i1195[2] )
  i1194.extends = new pc.Vec3( i1195[3], i1195[4], i1195[5] )
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1199 = data
  var i1201 = i1199[0]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( i1201[i + 0] );
  }
  i1198.genericBindings = i1200
  var i1203 = i1199[1]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.push( i1203[i + 0] );
  }
  i1198.pptrCurveMapping = i1202
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i1204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i1205 = data
  i1204.name = i1205[0]
  i1204.blendParameter = i1205[1]
  i1204.blendParameterY = i1205[2]
  i1204.blendType = i1205[3]
  var i1207 = i1205[4]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i1207[i + 0]) );
  }
  i1204.children = i1206
  i1204.useAutomaticThresholds = !!i1205[5]
  i1204.minThreshold = i1205[6]
  i1204.maxThreshold = i1205[7]
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i1210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i1211 = data
  request.r(i1211[0], i1211[1], 0, i1210, 'motion')
  i1210.threshold = i1211[2]
  i1210.position = new pc.Vec2( i1211[3], i1211[4] )
  i1210.timeScale = i1211[5]
  i1210.cycleOffset = i1211[6]
  i1210.directBlendParameter = i1211[7]
  i1210.mirror = !!i1211[8]
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1213 = data
  i1212.name = i1213[0]
  var i1215 = i1213[1]
  var i1214 = []
  for(var i = 0; i < i1215.length; i += 1) {
    i1214.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1215[i + 0]) );
  }
  i1212.layers = i1214
  var i1217 = i1213[2]
  var i1216 = []
  for(var i = 0; i < i1217.length; i += 1) {
    i1216.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1217[i + 0]) );
  }
  i1212.parameters = i1216
  i1212.animationClips = i1213[3]
  i1212.avatarUnsupported = i1213[4]
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1221 = data
  i1220.name = i1221[0]
  i1220.defaultWeight = i1221[1]
  i1220.blendingMode = i1221[2]
  i1220.avatarMask = i1221[3]
  i1220.syncedLayerIndex = i1221[4]
  i1220.syncedLayerAffectsTiming = !!i1221[5]
  i1220.syncedLayers = i1221[6]
  i1220.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1221[7], i1220.stateMachine)
  return i1220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1223 = data
  i1222.id = i1223[0]
  i1222.name = i1223[1]
  i1222.path = i1223[2]
  var i1225 = i1223[3]
  var i1224 = []
  for(var i = 0; i < i1225.length; i += 1) {
    i1224.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1225[i + 0]) );
  }
  i1222.states = i1224
  var i1227 = i1223[4]
  var i1226 = []
  for(var i = 0; i < i1227.length; i += 1) {
    i1226.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1227[i + 0]) );
  }
  i1222.machines = i1226
  var i1229 = i1223[5]
  var i1228 = []
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1229[i + 0]) );
  }
  i1222.entryStateTransitions = i1228
  var i1231 = i1223[6]
  var i1230 = []
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1231[i + 0]) );
  }
  i1222.exitStateTransitions = i1230
  var i1233 = i1223[7]
  var i1232 = []
  for(var i = 0; i < i1233.length; i += 1) {
    i1232.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1233[i + 0]) );
  }
  i1222.anyStateTransitions = i1232
  i1222.defaultStateId = i1223[8]
  return i1222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1237 = data
  i1236.id = i1237[0]
  i1236.name = i1237[1]
  i1236.cycleOffset = i1237[2]
  i1236.cycleOffsetParameter = i1237[3]
  i1236.cycleOffsetParameterActive = !!i1237[4]
  i1236.mirror = !!i1237[5]
  i1236.mirrorParameter = i1237[6]
  i1236.mirrorParameterActive = !!i1237[7]
  i1236.motionId = i1237[8]
  i1236.nameHash = i1237[9]
  i1236.fullPathHash = i1237[10]
  i1236.speed = i1237[11]
  i1236.speedParameter = i1237[12]
  i1236.speedParameterActive = !!i1237[13]
  i1236.tag = i1237[14]
  i1236.tagHash = i1237[15]
  i1236.writeDefaultValues = !!i1237[16]
  var i1239 = i1237[17]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 2) {
  request.r(i1239[i + 0], i1239[i + 1], 2, i1238, '')
  }
  i1236.behaviours = i1238
  var i1241 = i1237[18]
  var i1240 = []
  for(var i = 0; i < i1241.length; i += 1) {
    i1240.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1241[i + 0]) );
  }
  i1236.transitions = i1240
  return i1236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1247 = data
  i1246.fullPath = i1247[0]
  i1246.canTransitionToSelf = !!i1247[1]
  i1246.duration = i1247[2]
  i1246.exitTime = i1247[3]
  i1246.hasExitTime = !!i1247[4]
  i1246.hasFixedDuration = !!i1247[5]
  i1246.interruptionSource = i1247[6]
  i1246.offset = i1247[7]
  i1246.orderedInterruption = !!i1247[8]
  i1246.destinationStateId = i1247[9]
  i1246.isExit = !!i1247[10]
  i1246.mute = !!i1247[11]
  i1246.solo = !!i1247[12]
  var i1249 = i1247[13]
  var i1248 = []
  for(var i = 0; i < i1249.length; i += 1) {
    i1248.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1249[i + 0]) );
  }
  i1246.conditions = i1248
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1253 = data
  i1252.mode = i1253[0]
  i1252.parameter = i1253[1]
  i1252.threshold = i1253[2]
  return i1252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1259 = data
  i1258.destinationStateId = i1259[0]
  i1258.isExit = !!i1259[1]
  i1258.mute = !!i1259[2]
  i1258.solo = !!i1259[3]
  var i1261 = i1259[4]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1261[i + 0]) );
  }
  i1258.conditions = i1260
  return i1258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1265 = data
  i1264.defaultBool = !!i1265[0]
  i1264.defaultFloat = i1265[1]
  i1264.defaultInt = i1265[2]
  i1264.name = i1265[3]
  i1264.nameHash = i1265[4]
  i1264.type = i1265[5]
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i1266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i1267 = data
  i1266.name = i1267[0]
  request.r(i1267[1], i1267[2], 0, i1266, '_runtimeAnimatorController')
  var i1269 = i1267[3]
  var i1268 = []
  for(var i = 0; i < i1269.length; i += 2) {
  request.r(i1269[i + 0], i1269[i + 1], 2, i1268, '')
  }
  i1266._originalAnimationClips = i1268
  var i1271 = i1267[4]
  var i1270 = []
  for(var i = 0; i < i1271.length; i += 2) {
  request.r(i1271[i + 0], i1271[i + 1], 2, i1270, '')
  }
  i1266._overrideAnimationClips = i1270
  var i1273 = i1267[5]
  var i1272 = []
  for(var i = 0; i < i1273.length; i += 2) {
  request.r(i1273[i + 0], i1273[i + 1], 2, i1272, '')
  }
  i1266._animationClips = i1272
  var i1275 = i1267[6]
  var i1274 = []
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.push( request.d('UnityEngine.AnimationClipPair', i1275[i + 0]) );
  }
  i1266._animationClipPairs = i1274
  return i1266
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i1280 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'originalClip')
  request.r(i1281[2], i1281[3], 0, i1280, 'overrideClip')
  return i1280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1283 = data
  i1282.name = i1283[0]
  i1282.bytes64 = i1283[1]
  i1282.data = i1283[2]
  return i1282
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1284 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1285 = data
  i1284.normalStyle = i1285[0]
  i1284.normalSpacingOffset = i1285[1]
  i1284.boldStyle = i1285[2]
  i1284.boldSpacing = i1285[3]
  i1284.italicStyle = i1285[4]
  i1284.tabSize = i1285[5]
  request.r(i1285[6], i1285[7], 0, i1284, 'atlas')
  i1284.m_SourceFontFileGUID = i1285[8]
  i1284.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1285[9], i1284.m_CreationSettings)
  request.r(i1285[10], i1285[11], 0, i1284, 'm_SourceFontFile')
  i1284.m_SourceFontFilePath = i1285[12]
  i1284.m_AtlasPopulationMode = i1285[13]
  i1284.InternalDynamicOS = !!i1285[14]
  var i1287 = i1285[15]
  var i1286 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.add(request.d('UnityEngine.TextCore.Glyph', i1287[i + 0]));
  }
  i1284.m_GlyphTable = i1286
  var i1289 = i1285[16]
  var i1288 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1289.length; i += 1) {
    i1288.add(request.d('TMPro.TMP_Character', i1289[i + 0]));
  }
  i1284.m_CharacterTable = i1288
  var i1291 = i1285[17]
  var i1290 = []
  for(var i = 0; i < i1291.length; i += 2) {
  request.r(i1291[i + 0], i1291[i + 1], 2, i1290, '')
  }
  i1284.m_AtlasTextures = i1290
  i1284.m_AtlasTextureIndex = i1285[18]
  i1284.m_IsMultiAtlasTexturesEnabled = !!i1285[19]
  i1284.m_GetFontFeatures = !!i1285[20]
  i1284.m_ClearDynamicDataOnBuild = !!i1285[21]
  i1284.m_AtlasWidth = i1285[22]
  i1284.m_AtlasHeight = i1285[23]
  i1284.m_AtlasPadding = i1285[24]
  i1284.m_AtlasRenderMode = i1285[25]
  var i1293 = i1285[26]
  var i1292 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1293.length; i += 1) {
    i1292.add(request.d('UnityEngine.TextCore.GlyphRect', i1293[i + 0]));
  }
  i1284.m_UsedGlyphRects = i1292
  var i1295 = i1285[27]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.add(request.d('UnityEngine.TextCore.GlyphRect', i1295[i + 0]));
  }
  i1284.m_FreeGlyphRects = i1294
  i1284.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1285[28], i1284.m_FontFeatureTable)
  i1284.m_ShouldReimportFontFeatures = !!i1285[29]
  var i1297 = i1285[30]
  var i1296 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1297.length; i += 2) {
  request.r(i1297[i + 0], i1297[i + 1], 1, i1296, '')
  }
  i1284.m_FallbackFontAssetTable = i1296
  var i1299 = i1285[31]
  var i1298 = []
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.push( request.d('TMPro.TMP_FontWeightPair', i1299[i + 0]) );
  }
  i1284.m_FontWeightTable = i1298
  var i1301 = i1285[32]
  var i1300 = []
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.push( request.d('TMPro.TMP_FontWeightPair', i1301[i + 0]) );
  }
  i1284.fontWeights = i1300
  i1284.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1285[33], i1284.m_fontInfo)
  var i1303 = i1285[34]
  var i1302 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.add(request.d('TMPro.TMP_Glyph', i1303[i + 0]));
  }
  i1284.m_glyphInfoList = i1302
  i1284.m_KerningTable = request.d('TMPro.KerningTable', i1285[35], i1284.m_KerningTable)
  var i1305 = i1285[36]
  var i1304 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1305.length; i += 2) {
  request.r(i1305[i + 0], i1305[i + 1], 1, i1304, '')
  }
  i1284.fallbackFontAssets = i1304
  i1284.m_Version = i1285[37]
  i1284.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1285[38], i1284.m_FaceInfo)
  request.r(i1285[39], i1285[40], 0, i1284, 'm_Material')
  return i1284
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1306 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1307 = data
  i1306.sourceFontFileName = i1307[0]
  i1306.sourceFontFileGUID = i1307[1]
  i1306.faceIndex = i1307[2]
  i1306.pointSizeSamplingMode = i1307[3]
  i1306.pointSize = i1307[4]
  i1306.padding = i1307[5]
  i1306.paddingMode = i1307[6]
  i1306.packingMode = i1307[7]
  i1306.atlasWidth = i1307[8]
  i1306.atlasHeight = i1307[9]
  i1306.characterSetSelectionMode = i1307[10]
  i1306.characterSequence = i1307[11]
  i1306.referencedFontAssetGUID = i1307[12]
  i1306.referencedTextAssetGUID = i1307[13]
  i1306.fontStyle = i1307[14]
  i1306.fontStyleModifier = i1307[15]
  i1306.renderMode = i1307[16]
  i1306.includeFontFeatures = !!i1307[17]
  return i1306
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1310 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1311 = data
  i1310.m_Index = i1311[0]
  i1310.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1311[1], i1310.m_Metrics)
  i1310.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1311[2], i1310.m_GlyphRect)
  i1310.m_Scale = i1311[3]
  i1310.m_AtlasIndex = i1311[4]
  i1310.m_ClassDefinitionType = i1311[5]
  return i1310
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1312 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1313 = data
  i1312.m_Width = i1313[0]
  i1312.m_Height = i1313[1]
  i1312.m_HorizontalBearingX = i1313[2]
  i1312.m_HorizontalBearingY = i1313[3]
  i1312.m_HorizontalAdvance = i1313[4]
  return i1312
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1314 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1315 = data
  i1314.m_X = i1315[0]
  i1314.m_Y = i1315[1]
  i1314.m_Width = i1315[2]
  i1314.m_Height = i1315[3]
  return i1314
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.TMP_Character' )
  var i1319 = data
  i1318.m_ElementType = i1319[0]
  i1318.m_Unicode = i1319[1]
  i1318.m_GlyphIndex = i1319[2]
  i1318.m_Scale = i1319[3]
  return i1318
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1324 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1325 = data
  var i1327 = i1325[0]
  var i1326 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1327.length; i += 1) {
    i1326.add(request.d('TMPro.MultipleSubstitutionRecord', i1327[i + 0]));
  }
  i1324.m_MultipleSubstitutionRecords = i1326
  var i1329 = i1325[1]
  var i1328 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.add(request.d('TMPro.LigatureSubstitutionRecord', i1329[i + 0]));
  }
  i1324.m_LigatureSubstitutionRecords = i1328
  var i1331 = i1325[2]
  var i1330 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1331[i + 0]));
  }
  i1324.m_GlyphPairAdjustmentRecords = i1330
  var i1333 = i1325[3]
  var i1332 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1333[i + 0]));
  }
  i1324.m_MarkToBaseAdjustmentRecords = i1332
  var i1335 = i1325[4]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1335[i + 0]));
  }
  i1324.m_MarkToMarkAdjustmentRecords = i1334
  return i1324
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1338 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1339 = data
  i1338.m_TargetGlyphID = i1339[0]
  i1338.m_SubstituteGlyphIDs = i1339[1]
  return i1338
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1342 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1343 = data
  i1342.m_ComponentGlyphIDs = i1343[0]
  i1342.m_LigatureGlyphID = i1343[1]
  return i1342
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1346 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1347 = data
  i1346.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1347[0], i1346.m_FirstAdjustmentRecord)
  i1346.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1347[1], i1346.m_SecondAdjustmentRecord)
  i1346.m_FeatureLookupFlags = i1347[2]
  return i1346
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1348 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1349 = data
  i1348.m_GlyphIndex = i1349[0]
  i1348.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1349[1], i1348.m_GlyphValueRecord)
  return i1348
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1351 = data
  i1350.m_XPlacement = i1351[0]
  i1350.m_YPlacement = i1351[1]
  i1350.m_XAdvance = i1351[2]
  i1350.m_YAdvance = i1351[3]
  return i1350
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1354 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1355 = data
  i1354.m_BaseGlyphID = i1355[0]
  i1354.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1355[1], i1354.m_BaseGlyphAnchorPoint)
  i1354.m_MarkGlyphID = i1355[2]
  i1354.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1355[3], i1354.m_MarkPositionAdjustment)
  return i1354
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1356 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1357 = data
  i1356.m_XCoordinate = i1357[0]
  i1356.m_YCoordinate = i1357[1]
  return i1356
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1358 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1359 = data
  i1358.m_XPositionAdjustment = i1359[0]
  i1358.m_YPositionAdjustment = i1359[1]
  return i1358
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1362 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1363 = data
  i1362.m_BaseMarkGlyphID = i1363[0]
  i1362.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1363[1], i1362.m_BaseMarkGlyphAnchorPoint)
  i1362.m_CombiningMarkGlyphID = i1363[2]
  i1362.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1363[3], i1362.m_CombiningMarkPositionAdjustment)
  return i1362
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1368 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1369 = data
  request.r(i1369[0], i1369[1], 0, i1368, 'regularTypeface')
  request.r(i1369[2], i1369[3], 0, i1368, 'italicTypeface')
  return i1368
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1370 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1371 = data
  i1370.Name = i1371[0]
  i1370.PointSize = i1371[1]
  i1370.Scale = i1371[2]
  i1370.CharacterCount = i1371[3]
  i1370.LineHeight = i1371[4]
  i1370.Baseline = i1371[5]
  i1370.Ascender = i1371[6]
  i1370.CapHeight = i1371[7]
  i1370.Descender = i1371[8]
  i1370.CenterLine = i1371[9]
  i1370.SuperscriptOffset = i1371[10]
  i1370.SubscriptOffset = i1371[11]
  i1370.SubSize = i1371[12]
  i1370.Underline = i1371[13]
  i1370.UnderlineThickness = i1371[14]
  i1370.strikethrough = i1371[15]
  i1370.strikethroughThickness = i1371[16]
  i1370.TabWidth = i1371[17]
  i1370.Padding = i1371[18]
  i1370.AtlasWidth = i1371[19]
  i1370.AtlasHeight = i1371[20]
  return i1370
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1374 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1375 = data
  i1374.id = i1375[0]
  i1374.x = i1375[1]
  i1374.y = i1375[2]
  i1374.width = i1375[3]
  i1374.height = i1375[4]
  i1374.xOffset = i1375[5]
  i1374.yOffset = i1375[6]
  i1374.xAdvance = i1375[7]
  i1374.scale = i1375[8]
  return i1374
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1376 = root || request.c( 'TMPro.KerningTable' )
  var i1377 = data
  var i1379 = i1377[0]
  var i1378 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.add(request.d('TMPro.KerningPair', i1379[i + 0]));
  }
  i1376.kerningPairs = i1378
  return i1376
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1382 = root || request.c( 'TMPro.KerningPair' )
  var i1383 = data
  i1382.xOffset = i1383[0]
  i1382.m_FirstGlyph = i1383[1]
  i1382.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1383[2], i1382.m_FirstGlyphAdjustments)
  i1382.m_SecondGlyph = i1383[3]
  i1382.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1383[4], i1382.m_SecondGlyphAdjustments)
  i1382.m_IgnoreSpacingAdjustments = !!i1383[5]
  return i1382
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1384 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1385 = data
  i1384.m_FaceIndex = i1385[0]
  i1384.m_FamilyName = i1385[1]
  i1384.m_StyleName = i1385[2]
  i1384.m_PointSize = i1385[3]
  i1384.m_Scale = i1385[4]
  i1384.m_UnitsPerEM = i1385[5]
  i1384.m_LineHeight = i1385[6]
  i1384.m_AscentLine = i1385[7]
  i1384.m_CapLine = i1385[8]
  i1384.m_MeanLine = i1385[9]
  i1384.m_Baseline = i1385[10]
  i1384.m_DescentLine = i1385[11]
  i1384.m_SuperscriptOffset = i1385[12]
  i1384.m_SuperscriptSize = i1385[13]
  i1384.m_SubscriptOffset = i1385[14]
  i1384.m_SubscriptSize = i1385[15]
  i1384.m_UnderlineOffset = i1385[16]
  i1384.m_UnderlineThickness = i1385[17]
  i1384.m_StrikethroughOffset = i1385[18]
  i1384.m_StrikethroughThickness = i1385[19]
  i1384.m_TabWidth = i1385[20]
  return i1384
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i1386 = root || request.c( 'PlayerSO' )
  var i1387 = data
  i1386.maxSpeed = i1387[0]
  i1386.jumpImpulse = i1387[1]
  return i1386
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i1388 = root || request.c( 'FindMonsterDatabase' )
  var i1389 = data
  var i1391 = i1389[0]
  var i1390 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i1391.length; i += 2) {
  request.r(i1391[i + 0], i1391[i + 1], 1, i1390, '')
  }
  i1388.database = i1390
  return i1388
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i1394 = root || request.c( 'MonsterSO' )
  var i1395 = data
  i1394.id = i1395[0]
  i1394.displayName = i1395[1]
  request.r(i1395[2], i1395[3], 0, i1394, 'icon')
  request.r(i1395[4], i1395[5], 0, i1394, 'prefab')
  return i1394
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.TMP_Settings' )
  var i1397 = data
  i1396.assetVersion = i1397[0]
  i1396.m_TextWrappingMode = i1397[1]
  i1396.m_enableKerning = !!i1397[2]
  var i1399 = i1397[3]
  var i1398 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1399.length; i += 1) {
    i1398.add(i1399[i + 0]);
  }
  i1396.m_ActiveFontFeatures = i1398
  i1396.m_enableExtraPadding = !!i1397[4]
  i1396.m_enableTintAllSprites = !!i1397[5]
  i1396.m_enableParseEscapeCharacters = !!i1397[6]
  i1396.m_EnableRaycastTarget = !!i1397[7]
  i1396.m_GetFontFeaturesAtRuntime = !!i1397[8]
  i1396.m_missingGlyphCharacter = i1397[9]
  i1396.m_ClearDynamicDataOnBuild = !!i1397[10]
  i1396.m_warningsDisabled = !!i1397[11]
  request.r(i1397[12], i1397[13], 0, i1396, 'm_defaultFontAsset')
  i1396.m_defaultFontAssetPath = i1397[14]
  i1396.m_defaultFontSize = i1397[15]
  i1396.m_defaultAutoSizeMinRatio = i1397[16]
  i1396.m_defaultAutoSizeMaxRatio = i1397[17]
  i1396.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1397[18], i1397[19] )
  i1396.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1397[20], i1397[21] )
  i1396.m_autoSizeTextContainer = !!i1397[22]
  i1396.m_IsTextObjectScaleStatic = !!i1397[23]
  var i1401 = i1397[24]
  var i1400 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1401.length; i += 2) {
  request.r(i1401[i + 0], i1401[i + 1], 1, i1400, '')
  }
  i1396.m_fallbackFontAssets = i1400
  i1396.m_matchMaterialPreset = !!i1397[25]
  i1396.m_HideSubTextObjects = !!i1397[26]
  request.r(i1397[27], i1397[28], 0, i1396, 'm_defaultSpriteAsset')
  i1396.m_defaultSpriteAssetPath = i1397[29]
  i1396.m_enableEmojiSupport = !!i1397[30]
  i1396.m_MissingCharacterSpriteUnicode = i1397[31]
  var i1403 = i1397[32]
  var i1402 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1403.length; i += 2) {
  request.r(i1403[i + 0], i1403[i + 1], 1, i1402, '')
  }
  i1396.m_EmojiFallbackTextAssets = i1402
  i1396.m_defaultColorGradientPresetsPath = i1397[33]
  request.r(i1397[34], i1397[35], 0, i1396, 'm_defaultStyleSheet')
  i1396.m_StyleSheetsResourcePath = i1397[36]
  request.r(i1397[37], i1397[38], 0, i1396, 'm_leadingCharacters')
  request.r(i1397[39], i1397[40], 0, i1396, 'm_followingCharacters')
  i1396.m_UseModernHangulLineBreakingRules = !!i1397[41]
  return i1396
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1406 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1407 = data
  request.r(i1407[0], i1407[1], 0, i1406, 'spriteSheet')
  var i1409 = i1407[2]
  var i1408 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.add(request.d('TMPro.TMP_Sprite', i1409[i + 0]));
  }
  i1406.spriteInfoList = i1408
  var i1411 = i1407[3]
  var i1410 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1411.length; i += 2) {
  request.r(i1411[i + 0], i1411[i + 1], 1, i1410, '')
  }
  i1406.fallbackSpriteAssets = i1410
  var i1413 = i1407[4]
  var i1412 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.add(request.d('TMPro.TMP_SpriteCharacter', i1413[i + 0]));
  }
  i1406.m_SpriteCharacterTable = i1412
  var i1415 = i1407[5]
  var i1414 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.add(request.d('TMPro.TMP_SpriteGlyph', i1415[i + 0]));
  }
  i1406.m_GlyphTable = i1414
  i1406.m_Version = i1407[6]
  i1406.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1407[7], i1406.m_FaceInfo)
  request.r(i1407[8], i1407[9], 0, i1406, 'm_Material')
  return i1406
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1418 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1419 = data
  i1418.name = i1419[0]
  i1418.hashCode = i1419[1]
  i1418.unicode = i1419[2]
  i1418.pivot = new pc.Vec2( i1419[3], i1419[4] )
  request.r(i1419[5], i1419[6], 0, i1418, 'sprite')
  i1418.id = i1419[7]
  i1418.x = i1419[8]
  i1418.y = i1419[9]
  i1418.width = i1419[10]
  i1418.height = i1419[11]
  i1418.xOffset = i1419[12]
  i1418.yOffset = i1419[13]
  i1418.xAdvance = i1419[14]
  i1418.scale = i1419[15]
  return i1418
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1424 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1425 = data
  i1424.m_Name = i1425[0]
  i1424.m_ElementType = i1425[1]
  i1424.m_Unicode = i1425[2]
  i1424.m_GlyphIndex = i1425[3]
  i1424.m_Scale = i1425[4]
  return i1424
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1428 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1429 = data
  request.r(i1429[0], i1429[1], 0, i1428, 'sprite')
  i1428.m_Index = i1429[2]
  i1428.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1429[3], i1428.m_Metrics)
  i1428.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1429[4], i1428.m_GlyphRect)
  i1428.m_Scale = i1429[5]
  i1428.m_AtlasIndex = i1429[6]
  i1428.m_ClassDefinitionType = i1429[7]
  return i1428
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1430 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1431 = data
  var i1433 = i1431[0]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.add(request.d('TMPro.TMP_Style', i1433[i + 0]));
  }
  i1430.m_StyleList = i1432
  return i1430
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1436 = root || request.c( 'TMPro.TMP_Style' )
  var i1437 = data
  i1436.m_Name = i1437[0]
  i1436.m_HashCode = i1437[1]
  i1436.m_OpeningDefinition = i1437[2]
  i1436.m_ClosingDefinition = i1437[3]
  i1436.m_OpeningTagArray = i1437[4]
  i1436.m_ClosingTagArray = i1437[5]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1439 = data
  var i1441 = i1439[0]
  var i1440 = []
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1441[i + 0]) );
  }
  i1438.files = i1440
  i1438.componentToPrefabIds = i1439[1]
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1445 = data
  i1444.path = i1445[0]
  request.r(i1445[1], i1445[2], 0, i1444, 'unityObject')
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1447 = data
  var i1449 = i1447[0]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1449[i + 0]) );
  }
  i1446.scriptsExecutionOrder = i1448
  var i1451 = i1447[1]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1451[i + 0]) );
  }
  i1446.sortingLayers = i1450
  var i1453 = i1447[2]
  var i1452 = []
  for(var i = 0; i < i1453.length; i += 1) {
    i1452.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1453[i + 0]) );
  }
  i1446.cullingLayers = i1452
  i1446.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1447[3], i1446.timeSettings)
  i1446.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1447[4], i1446.physicsSettings)
  i1446.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1447[5], i1446.physics2DSettings)
  i1446.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1447[6], i1446.qualitySettings)
  i1446.enableRealtimeShadows = !!i1447[7]
  i1446.enableAutoInstancing = !!i1447[8]
  i1446.enableStaticBatching = !!i1447[9]
  i1446.enableDynamicBatching = !!i1447[10]
  i1446.usePreservativeDynamicBatching = !!i1447[11]
  i1446.lightmapEncodingQuality = i1447[12]
  i1446.desiredColorSpace = i1447[13]
  var i1455 = i1447[14]
  var i1454 = []
  for(var i = 0; i < i1455.length; i += 1) {
    i1454.push( i1455[i + 0] );
  }
  i1446.allTags = i1454
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1459 = data
  i1458.name = i1459[0]
  i1458.value = i1459[1]
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1463 = data
  i1462.id = i1463[0]
  i1462.name = i1463[1]
  i1462.value = i1463[2]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1467 = data
  i1466.id = i1467[0]
  i1466.name = i1467[1]
  return i1466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1468 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1469 = data
  i1468.fixedDeltaTime = i1469[0]
  i1468.maximumDeltaTime = i1469[1]
  i1468.timeScale = i1469[2]
  i1468.maximumParticleTimestep = i1469[3]
  return i1468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1471 = data
  i1470.gravity = new pc.Vec3( i1471[0], i1471[1], i1471[2] )
  i1470.defaultSolverIterations = i1471[3]
  i1470.bounceThreshold = i1471[4]
  i1470.autoSyncTransforms = !!i1471[5]
  i1470.autoSimulation = !!i1471[6]
  var i1473 = i1471[7]
  var i1472 = []
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1473[i + 0]) );
  }
  i1470.collisionMatrix = i1472
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1476 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1477 = data
  i1476.enabled = !!i1477[0]
  i1476.layerId = i1477[1]
  i1476.otherLayerId = i1477[2]
  return i1476
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1478 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1479 = data
  request.r(i1479[0], i1479[1], 0, i1478, 'material')
  i1478.gravity = new pc.Vec2( i1479[2], i1479[3] )
  i1478.positionIterations = i1479[4]
  i1478.velocityIterations = i1479[5]
  i1478.velocityThreshold = i1479[6]
  i1478.maxLinearCorrection = i1479[7]
  i1478.maxAngularCorrection = i1479[8]
  i1478.maxTranslationSpeed = i1479[9]
  i1478.maxRotationSpeed = i1479[10]
  i1478.baumgarteScale = i1479[11]
  i1478.baumgarteTOIScale = i1479[12]
  i1478.timeToSleep = i1479[13]
  i1478.linearSleepTolerance = i1479[14]
  i1478.angularSleepTolerance = i1479[15]
  i1478.defaultContactOffset = i1479[16]
  i1478.autoSimulation = !!i1479[17]
  i1478.queriesHitTriggers = !!i1479[18]
  i1478.queriesStartInColliders = !!i1479[19]
  i1478.callbacksOnDisable = !!i1479[20]
  i1478.reuseCollisionCallbacks = !!i1479[21]
  i1478.autoSyncTransforms = !!i1479[22]
  var i1481 = i1479[23]
  var i1480 = []
  for(var i = 0; i < i1481.length; i += 1) {
    i1480.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1481[i + 0]) );
  }
  i1478.collisionMatrix = i1480
  return i1478
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1485 = data
  i1484.enabled = !!i1485[0]
  i1484.layerId = i1485[1]
  i1484.otherLayerId = i1485[2]
  return i1484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1486 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1487 = data
  var i1489 = i1487[0]
  var i1488 = []
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1489[i + 0]) );
  }
  i1486.qualityLevels = i1488
  var i1491 = i1487[1]
  var i1490 = []
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.push( i1491[i + 0] );
  }
  i1486.names = i1490
  i1486.shadows = i1487[2]
  i1486.anisotropicFiltering = i1487[3]
  i1486.antiAliasing = i1487[4]
  i1486.lodBias = i1487[5]
  i1486.shadowCascades = i1487[6]
  i1486.shadowDistance = i1487[7]
  i1486.shadowmaskMode = i1487[8]
  i1486.shadowProjection = i1487[9]
  i1486.shadowResolution = i1487[10]
  i1486.softParticles = !!i1487[11]
  i1486.softVegetation = !!i1487[12]
  i1486.activeColorSpace = i1487[13]
  i1486.desiredColorSpace = i1487[14]
  i1486.masterTextureLimit = i1487[15]
  i1486.maxQueuedFrames = i1487[16]
  i1486.particleRaycastBudget = i1487[17]
  i1486.pixelLightCount = i1487[18]
  i1486.realtimeReflectionProbes = !!i1487[19]
  i1486.shadowCascade2Split = i1487[20]
  i1486.shadowCascade4Split = new pc.Vec3( i1487[21], i1487[22], i1487[23] )
  i1486.streamingMipmapsActive = !!i1487[24]
  i1486.vSyncCount = i1487[25]
  i1486.asyncUploadBufferSize = i1487[26]
  i1486.asyncUploadTimeSlice = i1487[27]
  i1486.billboardsFaceCameraPosition = !!i1487[28]
  i1486.shadowNearPlaneOffset = i1487[29]
  i1486.streamingMipmapsMemoryBudget = i1487[30]
  i1486.maximumLODLevel = i1487[31]
  i1486.streamingMipmapsAddAllCameras = !!i1487[32]
  i1486.streamingMipmapsMaxLevelReduction = i1487[33]
  i1486.streamingMipmapsRenderersPerFrame = i1487[34]
  i1486.resolutionScalingFixedDPIFactor = i1487[35]
  i1486.streamingMipmapsMaxFileIORequests = i1487[36]
  i1486.currentQualityLevel = i1487[37]
  return i1486
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1497 = data
  i1496.weight = i1497[0]
  i1496.vertices = i1497[1]
  i1496.normals = i1497[2]
  i1496.tangents = i1497[3]
  return i1496
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1498 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1499 = data
  i1498.xPlacement = i1499[0]
  i1498.yPlacement = i1499[1]
  i1498.xAdvance = i1499[2]
  i1498.yAdvance = i1499[3]
  return i1498
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1644";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4234";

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

Deserializers.buildID = "792b8ad7-40f3-4f7d-830b-e055c5fed86d";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

