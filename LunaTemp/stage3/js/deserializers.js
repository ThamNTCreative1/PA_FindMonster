var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i718 = root || request.c( 'UnityEngine.JointSpring' )
  var i719 = data
  i718.spring = i719[0]
  i718.damper = i719[1]
  i718.targetPosition = i719[2]
  return i718
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i720 = root || request.c( 'UnityEngine.JointMotor' )
  var i721 = data
  i720.m_TargetVelocity = i721[0]
  i720.m_Force = i721[1]
  i720.m_FreeSpin = i721[2]
  return i720
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i722 = root || request.c( 'UnityEngine.JointLimits' )
  var i723 = data
  i722.m_Min = i723[0]
  i722.m_Max = i723[1]
  i722.m_Bounciness = i723[2]
  i722.m_BounceMinVelocity = i723[3]
  i722.m_ContactDistance = i723[4]
  i722.minBounce = i723[5]
  i722.maxBounce = i723[6]
  return i722
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i724 = root || request.c( 'UnityEngine.JointDrive' )
  var i725 = data
  i724.m_PositionSpring = i725[0]
  i724.m_PositionDamper = i725[1]
  i724.m_MaximumForce = i725[2]
  i724.m_UseAcceleration = i725[3]
  return i724
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i726 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i727 = data
  i726.m_Spring = i727[0]
  i726.m_Damper = i727[1]
  return i726
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i728 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i729 = data
  i728.m_Limit = i729[0]
  i728.m_Bounciness = i729[1]
  i728.m_ContactDistance = i729[2]
  return i728
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i731 = data
  i730.m_ExtremumSlip = i731[0]
  i730.m_ExtremumValue = i731[1]
  i730.m_AsymptoteSlip = i731[2]
  i730.m_AsymptoteValue = i731[3]
  i730.m_Stiffness = i731[4]
  return i730
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i733 = data
  i732.m_LowerAngle = i733[0]
  i732.m_UpperAngle = i733[1]
  return i732
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i735 = data
  i734.m_MotorSpeed = i735[0]
  i734.m_MaximumMotorTorque = i735[1]
  return i734
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i737 = data
  i736.m_DampingRatio = i737[0]
  i736.m_Frequency = i737[1]
  i736.m_Angle = i737[2]
  return i736
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i739 = data
  i738.m_LowerTranslation = i739[0]
  i738.m_UpperTranslation = i739[1]
  return i738
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i741 = data
  i740.name = i741[0]
  i740.width = i741[1]
  i740.height = i741[2]
  i740.mipmapCount = i741[3]
  i740.anisoLevel = i741[4]
  i740.filterMode = i741[5]
  i740.hdr = !!i741[6]
  i740.format = i741[7]
  i740.wrapMode = i741[8]
  i740.alphaIsTransparency = !!i741[9]
  i740.alphaSource = i741[10]
  i740.graphicsFormat = i741[11]
  i740.sRGBTexture = !!i741[12]
  i740.desiredColorSpace = i741[13]
  i740.wrapU = i741[14]
  i740.wrapV = i741[15]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i742 = root || new pc.UnityMaterial()
  var i743 = data
  i742.name = i743[0]
  request.r(i743[1], i743[2], 0, i742, 'shader')
  i742.renderQueue = i743[3]
  i742.enableInstancing = !!i743[4]
  var i745 = i743[5]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i745[i + 0]) );
  }
  i742.floatParameters = i744
  var i747 = i743[6]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i747[i + 0]) );
  }
  i742.colorParameters = i746
  var i749 = i743[7]
  var i748 = []
  for(var i = 0; i < i749.length; i += 1) {
    i748.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i749[i + 0]) );
  }
  i742.vectorParameters = i748
  var i751 = i743[8]
  var i750 = []
  for(var i = 0; i < i751.length; i += 1) {
    i750.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i751[i + 0]) );
  }
  i742.textureParameters = i750
  var i753 = i743[9]
  var i752 = []
  for(var i = 0; i < i753.length; i += 1) {
    i752.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i753[i + 0]) );
  }
  i742.materialFlags = i752
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i757 = data
  i756.name = i757[0]
  i756.value = i757[1]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i761 = data
  i760.name = i761[0]
  i760.value = new pc.Color(i761[1], i761[2], i761[3], i761[4])
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i765 = data
  i764.name = i765[0]
  i764.value = new pc.Vec4( i765[1], i765[2], i765[3], i765[4] )
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i768 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i769 = data
  i768.name = i769[0]
  request.r(i769[1], i769[2], 0, i768, 'value')
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i773 = data
  i772.name = i773[0]
  i772.enabled = !!i773[1]
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i774 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i775 = data
  i774.name = i775[0]
  i774.halfPrecision = !!i775[1]
  i774.useSimplification = !!i775[2]
  i774.useUInt32IndexFormat = !!i775[3]
  i774.vertexCount = i775[4]
  i774.aabb = i775[5]
  var i777 = i775[6]
  var i776 = []
  for(var i = 0; i < i777.length; i += 1) {
    i776.push( !!i777[i + 0] );
  }
  i774.streams = i776
  i774.vertices = i775[7]
  var i779 = i775[8]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i779[i + 0]) );
  }
  i774.subMeshes = i778
  var i781 = i775[9]
  var i780 = []
  for(var i = 0; i < i781.length; i += 16) {
    i780.push( new pc.Mat4().setData(i781[i + 0], i781[i + 1], i781[i + 2], i781[i + 3],  i781[i + 4], i781[i + 5], i781[i + 6], i781[i + 7],  i781[i + 8], i781[i + 9], i781[i + 10], i781[i + 11],  i781[i + 12], i781[i + 13], i781[i + 14], i781[i + 15]) );
  }
  i774.bindposes = i780
  var i783 = i775[10]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i783[i + 0]) );
  }
  i774.blendShapes = i782
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i789 = data
  i788.triangles = i789[0]
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i795 = data
  i794.name = i795[0]
  var i797 = i795[1]
  var i796 = []
  for(var i = 0; i < i797.length; i += 1) {
    i796.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i797[i + 0]) );
  }
  i794.frames = i796
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i799 = data
  i798.position = new pc.Vec3( i799[0], i799[1], i799[2] )
  i798.scale = new pc.Vec3( i799[3], i799[4], i799[5] )
  i798.rotation = new pc.Quat(i799[6], i799[7], i799[8], i799[9])
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i801 = data
  i800.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i801[0], i800.main)
  i800.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i801[1], i800.colorBySpeed)
  i800.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i801[2], i800.colorOverLifetime)
  i800.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i801[3], i800.emission)
  i800.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i801[4], i800.rotationBySpeed)
  i800.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i801[5], i800.rotationOverLifetime)
  i800.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i801[6], i800.shape)
  i800.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i801[7], i800.sizeBySpeed)
  i800.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i801[8], i800.sizeOverLifetime)
  i800.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i801[9], i800.textureSheetAnimation)
  i800.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i801[10], i800.velocityOverLifetime)
  i800.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i801[11], i800.noise)
  i800.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i801[12], i800.inheritVelocity)
  i800.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i801[13], i800.forceOverLifetime)
  i800.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i801[14], i800.limitVelocityOverLifetime)
  i800.useAutoRandomSeed = !!i801[15]
  i800.randomSeed = i801[16]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i802 = root || new pc.ParticleSystemMain()
  var i803 = data
  i802.duration = i803[0]
  i802.loop = !!i803[1]
  i802.prewarm = !!i803[2]
  i802.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[3], i802.startDelay)
  i802.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[4], i802.startLifetime)
  i802.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[5], i802.startSpeed)
  i802.startSize3D = !!i803[6]
  i802.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[7], i802.startSizeX)
  i802.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[8], i802.startSizeY)
  i802.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[9], i802.startSizeZ)
  i802.startRotation3D = !!i803[10]
  i802.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[11], i802.startRotationX)
  i802.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[12], i802.startRotationY)
  i802.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[13], i802.startRotationZ)
  i802.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i803[14], i802.startColor)
  i802.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i803[15], i802.gravityModifier)
  i802.simulationSpace = i803[16]
  request.r(i803[17], i803[18], 0, i802, 'customSimulationSpace')
  i802.simulationSpeed = i803[19]
  i802.useUnscaledTime = !!i803[20]
  i802.scalingMode = i803[21]
  i802.playOnAwake = !!i803[22]
  i802.maxParticles = i803[23]
  i802.emitterVelocityMode = i803[24]
  i802.stopAction = i803[25]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i804 = root || new pc.MinMaxCurve()
  var i805 = data
  i804.mode = i805[0]
  i804.curveMin = new pc.AnimationCurve( { keys_flow: i805[1] } )
  i804.curveMax = new pc.AnimationCurve( { keys_flow: i805[2] } )
  i804.curveMultiplier = i805[3]
  i804.constantMin = i805[4]
  i804.constantMax = i805[5]
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i806 = root || new pc.MinMaxGradient()
  var i807 = data
  i806.mode = i807[0]
  i806.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i807[1], i806.gradientMin)
  i806.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i807[2], i806.gradientMax)
  i806.colorMin = new pc.Color(i807[3], i807[4], i807[5], i807[6])
  i806.colorMax = new pc.Color(i807[7], i807[8], i807[9], i807[10])
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i809 = data
  i808.mode = i809[0]
  var i811 = i809[1]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i811[i + 0]) );
  }
  i808.colorKeys = i810
  var i813 = i809[2]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i813[i + 0]) );
  }
  i808.alphaKeys = i812
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i814 = root || new pc.ParticleSystemColorBySpeed()
  var i815 = data
  i814.enabled = !!i815[0]
  i814.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i815[1], i814.color)
  i814.range = new pc.Vec2( i815[2], i815[3] )
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i819 = data
  i818.color = new pc.Color(i819[0], i819[1], i819[2], i819[3])
  i818.time = i819[4]
  return i818
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i823 = data
  i822.alpha = i823[0]
  i822.time = i823[1]
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i824 = root || new pc.ParticleSystemColorOverLifetime()
  var i825 = data
  i824.enabled = !!i825[0]
  i824.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i825[1], i824.color)
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i826 = root || new pc.ParticleSystemEmitter()
  var i827 = data
  i826.enabled = !!i827[0]
  i826.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i827[1], i826.rateOverTime)
  i826.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i827[2], i826.rateOverDistance)
  var i829 = i827[3]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i829[i + 0]) );
  }
  i826.bursts = i828
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i832 = root || new pc.ParticleSystemBurst()
  var i833 = data
  i832.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i833[0], i832.count)
  i832.cycleCount = i833[1]
  i832.minCount = i833[2]
  i832.maxCount = i833[3]
  i832.repeatInterval = i833[4]
  i832.time = i833[5]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i834 = root || new pc.ParticleSystemRotationBySpeed()
  var i835 = data
  i834.enabled = !!i835[0]
  i834.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[1], i834.x)
  i834.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[2], i834.y)
  i834.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i835[3], i834.z)
  i834.separateAxes = !!i835[4]
  i834.range = new pc.Vec2( i835[5], i835[6] )
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i836 = root || new pc.ParticleSystemRotationOverLifetime()
  var i837 = data
  i836.enabled = !!i837[0]
  i836.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i837[1], i836.x)
  i836.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i837[2], i836.y)
  i836.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i837[3], i836.z)
  i836.separateAxes = !!i837[4]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i838 = root || new pc.ParticleSystemShape()
  var i839 = data
  i838.enabled = !!i839[0]
  i838.shapeType = i839[1]
  i838.randomDirectionAmount = i839[2]
  i838.sphericalDirectionAmount = i839[3]
  i838.randomPositionAmount = i839[4]
  i838.alignToDirection = !!i839[5]
  i838.radius = i839[6]
  i838.radiusMode = i839[7]
  i838.radiusSpread = i839[8]
  i838.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i839[9], i838.radiusSpeed)
  i838.radiusThickness = i839[10]
  i838.angle = i839[11]
  i838.length = i839[12]
  i838.boxThickness = new pc.Vec3( i839[13], i839[14], i839[15] )
  i838.meshShapeType = i839[16]
  request.r(i839[17], i839[18], 0, i838, 'mesh')
  request.r(i839[19], i839[20], 0, i838, 'meshRenderer')
  request.r(i839[21], i839[22], 0, i838, 'skinnedMeshRenderer')
  i838.useMeshMaterialIndex = !!i839[23]
  i838.meshMaterialIndex = i839[24]
  i838.useMeshColors = !!i839[25]
  i838.normalOffset = i839[26]
  i838.arc = i839[27]
  i838.arcMode = i839[28]
  i838.arcSpread = i839[29]
  i838.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i839[30], i838.arcSpeed)
  i838.donutRadius = i839[31]
  i838.position = new pc.Vec3( i839[32], i839[33], i839[34] )
  i838.rotation = new pc.Vec3( i839[35], i839[36], i839[37] )
  i838.scale = new pc.Vec3( i839[38], i839[39], i839[40] )
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i840 = root || new pc.ParticleSystemSizeBySpeed()
  var i841 = data
  i840.enabled = !!i841[0]
  i840.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i841[1], i840.x)
  i840.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i841[2], i840.y)
  i840.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i841[3], i840.z)
  i840.separateAxes = !!i841[4]
  i840.range = new pc.Vec2( i841[5], i841[6] )
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i842 = root || new pc.ParticleSystemSizeOverLifetime()
  var i843 = data
  i842.enabled = !!i843[0]
  i842.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i843[1], i842.x)
  i842.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i843[2], i842.y)
  i842.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i843[3], i842.z)
  i842.separateAxes = !!i843[4]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i844 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i845 = data
  i844.enabled = !!i845[0]
  i844.mode = i845[1]
  i844.animation = i845[2]
  i844.numTilesX = i845[3]
  i844.numTilesY = i845[4]
  i844.useRandomRow = !!i845[5]
  i844.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i845[6], i844.frameOverTime)
  i844.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i845[7], i844.startFrame)
  i844.cycleCount = i845[8]
  i844.rowIndex = i845[9]
  i844.flipU = i845[10]
  i844.flipV = i845[11]
  i844.spriteCount = i845[12]
  var i847 = i845[13]
  var i846 = []
  for(var i = 0; i < i847.length; i += 2) {
  request.r(i847[i + 0], i847[i + 1], 2, i846, '')
  }
  i844.sprites = i846
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i850 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i851 = data
  i850.enabled = !!i851[0]
  i850.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[1], i850.x)
  i850.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[2], i850.y)
  i850.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[3], i850.z)
  i850.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[4], i850.radial)
  i850.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[5], i850.speedModifier)
  i850.space = i851[6]
  i850.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[7], i850.orbitalX)
  i850.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[8], i850.orbitalY)
  i850.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[9], i850.orbitalZ)
  i850.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[10], i850.orbitalOffsetX)
  i850.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[11], i850.orbitalOffsetY)
  i850.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i851[12], i850.orbitalOffsetZ)
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i852 = root || new pc.ParticleSystemNoise()
  var i853 = data
  i852.enabled = !!i853[0]
  i852.separateAxes = !!i853[1]
  i852.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[2], i852.strengthX)
  i852.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[3], i852.strengthY)
  i852.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[4], i852.strengthZ)
  i852.frequency = i853[5]
  i852.damping = !!i853[6]
  i852.octaveCount = i853[7]
  i852.octaveMultiplier = i853[8]
  i852.octaveScale = i853[9]
  i852.quality = i853[10]
  i852.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[11], i852.scrollSpeed)
  i852.scrollSpeedMultiplier = i853[12]
  i852.remapEnabled = !!i853[13]
  i852.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[14], i852.remapX)
  i852.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[15], i852.remapY)
  i852.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[16], i852.remapZ)
  i852.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[17], i852.positionAmount)
  i852.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[18], i852.rotationAmount)
  i852.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[19], i852.sizeAmount)
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i854 = root || new pc.ParticleSystemInheritVelocity()
  var i855 = data
  i854.enabled = !!i855[0]
  i854.mode = i855[1]
  i854.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[2], i854.curve)
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i856 = root || new pc.ParticleSystemForceOverLifetime()
  var i857 = data
  i856.enabled = !!i857[0]
  i856.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[1], i856.x)
  i856.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[2], i856.y)
  i856.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[3], i856.z)
  i856.space = i857[4]
  i856.randomized = !!i857[5]
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i858 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i859 = data
  i858.enabled = !!i859[0]
  i858.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[1], i858.limit)
  i858.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[2], i858.limitX)
  i858.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[3], i858.limitY)
  i858.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[4], i858.limitZ)
  i858.dampen = i859[5]
  i858.separateAxes = !!i859[6]
  i858.space = i859[7]
  i858.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[8], i858.drag)
  i858.multiplyDragByParticleSize = !!i859[9]
  i858.multiplyDragByParticleVelocity = !!i859[10]
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i861 = data
  request.r(i861[0], i861[1], 0, i860, 'mesh')
  i860.meshCount = i861[2]
  i860.activeVertexStreamsCount = i861[3]
  i860.alignment = i861[4]
  i860.renderMode = i861[5]
  i860.sortMode = i861[6]
  i860.lengthScale = i861[7]
  i860.velocityScale = i861[8]
  i860.cameraVelocityScale = i861[9]
  i860.normalDirection = i861[10]
  i860.sortingFudge = i861[11]
  i860.minParticleSize = i861[12]
  i860.maxParticleSize = i861[13]
  i860.pivot = new pc.Vec3( i861[14], i861[15], i861[16] )
  request.r(i861[17], i861[18], 0, i860, 'trailMaterial')
  i860.applyActiveColorSpace = !!i861[19]
  i860.enabled = !!i861[20]
  request.r(i861[21], i861[22], 0, i860, 'sharedMaterial')
  var i863 = i861[23]
  var i862 = []
  for(var i = 0; i < i863.length; i += 2) {
  request.r(i863[i + 0], i863[i + 1], 2, i862, '')
  }
  i860.sharedMaterials = i862
  i860.receiveShadows = !!i861[24]
  i860.shadowCastingMode = i861[25]
  i860.sortingLayerID = i861[26]
  i860.sortingOrder = i861[27]
  i860.lightmapIndex = i861[28]
  i860.lightmapSceneIndex = i861[29]
  i860.lightmapScaleOffset = new pc.Vec4( i861[30], i861[31], i861[32], i861[33] )
  i860.lightProbeUsage = i861[34]
  i860.reflectionProbeUsage = i861[35]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i867 = data
  i866.name = i867[0]
  i866.tagId = i867[1]
  i866.enabled = !!i867[2]
  i866.isStatic = !!i867[3]
  i866.layer = i867[4]
  return i866
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i868 = root || request.c( 'FindMonsterManager' )
  var i869 = data
  request.r(i869[0], i869[1], 0, i868, 'database')
  var i871 = i869[2]
  var i870 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i871.length; i += 2) {
  request.r(i871[i + 0], i871[i + 1], 1, i870, '')
  }
  i868.listRespawn = i870
  request.r(i869[3], i869[4], 0, i868, 'playerTransform')
  request.r(i869[5], i869[6], 0, i868, 'targetTutorial')
  request.r(i869[7], i869[8], 0, i868, 'arrowTut')
  var i873 = i869[9]
  var i872 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i873.length; i += 2) {
  request.r(i873[i + 0], i873[i + 1], 1, i872, '')
  }
  i868.monsters = i872
  i868.playerTouchSize = new pc.Vec3( i869[10], i869[11], i869[12] )
  request.r(i869[13], i869[14], 0, i868, 'hiddenMonsterPanel')
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i879 = data
  i878.textureMode = i879[0]
  i878.alignment = i879[1]
  i878.widthCurve = new pc.AnimationCurve( { keys_flow: i879[2] } )
  i878.colorGradient = i879[3] ? new pc.ColorGradient(i879[3][0], i879[3][1], i879[3][2]) : null
  var i881 = i879[4]
  var i880 = []
  for(var i = 0; i < i881.length; i += 3) {
    i880.push( new pc.Vec3( i881[i + 0], i881[i + 1], i881[i + 2] ) );
  }
  i878.positions = i880
  i878.positionCount = i879[5]
  i878.widthMultiplier = i879[6]
  i878.startWidth = i879[7]
  i878.endWidth = i879[8]
  i878.numCornerVertices = i879[9]
  i878.numCapVertices = i879[10]
  i878.useWorldSpace = !!i879[11]
  i878.loop = !!i879[12]
  i878.startColor = new pc.Color(i879[13], i879[14], i879[15], i879[16])
  i878.endColor = new pc.Color(i879[17], i879[18], i879[19], i879[20])
  i878.generateLightingData = !!i879[21]
  i878.enabled = !!i879[22]
  request.r(i879[23], i879[24], 0, i878, 'sharedMaterial')
  var i883 = i879[25]
  var i882 = []
  for(var i = 0; i < i883.length; i += 2) {
  request.r(i883[i + 0], i883[i + 1], 2, i882, '')
  }
  i878.sharedMaterials = i882
  i878.receiveShadows = !!i879[26]
  i878.shadowCastingMode = i879[27]
  i878.sortingLayerID = i879[28]
  i878.sortingOrder = i879[29]
  i878.lightmapIndex = i879[30]
  i878.lightmapSceneIndex = i879[31]
  i878.lightmapScaleOffset = new pc.Vec4( i879[32], i879[33], i879[34], i879[35] )
  i878.lightProbeUsage = i879[36]
  i878.reflectionProbeUsage = i879[37]
  return i878
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i886 = root || request.c( 'TurtorialArrow' )
  var i887 = data
  request.r(i887[0], i887[1], 0, i886, 'lineRenderer')
  i886.offset = new pc.Vec3( i887[2], i887[3], i887[4] )
  i886.minimumGuideHeight = i887[5]
  request.r(i887[6], i887[7], 0, i886, 'guideTerrain')
  i886.planetSegments = i887[8]
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i889 = data
  i888.center = new pc.Vec3( i889[0], i889[1], i889[2] )
  i888.size = new pc.Vec3( i889[3], i889[4], i889[5] )
  i888.enabled = !!i889[6]
  i888.isTrigger = !!i889[7]
  request.r(i889[8], i889[9], 0, i888, 'material')
  return i888
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i890 = root || request.c( 'HiddenMonster' )
  var i891 = data
  request.r(i891[0], i891[1], 0, i890, 'checkMark')
  request.r(i891[2], i891[3], 0, i890, 'claimFx')
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'sharedMesh')
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i895 = data
  request.r(i895[0], i895[1], 0, i894, 'additionalVertexStreams')
  i894.enabled = !!i895[2]
  request.r(i895[3], i895[4], 0, i894, 'sharedMaterial')
  var i897 = i895[5]
  var i896 = []
  for(var i = 0; i < i897.length; i += 2) {
  request.r(i897[i + 0], i897[i + 1], 2, i896, '')
  }
  i894.sharedMaterials = i896
  i894.receiveShadows = !!i895[6]
  i894.shadowCastingMode = i895[7]
  i894.sortingLayerID = i895[8]
  i894.sortingOrder = i895[9]
  i894.lightmapIndex = i895[10]
  i894.lightmapSceneIndex = i895[11]
  i894.lightmapScaleOffset = new pc.Vec4( i895[12], i895[13], i895[14], i895[15] )
  i894.lightProbeUsage = i895[16]
  i894.reflectionProbeUsage = i895[17]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i899 = data
  request.r(i899[0], i899[1], 0, i898, 'sharedMesh')
  i898.convex = !!i899[2]
  i898.enabled = !!i899[3]
  i898.isTrigger = !!i899[4]
  request.r(i899[5], i899[6], 0, i898, 'material')
  return i898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i901 = data
  i900.mass = i901[0]
  i900.drag = i901[1]
  i900.angularDrag = i901[2]
  i900.useGravity = !!i901[3]
  i900.isKinematic = !!i901[4]
  i900.constraints = i901[5]
  i900.maxAngularVelocity = i901[6]
  i900.collisionDetectionMode = i901[7]
  i900.interpolation = i901[8]
  return i900
}

Deserializers["MovingPlatform"] = function (request, data, root) {
  var i902 = root || request.c( 'MovingPlatform' )
  var i903 = data
  request.r(i903[0], i903[1], 0, i902, 'destination')
  i902.speed = i903[2]
  return i902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i905 = data
  i904.pivot = new pc.Vec2( i905[0], i905[1] )
  i904.anchorMin = new pc.Vec2( i905[2], i905[3] )
  i904.anchorMax = new pc.Vec2( i905[4], i905[5] )
  i904.sizeDelta = new pc.Vec2( i905[6], i905[7] )
  i904.anchoredPosition3D = new pc.Vec3( i905[8], i905[9], i905[10] )
  i904.rotation = new pc.Quat(i905[11], i905[12], i905[13], i905[14])
  i904.scale = new pc.Vec3( i905[15], i905[16], i905[17] )
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i907 = data
  i906.planeDistance = i907[0]
  i906.referencePixelsPerUnit = i907[1]
  i906.isFallbackOverlay = !!i907[2]
  i906.renderMode = i907[3]
  i906.renderOrder = i907[4]
  i906.sortingLayerName = i907[5]
  i906.sortingOrder = i907[6]
  i906.scaleFactor = i907[7]
  request.r(i907[8], i907[9], 0, i906, 'worldCamera')
  i906.overrideSorting = !!i907[10]
  i906.pixelPerfect = !!i907[11]
  i906.targetDisplay = i907[12]
  i906.overridePixelPerfect = !!i907[13]
  i906.enabled = !!i907[14]
  return i906
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i908 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i909 = data
  i908.m_UiScaleMode = i909[0]
  i908.m_ReferencePixelsPerUnit = i909[1]
  i908.m_ScaleFactor = i909[2]
  i908.m_ReferenceResolution = new pc.Vec2( i909[3], i909[4] )
  i908.m_ScreenMatchMode = i909[5]
  i908.m_MatchWidthOrHeight = i909[6]
  i908.m_PhysicalUnit = i909[7]
  i908.m_FallbackScreenDPI = i909[8]
  i908.m_DefaultSpriteDPI = i909[9]
  i908.m_DynamicPixelsPerUnit = i909[10]
  i908.m_PresetInfoIsWorld = !!i909[11]
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i911 = data
  i910.m_Alpha = i911[0]
  i910.m_Interactable = !!i911[1]
  i910.m_BlocksRaycasts = !!i911[2]
  i910.m_IgnoreParentGroups = !!i911[3]
  i910.enabled = !!i911[4]
  return i910
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i912 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i913 = data
  i912.m_IgnoreReversedGraphics = !!i913[0]
  i912.m_BlockingObjects = i913[1]
  i912.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i913[2] )
  return i912
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i914 = root || request.c( 'HiddenMonsterPanel' )
  var i915 = data
  request.r(i915[0], i915[1], 0, i914, 'icon')
  i914.openSound = request.d('FMAudio', i915[2], i914.openSound)
  request.r(i915[3], i915[4], 0, i914, 'popRoot')
  i914.popDuration = i915[5]
  return i914
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i916 = root || request.c( 'FMAudio' )
  var i917 = data
  request.r(i917[0], i917[1], 0, i916, 'clip')
  i916.channel = i917[2]
  i916.volume = i917[3]
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i919 = data
  i918.cullTransparentMesh = !!i919[0]
  return i918
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i920 = root || request.c( 'UnityEngine.UI.Image' )
  var i921 = data
  request.r(i921[0], i921[1], 0, i920, 'm_Sprite')
  i920.m_Type = i921[2]
  i920.m_PreserveAspect = !!i921[3]
  i920.m_FillCenter = !!i921[4]
  i920.m_FillMethod = i921[5]
  i920.m_FillAmount = i921[6]
  i920.m_FillClockwise = !!i921[7]
  i920.m_FillOrigin = i921[8]
  i920.m_UseSpriteMesh = !!i921[9]
  i920.m_PixelsPerUnitMultiplier = i921[10]
  request.r(i921[11], i921[12], 0, i920, 'm_Material')
  i920.m_Maskable = !!i921[13]
  i920.m_Color = new pc.Color(i921[14], i921[15], i921[16], i921[17])
  i920.m_RaycastTarget = !!i921[18]
  i920.m_RaycastPadding = new pc.Vec4( i921[19], i921[20], i921[21], i921[22] )
  return i920
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i922 = root || request.c( 'ScaleYoyo' )
  var i923 = data
  i922.delay = i923[0]
  i922.duration = i923[1]
  i922.easeType = i923[2]
  i922.loops = i923[3]
  i922.loopType = i923[4]
  i922.animationType = i923[5]
  i922.endValueV3 = new pc.Vec3( i923[6], i923[7], i923[8] )
  i922.isRelative = !!i923[9]
  i922.autoPlay = !!i923[10]
  return i922
}

Deserializers["GameButton"] = function (request, data, root) {
  var i924 = root || request.c( 'GameButton' )
  var i925 = data
  request.r(i925[0], i925[1], 0, i924, 'background')
  request.r(i925[2], i925[3], 0, i924, 'icon')
  request.r(i925[4], i925[5], 0, i924, 'title')
  i924.scale = new pc.Vec3( i925[6], i925[7], i925[8] )
  i924.pressAudio = request.d('FMAudio', i925[9], i924.pressAudio)
  i924.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i925[10], i924.m_OnClick)
  i924.m_Navigation = request.d('UnityEngine.UI.Navigation', i925[11], i924.m_Navigation)
  i924.m_Transition = i925[12]
  i924.m_Colors = request.d('UnityEngine.UI.ColorBlock', i925[13], i924.m_Colors)
  i924.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i925[14], i924.m_SpriteState)
  i924.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i925[15], i924.m_AnimationTriggers)
  i924.m_Interactable = !!i925[16]
  request.r(i925[17], i925[18], 0, i924, 'm_TargetGraphic')
  return i924
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i926 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i927 = data
  i926.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i927[0], i926.m_PersistentCalls)
  return i926
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i928 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i929 = data
  var i931 = i929[0]
  var i930 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i931.length; i += 1) {
    i930.add(request.d('UnityEngine.Events.PersistentCall', i931[i + 0]));
  }
  i928.m_Calls = i930
  return i928
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i934 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i935 = data
  request.r(i935[0], i935[1], 0, i934, 'm_Target')
  i934.m_TargetAssemblyTypeName = i935[2]
  i934.m_MethodName = i935[3]
  i934.m_Mode = i935[4]
  i934.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i935[5], i934.m_Arguments)
  i934.m_CallState = i935[6]
  return i934
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i936 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i937 = data
  i936.m_Mode = i937[0]
  i936.m_WrapAround = !!i937[1]
  request.r(i937[2], i937[3], 0, i936, 'm_SelectOnUp')
  request.r(i937[4], i937[5], 0, i936, 'm_SelectOnDown')
  request.r(i937[6], i937[7], 0, i936, 'm_SelectOnLeft')
  request.r(i937[8], i937[9], 0, i936, 'm_SelectOnRight')
  return i936
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i938 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i939 = data
  i938.m_NormalColor = new pc.Color(i939[0], i939[1], i939[2], i939[3])
  i938.m_HighlightedColor = new pc.Color(i939[4], i939[5], i939[6], i939[7])
  i938.m_PressedColor = new pc.Color(i939[8], i939[9], i939[10], i939[11])
  i938.m_SelectedColor = new pc.Color(i939[12], i939[13], i939[14], i939[15])
  i938.m_DisabledColor = new pc.Color(i939[16], i939[17], i939[18], i939[19])
  i938.m_ColorMultiplier = i939[20]
  i938.m_FadeDuration = i939[21]
  return i938
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i941 = data
  request.r(i941[0], i941[1], 0, i940, 'm_HighlightedSprite')
  request.r(i941[2], i941[3], 0, i940, 'm_PressedSprite')
  request.r(i941[4], i941[5], 0, i940, 'm_SelectedSprite')
  request.r(i941[6], i941[7], 0, i940, 'm_DisabledSprite')
  return i940
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i942 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i943 = data
  i942.m_NormalTrigger = i943[0]
  i942.m_HighlightedTrigger = i943[1]
  i942.m_PressedTrigger = i943[2]
  i942.m_SelectedTrigger = i943[3]
  i942.m_DisabledTrigger = i943[4]
  return i942
}

Deserializers["HideButton"] = function (request, data, root) {
  var i944 = root || request.c( 'HideButton' )
  var i945 = data
  return i944
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'm_ObjectArgument')
  i946.m_ObjectArgumentAssemblyTypeName = i947[2]
  i946.m_IntArgument = i947[3]
  i946.m_FloatArgument = i947[4]
  i946.m_StringArgument = i947[5]
  i946.m_BoolArgument = !!i947[6]
  return i946
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i948 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i949 = data
  i948.m_hasFontAssetChanged = !!i949[0]
  request.r(i949[1], i949[2], 0, i948, 'm_baseMaterial')
  i948.m_maskOffset = new pc.Vec4( i949[3], i949[4], i949[5], i949[6] )
  i948.m_text = i949[7]
  i948.m_isRightToLeft = !!i949[8]
  request.r(i949[9], i949[10], 0, i948, 'm_fontAsset')
  request.r(i949[11], i949[12], 0, i948, 'm_sharedMaterial')
  var i951 = i949[13]
  var i950 = []
  for(var i = 0; i < i951.length; i += 2) {
  request.r(i951[i + 0], i951[i + 1], 2, i950, '')
  }
  i948.m_fontSharedMaterials = i950
  request.r(i949[14], i949[15], 0, i948, 'm_fontMaterial')
  var i953 = i949[16]
  var i952 = []
  for(var i = 0; i < i953.length; i += 2) {
  request.r(i953[i + 0], i953[i + 1], 2, i952, '')
  }
  i948.m_fontMaterials = i952
  i948.m_fontColor32 = UnityEngine.Color32.ConstructColor(i949[17], i949[18], i949[19], i949[20])
  i948.m_fontColor = new pc.Color(i949[21], i949[22], i949[23], i949[24])
  i948.m_enableVertexGradient = !!i949[25]
  i948.m_colorMode = i949[26]
  i948.m_fontColorGradient = request.d('TMPro.VertexGradient', i949[27], i948.m_fontColorGradient)
  request.r(i949[28], i949[29], 0, i948, 'm_fontColorGradientPreset')
  request.r(i949[30], i949[31], 0, i948, 'm_spriteAsset')
  i948.m_tintAllSprites = !!i949[32]
  request.r(i949[33], i949[34], 0, i948, 'm_StyleSheet')
  i948.m_TextStyleHashCode = i949[35]
  i948.m_overrideHtmlColors = !!i949[36]
  i948.m_faceColor = UnityEngine.Color32.ConstructColor(i949[37], i949[38], i949[39], i949[40])
  i948.m_fontSize = i949[41]
  i948.m_fontSizeBase = i949[42]
  i948.m_fontWeight = i949[43]
  i948.m_enableAutoSizing = !!i949[44]
  i948.m_fontSizeMin = i949[45]
  i948.m_fontSizeMax = i949[46]
  i948.m_fontStyle = i949[47]
  i948.m_HorizontalAlignment = i949[48]
  i948.m_VerticalAlignment = i949[49]
  i948.m_textAlignment = i949[50]
  i948.m_characterSpacing = i949[51]
  i948.m_characterHorizontalScale = i949[52]
  i948.m_wordSpacing = i949[53]
  i948.m_lineSpacing = i949[54]
  i948.m_lineSpacingMax = i949[55]
  i948.m_paragraphSpacing = i949[56]
  i948.m_charWidthMaxAdj = i949[57]
  i948.m_TextWrappingMode = i949[58]
  i948.m_wordWrappingRatios = i949[59]
  i948.m_overflowMode = i949[60]
  request.r(i949[61], i949[62], 0, i948, 'm_linkedTextComponent')
  request.r(i949[63], i949[64], 0, i948, 'parentLinkedComponent')
  i948.m_enableKerning = !!i949[65]
  var i955 = i949[66]
  var i954 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i955.length; i += 1) {
    i954.add(i955[i + 0]);
  }
  i948.m_ActiveFontFeatures = i954
  i948.m_enableExtraPadding = !!i949[67]
  i948.checkPaddingRequired = !!i949[68]
  i948.m_isRichText = !!i949[69]
  i948.m_parseCtrlCharacters = !!i949[70]
  i948.m_isOrthographic = !!i949[71]
  i948.m_isCullingEnabled = !!i949[72]
  i948.m_horizontalMapping = i949[73]
  i948.m_verticalMapping = i949[74]
  i948.m_uvLineOffset = i949[75]
  i948.m_geometrySortingOrder = i949[76]
  i948.m_IsTextObjectScaleStatic = !!i949[77]
  i948.m_VertexBufferAutoSizeReduction = !!i949[78]
  i948.m_useMaxVisibleDescender = !!i949[79]
  i948.m_pageToDisplay = i949[80]
  i948.m_margin = new pc.Vec4( i949[81], i949[82], i949[83], i949[84] )
  i948.m_isUsingLegacyAnimationComponent = !!i949[85]
  i948.m_isVolumetricText = !!i949[86]
  request.r(i949[87], i949[88], 0, i948, 'm_Material')
  i948.m_EmojiFallbackSupport = !!i949[89]
  i948.m_Maskable = !!i949[90]
  i948.m_Color = new pc.Color(i949[91], i949[92], i949[93], i949[94])
  i948.m_RaycastTarget = !!i949[95]
  i948.m_RaycastPadding = new pc.Vec4( i949[96], i949[97], i949[98], i949[99] )
  return i948
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i956 = root || request.c( 'TMPro.VertexGradient' )
  var i957 = data
  i956.topLeft = new pc.Color(i957[0], i957[1], i957[2], i957[3])
  i956.topRight = new pc.Color(i957[4], i957[5], i957[6], i957[7])
  i956.bottomLeft = new pc.Color(i957[8], i957[9], i957[10], i957[11])
  i956.bottomRight = new pc.Color(i957[12], i957[13], i957[14], i957[15])
  return i956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i961 = data
  i960.name = i961[0]
  i960.atlasId = i961[1]
  i960.mipmapCount = i961[2]
  i960.hdr = !!i961[3]
  i960.size = i961[4]
  i960.anisoLevel = i961[5]
  i960.filterMode = i961[6]
  var i963 = i961[7]
  var i962 = []
  for(var i = 0; i < i963.length; i += 4) {
    i962.push( UnityEngine.Rect.MinMaxRect(i963[i + 0], i963[i + 1], i963[i + 2], i963[i + 3]) );
  }
  i960.rects = i962
  i960.wrapU = i961[8]
  i960.wrapV = i961[9]
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i967 = data
  i966.name = i967[0]
  i966.index = i967[1]
  i966.startup = !!i967[2]
  return i966
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i969 = data
  i968.aspect = i969[0]
  i968.orthographic = !!i969[1]
  i968.orthographicSize = i969[2]
  i968.backgroundColor = new pc.Color(i969[3], i969[4], i969[5], i969[6])
  i968.nearClipPlane = i969[7]
  i968.farClipPlane = i969[8]
  i968.fieldOfView = i969[9]
  i968.depth = i969[10]
  i968.clearFlags = i969[11]
  i968.cullingMask = i969[12]
  i968.rect = i969[13]
  request.r(i969[14], i969[15], 0, i968, 'targetTexture')
  i968.usePhysicalProperties = !!i969[16]
  i968.focalLength = i969[17]
  i968.sensorSize = new pc.Vec2( i969[18], i969[19] )
  i968.lensShift = new pc.Vec2( i969[20], i969[21] )
  i968.gateFit = i969[22]
  i968.commandBufferCount = i969[23]
  i968.cameraType = i969[24]
  i968.enabled = !!i969[25]
  return i968
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i970 = root || request.c( 'ScreenDeltaInputSystem' )
  var i971 = data
  return i970
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i972 = root || request.c( 'MonsterProgressBar' )
  var i973 = data
  i972.countSceneMonsters = !!i973[0]
  i972.startFound = i973[1]
  i972.total = i973[2]
  request.r(i973[3], i973[4], 0, i972, 'fill')
  request.r(i973[5], i973[6], 0, i972, 'countText')
  request.r(i973[7], i973[8], 0, i972, 'icon')
  i972.fillSpeed = i973[9]
  return i972
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.UI.Mask' )
  var i975 = data
  i974.m_ShowMaskGraphic = !!i975[0]
  return i974
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i976 = root || request.c( 'StoryTextView' )
  var i977 = data
  request.r(i977[0], i977[1], 0, i976, 'label')
  i976.popDuration = i977[2]
  i976.pulseAmount = i977[3]
  i976.pulseSpeed = i977[4]
  i976.fadeDuration = i977[5]
  return i976
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i978 = root || request.c( 'UnityEngine.UI.Button' )
  var i979 = data
  i978.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i979[0], i978.m_OnClick)
  i978.m_Navigation = request.d('UnityEngine.UI.Navigation', i979[1], i978.m_Navigation)
  i978.m_Transition = i979[2]
  i978.m_Colors = request.d('UnityEngine.UI.ColorBlock', i979[3], i978.m_Colors)
  i978.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i979[4], i978.m_SpriteState)
  i978.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i979[5], i978.m_AnimationTriggers)
  i978.m_Interactable = !!i979[6]
  request.r(i979[7], i979[8], 0, i978, 'm_TargetGraphic')
  return i978
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i980 = root || request.c( 'JumpButton' )
  var i981 = data
  request.r(i981[0], i981[1], 0, i980, 'character')
  return i980
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i982 = root || request.c( 'PlayableJoystick' )
  var i983 = data
  i982.handleRange = i983[0]
  i982.deadZone = i983[1]
  i982.floating = !!i983[2]
  request.r(i983[3], i983[4], 0, i982, 'background')
  request.r(i983[5], i983[6], 0, i982, 'knob')
  return i982
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i984 = root || request.c( 'FMCharacter' )
  var i985 = data
  request.r(i985[0], i985[1], 0, i984, 'planetTransform')
  request.r(i985[2], i985[3], 0, i984, 'animator')
  request.r(i985[4], i985[5], 0, i984, 'joystick')
  i984._rotationRate = i985[6]
  i984._maxWalkSpeed = i985[7]
  i984._maxAcceleration = i985[8]
  i984._brakingDecelerationWalking = i985[9]
  i984._airControl = i985[10]
  i984._jumpImpulse = i985[11]
  i984._gravity = new pc.Vec3( i985[12], i985[13], i985[14] )
  i984._gravityScale = i985[15]
  request.r(i985[16], i985[17], 0, i984, '_camera')
  i984.jumpSound = request.d('FMAudio', i985[18], i984.jumpSound)
  i984.stepHeight = i985[19]
  return i984
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i986 = root || request.c( 'FM3rdInput' )
  var i987 = data
  request.r(i987[0], i987[1], 0, i986, 'followTarget')
  i986.followDistance = i987[2]
  i986.followMinDistance = i987[3]
  i986.followMaxDistance = i987[4]
  i986.maxPitch = i987[5]
  i986.minPitch = i987[6]
  i986.invertLook = !!i987[7]
  i986.lookSensitivity = new pc.Vec2( i987[8], i987[9] )
  request.r(i987[10], i987[11], 0, i986, 'planetTransform')
  i986.cameraDistance = i987[12]
  i986.cameraRadius = i987[13]
  request.r(i987[14], i987[15], 0, i986, 'cam')
  request.r(i987[16], i987[17], 0, i986, 'lookArea')
  i986.extraRoll = i987[18]
  i986.autoReturnDelay = i987[19]
  i986.autoReturnSpeed = i987[20]
  i986.defaultPitch = i987[21]
  i986.enableAutoReturn = !!i987[22]
  i986.forwardSpeedMultiplier = i987[23]
  i986.backwardSpeedMultiplier = i987[24]
  return i986
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i988 = root || request.c( 'FindMonsterPlayerControl' )
  var i989 = data
  request.r(i989[0], i989[1], 0, i988, 'playerSO')
  request.r(i989[2], i989[3], 0, i988, 'playerBase')
  request.r(i989[4], i989[5], 0, i988, 'morphRoot')
  request.r(i989[6], i989[7], 0, i988, 'poopFx')
  request.r(i989[8], i989[9], 0, i988, 'poopRoot')
  request.r(i989[10], i989[11], 0, i988, 'trailSpeed')
  i988.popSound = request.d('FMAudio', i989[12], i988.popSound)
  return i988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i991 = data
  i990.enabled = !!i991[0]
  i990.center = new pc.Vec3( i991[1], i991[2], i991[3] )
  i990.radius = i991[4]
  i990.height = i991[5]
  i990.minMoveDistance = i991[6]
  i990.skinWidth = i991[7]
  i990.enableOverlapRecovery = !!i991[8]
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i992 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i993 = data
  request.r(i993[0], i993[1], 0, i992, 'animatorController')
  request.r(i993[2], i993[3], 0, i992, 'avatar')
  i992.updateMode = i993[4]
  i992.hasTransformHierarchy = !!i993[5]
  i992.applyRootMotion = !!i993[6]
  var i995 = i993[7]
  var i994 = []
  for(var i = 0; i < i995.length; i += 2) {
  request.r(i995[i + 0], i995[i + 1], 2, i994, '')
  }
  i992.humanBones = i994
  i992.enabled = !!i993[8]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i999 = data
  request.r(i999[0], i999[1], 0, i998, 'sharedMesh')
  var i1001 = i999[2]
  var i1000 = []
  for(var i = 0; i < i1001.length; i += 2) {
  request.r(i1001[i + 0], i1001[i + 1], 2, i1000, '')
  }
  i998.bones = i1000
  i998.updateWhenOffscreen = !!i999[3]
  i998.localBounds = i999[4]
  request.r(i999[5], i999[6], 0, i998, 'rootBone')
  var i1003 = i999[7]
  var i1002 = []
  for(var i = 0; i < i1003.length; i += 1) {
    i1002.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1003[i + 0]) );
  }
  i998.blendShapesWeights = i1002
  i998.enabled = !!i999[8]
  request.r(i999[9], i999[10], 0, i998, 'sharedMaterial')
  var i1005 = i999[11]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 2) {
  request.r(i1005[i + 0], i1005[i + 1], 2, i1004, '')
  }
  i998.sharedMaterials = i1004
  i998.receiveShadows = !!i999[12]
  i998.shadowCastingMode = i999[13]
  i998.sortingLayerID = i999[14]
  i998.sortingOrder = i999[15]
  i998.lightmapIndex = i999[16]
  i998.lightmapSceneIndex = i999[17]
  i998.lightmapScaleOffset = new pc.Vec4( i999[18], i999[19], i999[20], i999[21] )
  i998.lightProbeUsage = i999[22]
  i998.reflectionProbeUsage = i999[23]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1009 = data
  i1008.weight = i1009[0]
  return i1008
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i1010 = root || request.c( 'CharacterFootstep' )
  var i1011 = data
  request.r(i1011[0], i1011[1], 0, i1010, 'ecmCharacter')
  i1010.audioSource = request.d('FMAudio', i1011[2], i1010.audioSource)
  i1010.speed = i1011[3]
  return i1010
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1012 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1013 = data
  request.r(i1013[0], i1013[1], 0, i1012, 'm_FirstSelected')
  i1012.m_sendNavigationEvents = !!i1013[2]
  i1012.m_DragThreshold = i1013[3]
  return i1012
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1015 = data
  i1014.m_HorizontalAxis = i1015[0]
  i1014.m_VerticalAxis = i1015[1]
  i1014.m_SubmitButton = i1015[2]
  i1014.m_CancelButton = i1015[3]
  i1014.m_InputActionsPerSecond = i1015[4]
  i1014.m_RepeatDelay = i1015[5]
  i1014.m_ForceModuleActive = !!i1015[6]
  i1014.m_SendPointerHoverToParent = !!i1015[7]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1017 = data
  request.r(i1017[0], i1017[1], 0, i1016, 'clip')
  request.r(i1017[2], i1017[3], 0, i1016, 'outputAudioMixerGroup')
  i1016.playOnAwake = !!i1017[4]
  i1016.loop = !!i1017[5]
  i1016.time = i1017[6]
  i1016.volume = i1017[7]
  i1016.pitch = i1017[8]
  i1016.enabled = !!i1017[9]
  return i1016
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i1018 = root || request.c( 'PlayableAudio' )
  var i1019 = data
  request.r(i1019[0], i1019[1], 0, i1018, 'source')
  request.r(i1019[2], i1019[3], 0, i1018, 'buttonClick')
  return i1018
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1020 = root || request.c( 'LunaController' )
  var i1021 = data
  i1020.SecretMorph = i1021[0]
  i1020.LimitTimePlay = !!i1021[1]
  i1020.TimePlay = i1021[2]
  request.r(i1021[3], i1021[4], 0, i1020, 'BGM')
  request.r(i1021[5], i1021[6], 0, i1020, 'musicSource')
  i1020.musicVolume = i1021[7]
  var i1023 = i1021[8]
  var i1022 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1023.length; i += 2) {
  request.r(i1023[i + 0], i1023[i + 1], 1, i1022, '')
  }
  i1020.CTA = i1022
  request.r(i1021[9], i1021[10], 0, i1020, 'endCard')
  request.r(i1021[11], i1021[12], 0, i1020, 'endUI')
  return i1020
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i1026 = root || request.c( 'PointerHand' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'pivot')
  request.r(i1027[2], i1027[3], 0, i1026, 'visual')
  request.r(i1027[4], i1027[5], 0, i1026, 'ripple')
  i1026.height = i1027[6]
  i1026.fingerDirection = new pc.Vec2( i1027[7], i1027[8] )
  i1026.cycle = i1027[9]
  i1026.pause = i1027[10]
  i1026.liftDistance = i1027[11]
  i1026.rippleScale = i1027[12]
  i1026.appearDuration = i1027[13]
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1028 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1029 = data
  i1028.color = new pc.Color(i1029[0], i1029[1], i1029[2], i1029[3])
  request.r(i1029[4], i1029[5], 0, i1028, 'sprite')
  i1028.flipX = !!i1029[6]
  i1028.flipY = !!i1029[7]
  i1028.drawMode = i1029[8]
  i1028.size = new pc.Vec2( i1029[9], i1029[10] )
  i1028.tileMode = i1029[11]
  i1028.adaptiveModeThreshold = i1029[12]
  i1028.maskInteraction = i1029[13]
  i1028.spriteSortPoint = i1029[14]
  i1028.enabled = !!i1029[15]
  request.r(i1029[16], i1029[17], 0, i1028, 'sharedMaterial')
  var i1031 = i1029[18]
  var i1030 = []
  for(var i = 0; i < i1031.length; i += 2) {
  request.r(i1031[i + 0], i1031[i + 1], 2, i1030, '')
  }
  i1028.sharedMaterials = i1030
  i1028.receiveShadows = !!i1029[19]
  i1028.shadowCastingMode = i1029[20]
  i1028.sortingLayerID = i1029[21]
  i1028.sortingOrder = i1029[22]
  i1028.lightmapIndex = i1029[23]
  i1028.lightmapSceneIndex = i1029[24]
  i1028.lightmapScaleOffset = new pc.Vec4( i1029[25], i1029[26], i1029[27], i1029[28] )
  i1028.lightProbeUsage = i1029[29]
  i1028.reflectionProbeUsage = i1029[30]
  return i1028
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i1032 = root || request.c( 'ShineBurst' )
  var i1033 = data
  request.r(i1033[0], i1033[1], 0, i1032, 'sprite')
  i1032.duration = i1033[2]
  i1032.startScale = i1033[3]
  i1032.endScale = i1033[4]
  return i1032
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i1034 = root || request.c( 'ScreenTransition' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'overlay')
  request.r(i1035[2], i1035[3], 0, i1034, 'glow')
  request.r(i1035[4], i1035[5], 0, i1034, 'swirl')
  request.r(i1035[6], i1035[7], 0, i1034, 'swirlInner')
  request.r(i1035[8], i1035[9], 0, i1034, 'flash')
  var i1037 = i1035[10]
  var i1036 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1037.length; i += 2) {
  request.r(i1037[i + 0], i1037[i + 1], 1, i1036, '')
  }
  i1034.sparkles = i1036
  request.r(i1035[11], i1035[12], 0, i1034, 'vortex')
  var i1039 = i1035[13]
  var i1038 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1039.length; i += 2) {
  request.r(i1039[i + 0], i1039[i + 1], 1, i1038, '')
  }
  i1034.vortexArms = i1038
  i1034.coverDuration = i1035[14]
  i1034.holdDuration = i1035[15]
  i1034.revealDuration = i1035[16]
  i1034.swirlSpeed = i1035[17]
  i1034.swirlMaxScale = i1035[18]
  i1034.sparkleRadius = i1035[19]
  i1034.sparkleInnerRadius = i1035[20]
  i1034.overlayPulseColor = new pc.Color(i1035[21], i1035[22], i1035[23], i1035[24])
  i1034.vortexSpeed = i1035[25]
  i1034.sparkleSpin = i1035[26]
  request.r(i1035[27], i1035[28], 0, i1034, 'warpCamera')
  i1034.warpFov = i1035[29]
  request.r(i1035[30], i1035[31], 0, i1034, 'cameraRig')
  i1034.rollDegrees = i1035[32]
  return i1034
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i1042 = root || request.c( 'MorphHuntStory' )
  var i1043 = data
  request.r(i1043[0], i1043[1], 0, i1042, 'player')
  request.r(i1043[2], i1043[3], 0, i1042, 'look')
  request.r(i1043[4], i1043[5], 0, i1042, 'platform')
  request.r(i1043[6], i1043[7], 0, i1042, 'arrow')
  request.r(i1043[8], i1043[9], 0, i1042, 'roofLanding')
  request.r(i1043[10], i1043[11], 0, i1042, 'castleRoof')
  request.r(i1043[12], i1043[13], 0, i1042, 'pickup')
  var i1045 = i1043[14]
  var i1044 = []
  for(var i = 0; i < i1045.length; i += 2) {
  request.r(i1045[i + 0], i1045[i + 1], 2, i1044, '')
  }
  i1042.choices = i1044
  i1042.rideDuration = i1043[15]
  request.r(i1043[16], i1043[17], 0, i1042, 'storyText')
  request.r(i1043[18], i1043[19], 0, i1042, 'unlockText')
  request.r(i1043[20], i1043[21], 0, i1042, 'shine')
  request.r(i1043[22], i1043[23], 0, i1042, 'hand')
  i1042.introText = i1043[24]
  i1042.foundText = i1043[25]
  i1042.collectText = i1043[26]
  i1042.unlockedText = i1043[27]
  return i1042
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i1048 = root || request.c( 'ControlsTutorial' )
  var i1049 = data
  request.r(i1049[0], i1049[1], 0, i1048, 'player')
  request.r(i1049[2], i1049[3], 0, i1048, 'look')
  request.r(i1049[4], i1049[5], 0, i1048, 'hand')
  request.r(i1049[6], i1049[7], 0, i1048, 'text')
  request.r(i1049[8], i1049[9], 0, i1048, 'viewFrom')
  request.r(i1049[10], i1049[11], 0, i1048, 'viewTo')
  request.r(i1049[12], i1049[13], 0, i1048, 'joystickRing')
  request.r(i1049[14], i1049[15], 0, i1048, 'jumpButton')
  i1048.viewText = i1049[16]
  i1048.moveText = i1049[17]
  i1048.jumpText = i1049[18]
  i1048.lookDegrees = i1049[19]
  i1048.moveDistance = i1049[20]
  i1048.jumps = i1049[21]
  i1048.jumpStep = !!i1049[22]
  i1048.startDelay = i1049[23]
  i1048.stepGap = i1049[24]
  i1048.swipeDuration = i1049[25]
  i1048.joystickSwipe = i1049[26]
  return i1048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i1050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i1051 = data
  i1050.type = i1051[0]
  i1050.color = new pc.Color(i1051[1], i1051[2], i1051[3], i1051[4])
  i1050.cullingMask = i1051[5]
  i1050.intensity = i1051[6]
  i1050.range = i1051[7]
  i1050.spotAngle = i1051[8]
  i1050.shadows = i1051[9]
  i1050.shadowNormalBias = i1051[10]
  i1050.shadowBias = i1051[11]
  i1050.shadowStrength = i1051[12]
  i1050.shadowResolution = i1051[13]
  i1050.lightmapBakeType = i1051[14]
  i1050.renderMode = i1051[15]
  request.r(i1051[16], i1051[17], 0, i1050, 'cookie')
  i1050.cookieSize = i1051[18]
  i1050.shadowNearPlane = i1051[19]
  i1050.occlusionMaskChannel = i1051[20]
  i1050.isBaked = !!i1051[21]
  i1050.mixedLightingMode = i1051[22]
  i1050.enabled = !!i1051[23]
  return i1050
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1053 = data
  i1052.ambientIntensity = i1053[0]
  i1052.reflectionIntensity = i1053[1]
  i1052.ambientMode = i1053[2]
  i1052.ambientLight = new pc.Color(i1053[3], i1053[4], i1053[5], i1053[6])
  i1052.ambientSkyColor = new pc.Color(i1053[7], i1053[8], i1053[9], i1053[10])
  i1052.ambientGroundColor = new pc.Color(i1053[11], i1053[12], i1053[13], i1053[14])
  i1052.ambientEquatorColor = new pc.Color(i1053[15], i1053[16], i1053[17], i1053[18])
  i1052.fogColor = new pc.Color(i1053[19], i1053[20], i1053[21], i1053[22])
  i1052.fogEndDistance = i1053[23]
  i1052.fogStartDistance = i1053[24]
  i1052.fogDensity = i1053[25]
  i1052.fog = !!i1053[26]
  request.r(i1053[27], i1053[28], 0, i1052, 'skybox')
  i1052.fogMode = i1053[29]
  var i1055 = i1053[30]
  var i1054 = []
  for(var i = 0; i < i1055.length; i += 1) {
    i1054.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1055[i + 0]) );
  }
  i1052.lightmaps = i1054
  i1052.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1053[31], i1052.lightProbes)
  i1052.lightmapsMode = i1053[32]
  i1052.mixedBakeMode = i1053[33]
  i1052.environmentLightingMode = i1053[34]
  i1052.ambientProbe = new pc.SphericalHarmonicsL2(i1053[35])
  request.r(i1053[36], i1053[37], 0, i1052, 'customReflection')
  request.r(i1053[38], i1053[39], 0, i1052, 'defaultReflection')
  i1052.defaultReflectionMode = i1053[40]
  i1052.defaultReflectionResolution = i1053[41]
  i1052.sunLightObjectId = i1053[42]
  i1052.pixelLightCount = i1053[43]
  i1052.defaultReflectionHDR = !!i1053[44]
  i1052.hasLightDataAsset = !!i1053[45]
  i1052.hasManualGenerate = !!i1053[46]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'lightmapColor')
  request.r(i1059[2], i1059[3], 0, i1058, 'lightmapDirection')
  request.r(i1059[4], i1059[5], 0, i1058, 'shadowMask')
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1060 = root || new UnityEngine.LightProbes()
  var i1061 = data
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1067 = data
  var i1069 = i1067[0]
  var i1068 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1069.length; i += 1) {
    i1068.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1069[i + 0]));
  }
  i1066.ShaderCompilationErrors = i1068
  i1066.name = i1067[1]
  i1066.guid = i1067[2]
  var i1071 = i1067[3]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 1) {
    i1070.push( i1071[i + 0] );
  }
  i1066.shaderDefinedKeywords = i1070
  var i1073 = i1067[4]
  var i1072 = []
  for(var i = 0; i < i1073.length; i += 1) {
    i1072.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1073[i + 0]) );
  }
  i1066.passes = i1072
  var i1075 = i1067[5]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 1) {
    i1074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1075[i + 0]) );
  }
  i1066.usePasses = i1074
  var i1077 = i1067[6]
  var i1076 = []
  for(var i = 0; i < i1077.length; i += 1) {
    i1076.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1077[i + 0]) );
  }
  i1066.defaultParameterValues = i1076
  request.r(i1067[7], i1067[8], 0, i1066, 'unityFallbackShader')
  i1066.readDepth = !!i1067[9]
  i1066.hasDepthOnlyPass = !!i1067[10]
  i1066.isCreatedByShaderGraph = !!i1067[11]
  i1066.disableBatching = !!i1067[12]
  i1066.compiled = !!i1067[13]
  return i1066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1080 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1081 = data
  i1080.shaderName = i1081[0]
  i1080.errorMessage = i1081[1]
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1086 = root || new pc.UnityShaderPass()
  var i1087 = data
  i1086.id = i1087[0]
  i1086.subShaderIndex = i1087[1]
  i1086.name = i1087[2]
  i1086.passType = i1087[3]
  i1086.grabPassTextureName = i1087[4]
  i1086.usePass = !!i1087[5]
  i1086.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[6], i1086.zTest)
  i1086.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[7], i1086.zWrite)
  i1086.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[8], i1086.culling)
  i1086.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1087[9], i1086.blending)
  i1086.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1087[10], i1086.alphaBlending)
  i1086.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[11], i1086.colorWriteMask)
  i1086.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[12], i1086.offsetUnits)
  i1086.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[13], i1086.offsetFactor)
  i1086.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[14], i1086.stencilRef)
  i1086.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[15], i1086.stencilReadMask)
  i1086.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1087[16], i1086.stencilWriteMask)
  i1086.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1087[17], i1086.stencilOp)
  i1086.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1087[18], i1086.stencilOpFront)
  i1086.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1087[19], i1086.stencilOpBack)
  var i1089 = i1087[20]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1089[i + 0]) );
  }
  i1086.tags = i1088
  var i1091 = i1087[21]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( i1091[i + 0] );
  }
  i1086.passDefinedKeywords = i1090
  var i1093 = i1087[22]
  var i1092 = []
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1093[i + 0]) );
  }
  i1086.passDefinedKeywordGroups = i1092
  var i1095 = i1087[23]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1095[i + 0]) );
  }
  i1086.variants = i1094
  var i1097 = i1087[24]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1097[i + 0]) );
  }
  i1086.excludedVariants = i1096
  i1086.hasDepthReader = !!i1087[25]
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1099 = data
  i1098.val = i1099[0]
  i1098.name = i1099[1]
  return i1098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1101 = data
  i1100.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1101[0], i1100.src)
  i1100.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1101[1], i1100.dst)
  i1100.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1101[2], i1100.op)
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1103 = data
  i1102.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1103[0], i1102.pass)
  i1102.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1103[1], i1102.fail)
  i1102.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1103[2], i1102.zFail)
  i1102.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1103[3], i1102.comp)
  return i1102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1107 = data
  i1106.name = i1107[0]
  i1106.value = i1107[1]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1111 = data
  var i1113 = i1111[0]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( i1113[i + 0] );
  }
  i1110.keywords = i1112
  i1110.hasDiscard = !!i1111[1]
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1117 = data
  i1116.passId = i1117[0]
  i1116.subShaderIndex = i1117[1]
  var i1119 = i1117[2]
  var i1118 = []
  for(var i = 0; i < i1119.length; i += 1) {
    i1118.push( i1119[i + 0] );
  }
  i1116.keywords = i1118
  i1116.vertexProgram = i1117[3]
  i1116.fragmentProgram = i1117[4]
  i1116.exportedForWebGl2 = !!i1117[5]
  i1116.readDepth = !!i1117[6]
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1123 = data
  request.r(i1123[0], i1123[1], 0, i1122, 'shader')
  i1122.pass = i1123[2]
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1127 = data
  i1126.name = i1127[0]
  i1126.type = i1127[1]
  i1126.value = new pc.Vec4( i1127[2], i1127[3], i1127[4], i1127[5] )
  i1126.textureValue = i1127[6]
  i1126.shaderPropertyFlag = i1127[7]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1129 = data
  i1128.name = i1129[0]
  request.r(i1129[1], i1129[2], 0, i1128, 'texture')
  i1128.aabb = i1129[3]
  i1128.vertices = i1129[4]
  i1128.triangles = i1129[5]
  i1128.textureRect = UnityEngine.Rect.MinMaxRect(i1129[6], i1129[7], i1129[8], i1129[9])
  i1128.packedRect = UnityEngine.Rect.MinMaxRect(i1129[10], i1129[11], i1129[12], i1129[13])
  i1128.border = new pc.Vec4( i1129[14], i1129[15], i1129[16], i1129[17] )
  i1128.transparency = i1129[18]
  i1128.bounds = i1129[19]
  i1128.pixelsPerUnit = i1129[20]
  i1128.textureWidth = i1129[21]
  i1128.textureHeight = i1129[22]
  i1128.nativeSize = new pc.Vec2( i1129[23], i1129[24] )
  i1128.pivot = new pc.Vec2( i1129[25], i1129[26] )
  i1128.textureRectOffset = new pc.Vec2( i1129[27], i1129[28] )
  return i1128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1131 = data
  i1130.name = i1131[0]
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1132 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1133 = data
  i1132.name = i1133[0]
  i1132.wrapMode = i1133[1]
  i1132.isLooping = !!i1133[2]
  i1132.length = i1133[3]
  var i1135 = i1133[4]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 1) {
    i1134.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1135[i + 0]) );
  }
  i1132.curves = i1134
  var i1137 = i1133[5]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 1) {
    i1136.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1137[i + 0]) );
  }
  i1132.events = i1136
  i1132.halfPrecision = !!i1133[6]
  i1132._frameRate = i1133[7]
  i1132.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1133[8], i1132.localBounds)
  i1132.hasMuscleCurves = !!i1133[9]
  var i1139 = i1133[10]
  var i1138 = []
  for(var i = 0; i < i1139.length; i += 1) {
    i1138.push( i1139[i + 0] );
  }
  i1132.clipMuscleConstant = i1138
  i1132.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1133[11], i1132.clipBindingConstant)
  return i1132
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1143 = data
  i1142.path = i1143[0]
  i1142.hash = i1143[1]
  i1142.componentType = i1143[2]
  i1142.property = i1143[3]
  i1142.keys = i1143[4]
  var i1145 = i1143[5]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 1) {
    i1144.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1145[i + 0]) );
  }
  i1142.objectReferenceKeys = i1144
  return i1142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1149 = data
  i1148.time = i1149[0]
  request.r(i1149[1], i1149[2], 0, i1148, 'value')
  return i1148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1153 = data
  i1152.functionName = i1153[0]
  i1152.floatParameter = i1153[1]
  i1152.intParameter = i1153[2]
  i1152.stringParameter = i1153[3]
  request.r(i1153[4], i1153[5], 0, i1152, 'objectReferenceParameter')
  i1152.time = i1153[6]
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1155 = data
  i1154.center = new pc.Vec3( i1155[0], i1155[1], i1155[2] )
  i1154.extends = new pc.Vec3( i1155[3], i1155[4], i1155[5] )
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1159 = data
  var i1161 = i1159[0]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( i1161[i + 0] );
  }
  i1158.genericBindings = i1160
  var i1163 = i1159[1]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( i1163[i + 0] );
  }
  i1158.pptrCurveMapping = i1162
  return i1158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1165 = data
  i1164.name = i1165[0]
  var i1167 = i1165[1]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1167[i + 0]) );
  }
  i1164.layers = i1166
  var i1169 = i1165[2]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1169[i + 0]) );
  }
  i1164.parameters = i1168
  i1164.animationClips = i1165[3]
  i1164.avatarUnsupported = i1165[4]
  return i1164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1173 = data
  i1172.name = i1173[0]
  i1172.defaultWeight = i1173[1]
  i1172.blendingMode = i1173[2]
  i1172.avatarMask = i1173[3]
  i1172.syncedLayerIndex = i1173[4]
  i1172.syncedLayerAffectsTiming = !!i1173[5]
  i1172.syncedLayers = i1173[6]
  i1172.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1173[7], i1172.stateMachine)
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1175 = data
  i1174.id = i1175[0]
  i1174.name = i1175[1]
  i1174.path = i1175[2]
  var i1177 = i1175[3]
  var i1176 = []
  for(var i = 0; i < i1177.length; i += 1) {
    i1176.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1177[i + 0]) );
  }
  i1174.states = i1176
  var i1179 = i1175[4]
  var i1178 = []
  for(var i = 0; i < i1179.length; i += 1) {
    i1178.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1179[i + 0]) );
  }
  i1174.machines = i1178
  var i1181 = i1175[5]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1181[i + 0]) );
  }
  i1174.entryStateTransitions = i1180
  var i1183 = i1175[6]
  var i1182 = []
  for(var i = 0; i < i1183.length; i += 1) {
    i1182.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1183[i + 0]) );
  }
  i1174.exitStateTransitions = i1182
  var i1185 = i1175[7]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1185[i + 0]) );
  }
  i1174.anyStateTransitions = i1184
  i1174.defaultStateId = i1175[8]
  return i1174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1189 = data
  i1188.id = i1189[0]
  i1188.name = i1189[1]
  i1188.cycleOffset = i1189[2]
  i1188.cycleOffsetParameter = i1189[3]
  i1188.cycleOffsetParameterActive = !!i1189[4]
  i1188.mirror = !!i1189[5]
  i1188.mirrorParameter = i1189[6]
  i1188.mirrorParameterActive = !!i1189[7]
  i1188.motionId = i1189[8]
  i1188.nameHash = i1189[9]
  i1188.fullPathHash = i1189[10]
  i1188.speed = i1189[11]
  i1188.speedParameter = i1189[12]
  i1188.speedParameterActive = !!i1189[13]
  i1188.tag = i1189[14]
  i1188.tagHash = i1189[15]
  i1188.writeDefaultValues = !!i1189[16]
  var i1191 = i1189[17]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 2) {
  request.r(i1191[i + 0], i1191[i + 1], 2, i1190, '')
  }
  i1188.behaviours = i1190
  var i1193 = i1189[18]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 1) {
    i1192.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1193[i + 0]) );
  }
  i1188.transitions = i1192
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1199 = data
  i1198.fullPath = i1199[0]
  i1198.canTransitionToSelf = !!i1199[1]
  i1198.duration = i1199[2]
  i1198.exitTime = i1199[3]
  i1198.hasExitTime = !!i1199[4]
  i1198.hasFixedDuration = !!i1199[5]
  i1198.interruptionSource = i1199[6]
  i1198.offset = i1199[7]
  i1198.orderedInterruption = !!i1199[8]
  i1198.destinationStateId = i1199[9]
  i1198.isExit = !!i1199[10]
  i1198.mute = !!i1199[11]
  i1198.solo = !!i1199[12]
  var i1201 = i1199[13]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1201[i + 0]) );
  }
  i1198.conditions = i1200
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1204 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1205 = data
  i1204.mode = i1205[0]
  i1204.parameter = i1205[1]
  i1204.threshold = i1205[2]
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1211 = data
  i1210.destinationStateId = i1211[0]
  i1210.isExit = !!i1211[1]
  i1210.mute = !!i1211[2]
  i1210.solo = !!i1211[3]
  var i1213 = i1211[4]
  var i1212 = []
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1213[i + 0]) );
  }
  i1210.conditions = i1212
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1217 = data
  i1216.defaultBool = !!i1217[0]
  i1216.defaultFloat = i1217[1]
  i1216.defaultInt = i1217[2]
  i1216.name = i1217[3]
  i1216.nameHash = i1217[4]
  i1216.type = i1217[5]
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1219 = data
  i1218.name = i1219[0]
  i1218.bytes64 = i1219[1]
  i1218.data = i1219[2]
  return i1218
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1220 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1221 = data
  i1220.normalStyle = i1221[0]
  i1220.normalSpacingOffset = i1221[1]
  i1220.boldStyle = i1221[2]
  i1220.boldSpacing = i1221[3]
  i1220.italicStyle = i1221[4]
  i1220.tabSize = i1221[5]
  request.r(i1221[6], i1221[7], 0, i1220, 'atlas')
  i1220.m_SourceFontFileGUID = i1221[8]
  i1220.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1221[9], i1220.m_CreationSettings)
  request.r(i1221[10], i1221[11], 0, i1220, 'm_SourceFontFile')
  i1220.m_SourceFontFilePath = i1221[12]
  i1220.m_AtlasPopulationMode = i1221[13]
  i1220.InternalDynamicOS = !!i1221[14]
  var i1223 = i1221[15]
  var i1222 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1223.length; i += 1) {
    i1222.add(request.d('UnityEngine.TextCore.Glyph', i1223[i + 0]));
  }
  i1220.m_GlyphTable = i1222
  var i1225 = i1221[16]
  var i1224 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1225.length; i += 1) {
    i1224.add(request.d('TMPro.TMP_Character', i1225[i + 0]));
  }
  i1220.m_CharacterTable = i1224
  var i1227 = i1221[17]
  var i1226 = []
  for(var i = 0; i < i1227.length; i += 2) {
  request.r(i1227[i + 0], i1227[i + 1], 2, i1226, '')
  }
  i1220.m_AtlasTextures = i1226
  i1220.m_AtlasTextureIndex = i1221[18]
  i1220.m_IsMultiAtlasTexturesEnabled = !!i1221[19]
  i1220.m_GetFontFeatures = !!i1221[20]
  i1220.m_ClearDynamicDataOnBuild = !!i1221[21]
  i1220.m_AtlasWidth = i1221[22]
  i1220.m_AtlasHeight = i1221[23]
  i1220.m_AtlasPadding = i1221[24]
  i1220.m_AtlasRenderMode = i1221[25]
  var i1229 = i1221[26]
  var i1228 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.add(request.d('UnityEngine.TextCore.GlyphRect', i1229[i + 0]));
  }
  i1220.m_UsedGlyphRects = i1228
  var i1231 = i1221[27]
  var i1230 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.add(request.d('UnityEngine.TextCore.GlyphRect', i1231[i + 0]));
  }
  i1220.m_FreeGlyphRects = i1230
  i1220.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1221[28], i1220.m_FontFeatureTable)
  i1220.m_ShouldReimportFontFeatures = !!i1221[29]
  var i1233 = i1221[30]
  var i1232 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1233.length; i += 2) {
  request.r(i1233[i + 0], i1233[i + 1], 1, i1232, '')
  }
  i1220.m_FallbackFontAssetTable = i1232
  var i1235 = i1221[31]
  var i1234 = []
  for(var i = 0; i < i1235.length; i += 1) {
    i1234.push( request.d('TMPro.TMP_FontWeightPair', i1235[i + 0]) );
  }
  i1220.m_FontWeightTable = i1234
  var i1237 = i1221[32]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( request.d('TMPro.TMP_FontWeightPair', i1237[i + 0]) );
  }
  i1220.fontWeights = i1236
  i1220.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1221[33], i1220.m_fontInfo)
  var i1239 = i1221[34]
  var i1238 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1239.length; i += 1) {
    i1238.add(request.d('TMPro.TMP_Glyph', i1239[i + 0]));
  }
  i1220.m_glyphInfoList = i1238
  i1220.m_KerningTable = request.d('TMPro.KerningTable', i1221[35], i1220.m_KerningTable)
  var i1241 = i1221[36]
  var i1240 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1241.length; i += 2) {
  request.r(i1241[i + 0], i1241[i + 1], 1, i1240, '')
  }
  i1220.fallbackFontAssets = i1240
  i1220.m_Version = i1221[37]
  i1220.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1221[38], i1220.m_FaceInfo)
  request.r(i1221[39], i1221[40], 0, i1220, 'm_Material')
  return i1220
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1242 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1243 = data
  i1242.sourceFontFileName = i1243[0]
  i1242.sourceFontFileGUID = i1243[1]
  i1242.faceIndex = i1243[2]
  i1242.pointSizeSamplingMode = i1243[3]
  i1242.pointSize = i1243[4]
  i1242.padding = i1243[5]
  i1242.paddingMode = i1243[6]
  i1242.packingMode = i1243[7]
  i1242.atlasWidth = i1243[8]
  i1242.atlasHeight = i1243[9]
  i1242.characterSetSelectionMode = i1243[10]
  i1242.characterSequence = i1243[11]
  i1242.referencedFontAssetGUID = i1243[12]
  i1242.referencedTextAssetGUID = i1243[13]
  i1242.fontStyle = i1243[14]
  i1242.fontStyleModifier = i1243[15]
  i1242.renderMode = i1243[16]
  i1242.includeFontFeatures = !!i1243[17]
  return i1242
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1247 = data
  i1246.m_Index = i1247[0]
  i1246.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1247[1], i1246.m_Metrics)
  i1246.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1247[2], i1246.m_GlyphRect)
  i1246.m_Scale = i1247[3]
  i1246.m_AtlasIndex = i1247[4]
  i1246.m_ClassDefinitionType = i1247[5]
  return i1246
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1248 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1249 = data
  i1248.m_Width = i1249[0]
  i1248.m_Height = i1249[1]
  i1248.m_HorizontalBearingX = i1249[2]
  i1248.m_HorizontalBearingY = i1249[3]
  i1248.m_HorizontalAdvance = i1249[4]
  return i1248
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1250 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1251 = data
  i1250.m_X = i1251[0]
  i1250.m_Y = i1251[1]
  i1250.m_Width = i1251[2]
  i1250.m_Height = i1251[3]
  return i1250
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1254 = root || request.c( 'TMPro.TMP_Character' )
  var i1255 = data
  i1254.m_ElementType = i1255[0]
  i1254.m_Unicode = i1255[1]
  i1254.m_GlyphIndex = i1255[2]
  i1254.m_Scale = i1255[3]
  return i1254
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1260 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1261 = data
  var i1263 = i1261[0]
  var i1262 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.add(request.d('TMPro.MultipleSubstitutionRecord', i1263[i + 0]));
  }
  i1260.m_MultipleSubstitutionRecords = i1262
  var i1265 = i1261[1]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.add(request.d('TMPro.LigatureSubstitutionRecord', i1265[i + 0]));
  }
  i1260.m_LigatureSubstitutionRecords = i1264
  var i1267 = i1261[2]
  var i1266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1267[i + 0]));
  }
  i1260.m_GlyphPairAdjustmentRecords = i1266
  var i1269 = i1261[3]
  var i1268 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1269.length; i += 1) {
    i1268.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1269[i + 0]));
  }
  i1260.m_MarkToBaseAdjustmentRecords = i1268
  var i1271 = i1261[4]
  var i1270 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1271.length; i += 1) {
    i1270.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1271[i + 0]));
  }
  i1260.m_MarkToMarkAdjustmentRecords = i1270
  return i1260
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1274 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1275 = data
  i1274.m_TargetGlyphID = i1275[0]
  i1274.m_SubstituteGlyphIDs = i1275[1]
  return i1274
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1278 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1279 = data
  i1278.m_ComponentGlyphIDs = i1279[0]
  i1278.m_LigatureGlyphID = i1279[1]
  return i1278
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1282 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1283 = data
  i1282.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1283[0], i1282.m_FirstAdjustmentRecord)
  i1282.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1283[1], i1282.m_SecondAdjustmentRecord)
  i1282.m_FeatureLookupFlags = i1283[2]
  return i1282
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1284 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1285 = data
  i1284.m_GlyphIndex = i1285[0]
  i1284.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1285[1], i1284.m_GlyphValueRecord)
  return i1284
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1286 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1287 = data
  i1286.m_XPlacement = i1287[0]
  i1286.m_YPlacement = i1287[1]
  i1286.m_XAdvance = i1287[2]
  i1286.m_YAdvance = i1287[3]
  return i1286
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1290 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1291 = data
  i1290.m_BaseGlyphID = i1291[0]
  i1290.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1291[1], i1290.m_BaseGlyphAnchorPoint)
  i1290.m_MarkGlyphID = i1291[2]
  i1290.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1291[3], i1290.m_MarkPositionAdjustment)
  return i1290
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1292 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1293 = data
  i1292.m_XCoordinate = i1293[0]
  i1292.m_YCoordinate = i1293[1]
  return i1292
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1294 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1295 = data
  i1294.m_XPositionAdjustment = i1295[0]
  i1294.m_YPositionAdjustment = i1295[1]
  return i1294
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1298 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1299 = data
  i1298.m_BaseMarkGlyphID = i1299[0]
  i1298.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1299[1], i1298.m_BaseMarkGlyphAnchorPoint)
  i1298.m_CombiningMarkGlyphID = i1299[2]
  i1298.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1299[3], i1298.m_CombiningMarkPositionAdjustment)
  return i1298
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1304 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1305 = data
  request.r(i1305[0], i1305[1], 0, i1304, 'regularTypeface')
  request.r(i1305[2], i1305[3], 0, i1304, 'italicTypeface')
  return i1304
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1306 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1307 = data
  i1306.Name = i1307[0]
  i1306.PointSize = i1307[1]
  i1306.Scale = i1307[2]
  i1306.CharacterCount = i1307[3]
  i1306.LineHeight = i1307[4]
  i1306.Baseline = i1307[5]
  i1306.Ascender = i1307[6]
  i1306.CapHeight = i1307[7]
  i1306.Descender = i1307[8]
  i1306.CenterLine = i1307[9]
  i1306.SuperscriptOffset = i1307[10]
  i1306.SubscriptOffset = i1307[11]
  i1306.SubSize = i1307[12]
  i1306.Underline = i1307[13]
  i1306.UnderlineThickness = i1307[14]
  i1306.strikethrough = i1307[15]
  i1306.strikethroughThickness = i1307[16]
  i1306.TabWidth = i1307[17]
  i1306.Padding = i1307[18]
  i1306.AtlasWidth = i1307[19]
  i1306.AtlasHeight = i1307[20]
  return i1306
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1310 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1311 = data
  i1310.id = i1311[0]
  i1310.x = i1311[1]
  i1310.y = i1311[2]
  i1310.width = i1311[3]
  i1310.height = i1311[4]
  i1310.xOffset = i1311[5]
  i1310.yOffset = i1311[6]
  i1310.xAdvance = i1311[7]
  i1310.scale = i1311[8]
  return i1310
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1312 = root || request.c( 'TMPro.KerningTable' )
  var i1313 = data
  var i1315 = i1313[0]
  var i1314 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1315.length; i += 1) {
    i1314.add(request.d('TMPro.KerningPair', i1315[i + 0]));
  }
  i1312.kerningPairs = i1314
  return i1312
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.KerningPair' )
  var i1319 = data
  i1318.xOffset = i1319[0]
  i1318.m_FirstGlyph = i1319[1]
  i1318.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1319[2], i1318.m_FirstGlyphAdjustments)
  i1318.m_SecondGlyph = i1319[3]
  i1318.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1319[4], i1318.m_SecondGlyphAdjustments)
  i1318.m_IgnoreSpacingAdjustments = !!i1319[5]
  return i1318
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1320 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1321 = data
  i1320.m_FaceIndex = i1321[0]
  i1320.m_FamilyName = i1321[1]
  i1320.m_StyleName = i1321[2]
  i1320.m_PointSize = i1321[3]
  i1320.m_Scale = i1321[4]
  i1320.m_UnitsPerEM = i1321[5]
  i1320.m_LineHeight = i1321[6]
  i1320.m_AscentLine = i1321[7]
  i1320.m_CapLine = i1321[8]
  i1320.m_MeanLine = i1321[9]
  i1320.m_Baseline = i1321[10]
  i1320.m_DescentLine = i1321[11]
  i1320.m_SuperscriptOffset = i1321[12]
  i1320.m_SuperscriptSize = i1321[13]
  i1320.m_SubscriptOffset = i1321[14]
  i1320.m_SubscriptSize = i1321[15]
  i1320.m_UnderlineOffset = i1321[16]
  i1320.m_UnderlineThickness = i1321[17]
  i1320.m_StrikethroughOffset = i1321[18]
  i1320.m_StrikethroughThickness = i1321[19]
  i1320.m_TabWidth = i1321[20]
  return i1320
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i1322 = root || request.c( 'PlayerSO' )
  var i1323 = data
  i1322.maxSpeed = i1323[0]
  i1322.jumpImpulse = i1323[1]
  return i1322
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i1324 = root || request.c( 'FindMonsterDatabase' )
  var i1325 = data
  var i1327 = i1325[0]
  var i1326 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i1327.length; i += 2) {
  request.r(i1327[i + 0], i1327[i + 1], 1, i1326, '')
  }
  i1324.database = i1326
  return i1324
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i1330 = root || request.c( 'MonsterSO' )
  var i1331 = data
  i1330.id = i1331[0]
  i1330.displayName = i1331[1]
  request.r(i1331[2], i1331[3], 0, i1330, 'icon')
  request.r(i1331[4], i1331[5], 0, i1330, 'prefab')
  return i1330
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1332 = root || request.c( 'TMPro.TMP_Settings' )
  var i1333 = data
  i1332.assetVersion = i1333[0]
  i1332.m_TextWrappingMode = i1333[1]
  i1332.m_enableKerning = !!i1333[2]
  var i1335 = i1333[3]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(i1335[i + 0]);
  }
  i1332.m_ActiveFontFeatures = i1334
  i1332.m_enableExtraPadding = !!i1333[4]
  i1332.m_enableTintAllSprites = !!i1333[5]
  i1332.m_enableParseEscapeCharacters = !!i1333[6]
  i1332.m_EnableRaycastTarget = !!i1333[7]
  i1332.m_GetFontFeaturesAtRuntime = !!i1333[8]
  i1332.m_missingGlyphCharacter = i1333[9]
  i1332.m_ClearDynamicDataOnBuild = !!i1333[10]
  i1332.m_warningsDisabled = !!i1333[11]
  request.r(i1333[12], i1333[13], 0, i1332, 'm_defaultFontAsset')
  i1332.m_defaultFontAssetPath = i1333[14]
  i1332.m_defaultFontSize = i1333[15]
  i1332.m_defaultAutoSizeMinRatio = i1333[16]
  i1332.m_defaultAutoSizeMaxRatio = i1333[17]
  i1332.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1333[18], i1333[19] )
  i1332.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1333[20], i1333[21] )
  i1332.m_autoSizeTextContainer = !!i1333[22]
  i1332.m_IsTextObjectScaleStatic = !!i1333[23]
  var i1337 = i1333[24]
  var i1336 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1337.length; i += 2) {
  request.r(i1337[i + 0], i1337[i + 1], 1, i1336, '')
  }
  i1332.m_fallbackFontAssets = i1336
  i1332.m_matchMaterialPreset = !!i1333[25]
  i1332.m_HideSubTextObjects = !!i1333[26]
  request.r(i1333[27], i1333[28], 0, i1332, 'm_defaultSpriteAsset')
  i1332.m_defaultSpriteAssetPath = i1333[29]
  i1332.m_enableEmojiSupport = !!i1333[30]
  i1332.m_MissingCharacterSpriteUnicode = i1333[31]
  var i1339 = i1333[32]
  var i1338 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1339.length; i += 2) {
  request.r(i1339[i + 0], i1339[i + 1], 1, i1338, '')
  }
  i1332.m_EmojiFallbackTextAssets = i1338
  i1332.m_defaultColorGradientPresetsPath = i1333[33]
  request.r(i1333[34], i1333[35], 0, i1332, 'm_defaultStyleSheet')
  i1332.m_StyleSheetsResourcePath = i1333[36]
  request.r(i1333[37], i1333[38], 0, i1332, 'm_leadingCharacters')
  request.r(i1333[39], i1333[40], 0, i1332, 'm_followingCharacters')
  i1332.m_UseModernHangulLineBreakingRules = !!i1333[41]
  return i1332
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1342 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1343 = data
  request.r(i1343[0], i1343[1], 0, i1342, 'spriteSheet')
  var i1345 = i1343[2]
  var i1344 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.add(request.d('TMPro.TMP_Sprite', i1345[i + 0]));
  }
  i1342.spriteInfoList = i1344
  var i1347 = i1343[3]
  var i1346 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1347.length; i += 2) {
  request.r(i1347[i + 0], i1347[i + 1], 1, i1346, '')
  }
  i1342.fallbackSpriteAssets = i1346
  var i1349 = i1343[4]
  var i1348 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1349.length; i += 1) {
    i1348.add(request.d('TMPro.TMP_SpriteCharacter', i1349[i + 0]));
  }
  i1342.m_SpriteCharacterTable = i1348
  var i1351 = i1343[5]
  var i1350 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1351.length; i += 1) {
    i1350.add(request.d('TMPro.TMP_SpriteGlyph', i1351[i + 0]));
  }
  i1342.m_GlyphTable = i1350
  i1342.m_Version = i1343[6]
  i1342.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1343[7], i1342.m_FaceInfo)
  request.r(i1343[8], i1343[9], 0, i1342, 'm_Material')
  return i1342
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1354 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1355 = data
  i1354.name = i1355[0]
  i1354.hashCode = i1355[1]
  i1354.unicode = i1355[2]
  i1354.pivot = new pc.Vec2( i1355[3], i1355[4] )
  request.r(i1355[5], i1355[6], 0, i1354, 'sprite')
  i1354.id = i1355[7]
  i1354.x = i1355[8]
  i1354.y = i1355[9]
  i1354.width = i1355[10]
  i1354.height = i1355[11]
  i1354.xOffset = i1355[12]
  i1354.yOffset = i1355[13]
  i1354.xAdvance = i1355[14]
  i1354.scale = i1355[15]
  return i1354
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1360 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1361 = data
  i1360.m_Name = i1361[0]
  i1360.m_ElementType = i1361[1]
  i1360.m_Unicode = i1361[2]
  i1360.m_GlyphIndex = i1361[3]
  i1360.m_Scale = i1361[4]
  return i1360
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1364 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1365 = data
  request.r(i1365[0], i1365[1], 0, i1364, 'sprite')
  i1364.m_Index = i1365[2]
  i1364.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1365[3], i1364.m_Metrics)
  i1364.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1365[4], i1364.m_GlyphRect)
  i1364.m_Scale = i1365[5]
  i1364.m_AtlasIndex = i1365[6]
  i1364.m_ClassDefinitionType = i1365[7]
  return i1364
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1366 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1367 = data
  var i1369 = i1367[0]
  var i1368 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1369.length; i += 1) {
    i1368.add(request.d('TMPro.TMP_Style', i1369[i + 0]));
  }
  i1366.m_StyleList = i1368
  return i1366
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1372 = root || request.c( 'TMPro.TMP_Style' )
  var i1373 = data
  i1372.m_Name = i1373[0]
  i1372.m_HashCode = i1373[1]
  i1372.m_OpeningDefinition = i1373[2]
  i1372.m_ClosingDefinition = i1373[3]
  i1372.m_OpeningTagArray = i1373[4]
  i1372.m_ClosingTagArray = i1373[5]
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1374 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1375 = data
  var i1377 = i1375[0]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1377[i + 0]) );
  }
  i1374.files = i1376
  i1374.componentToPrefabIds = i1375[1]
  return i1374
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1381 = data
  i1380.path = i1381[0]
  request.r(i1381[1], i1381[2], 0, i1380, 'unityObject')
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1383 = data
  var i1385 = i1383[0]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1385[i + 0]) );
  }
  i1382.scriptsExecutionOrder = i1384
  var i1387 = i1383[1]
  var i1386 = []
  for(var i = 0; i < i1387.length; i += 1) {
    i1386.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1387[i + 0]) );
  }
  i1382.sortingLayers = i1386
  var i1389 = i1383[2]
  var i1388 = []
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1389[i + 0]) );
  }
  i1382.cullingLayers = i1388
  i1382.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1383[3], i1382.timeSettings)
  i1382.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1383[4], i1382.physicsSettings)
  i1382.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1383[5], i1382.physics2DSettings)
  i1382.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1383[6], i1382.qualitySettings)
  i1382.enableRealtimeShadows = !!i1383[7]
  i1382.enableAutoInstancing = !!i1383[8]
  i1382.enableStaticBatching = !!i1383[9]
  i1382.enableDynamicBatching = !!i1383[10]
  i1382.usePreservativeDynamicBatching = !!i1383[11]
  i1382.lightmapEncodingQuality = i1383[12]
  i1382.desiredColorSpace = i1383[13]
  var i1391 = i1383[14]
  var i1390 = []
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.push( i1391[i + 0] );
  }
  i1382.allTags = i1390
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1395 = data
  i1394.name = i1395[0]
  i1394.value = i1395[1]
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1399 = data
  i1398.id = i1399[0]
  i1398.name = i1399[1]
  i1398.value = i1399[2]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1403 = data
  i1402.id = i1403[0]
  i1402.name = i1403[1]
  return i1402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1405 = data
  i1404.fixedDeltaTime = i1405[0]
  i1404.maximumDeltaTime = i1405[1]
  i1404.timeScale = i1405[2]
  i1404.maximumParticleTimestep = i1405[3]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1407 = data
  i1406.gravity = new pc.Vec3( i1407[0], i1407[1], i1407[2] )
  i1406.defaultSolverIterations = i1407[3]
  i1406.bounceThreshold = i1407[4]
  i1406.autoSyncTransforms = !!i1407[5]
  i1406.autoSimulation = !!i1407[6]
  var i1409 = i1407[7]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1409[i + 0]) );
  }
  i1406.collisionMatrix = i1408
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1413 = data
  i1412.enabled = !!i1413[0]
  i1412.layerId = i1413[1]
  i1412.otherLayerId = i1413[2]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1415 = data
  request.r(i1415[0], i1415[1], 0, i1414, 'material')
  i1414.gravity = new pc.Vec2( i1415[2], i1415[3] )
  i1414.positionIterations = i1415[4]
  i1414.velocityIterations = i1415[5]
  i1414.velocityThreshold = i1415[6]
  i1414.maxLinearCorrection = i1415[7]
  i1414.maxAngularCorrection = i1415[8]
  i1414.maxTranslationSpeed = i1415[9]
  i1414.maxRotationSpeed = i1415[10]
  i1414.baumgarteScale = i1415[11]
  i1414.baumgarteTOIScale = i1415[12]
  i1414.timeToSleep = i1415[13]
  i1414.linearSleepTolerance = i1415[14]
  i1414.angularSleepTolerance = i1415[15]
  i1414.defaultContactOffset = i1415[16]
  i1414.autoSimulation = !!i1415[17]
  i1414.queriesHitTriggers = !!i1415[18]
  i1414.queriesStartInColliders = !!i1415[19]
  i1414.callbacksOnDisable = !!i1415[20]
  i1414.reuseCollisionCallbacks = !!i1415[21]
  i1414.autoSyncTransforms = !!i1415[22]
  var i1417 = i1415[23]
  var i1416 = []
  for(var i = 0; i < i1417.length; i += 1) {
    i1416.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1417[i + 0]) );
  }
  i1414.collisionMatrix = i1416
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1421 = data
  i1420.enabled = !!i1421[0]
  i1420.layerId = i1421[1]
  i1420.otherLayerId = i1421[2]
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1423 = data
  var i1425 = i1423[0]
  var i1424 = []
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1425[i + 0]) );
  }
  i1422.qualityLevels = i1424
  var i1427 = i1423[1]
  var i1426 = []
  for(var i = 0; i < i1427.length; i += 1) {
    i1426.push( i1427[i + 0] );
  }
  i1422.names = i1426
  i1422.shadows = i1423[2]
  i1422.anisotropicFiltering = i1423[3]
  i1422.antiAliasing = i1423[4]
  i1422.lodBias = i1423[5]
  i1422.shadowCascades = i1423[6]
  i1422.shadowDistance = i1423[7]
  i1422.shadowmaskMode = i1423[8]
  i1422.shadowProjection = i1423[9]
  i1422.shadowResolution = i1423[10]
  i1422.softParticles = !!i1423[11]
  i1422.softVegetation = !!i1423[12]
  i1422.activeColorSpace = i1423[13]
  i1422.desiredColorSpace = i1423[14]
  i1422.masterTextureLimit = i1423[15]
  i1422.maxQueuedFrames = i1423[16]
  i1422.particleRaycastBudget = i1423[17]
  i1422.pixelLightCount = i1423[18]
  i1422.realtimeReflectionProbes = !!i1423[19]
  i1422.shadowCascade2Split = i1423[20]
  i1422.shadowCascade4Split = new pc.Vec3( i1423[21], i1423[22], i1423[23] )
  i1422.streamingMipmapsActive = !!i1423[24]
  i1422.vSyncCount = i1423[25]
  i1422.asyncUploadBufferSize = i1423[26]
  i1422.asyncUploadTimeSlice = i1423[27]
  i1422.billboardsFaceCameraPosition = !!i1423[28]
  i1422.shadowNearPlaneOffset = i1423[29]
  i1422.streamingMipmapsMemoryBudget = i1423[30]
  i1422.maximumLODLevel = i1423[31]
  i1422.streamingMipmapsAddAllCameras = !!i1423[32]
  i1422.streamingMipmapsMaxLevelReduction = i1423[33]
  i1422.streamingMipmapsRenderersPerFrame = i1423[34]
  i1422.resolutionScalingFixedDPIFactor = i1423[35]
  i1422.streamingMipmapsMaxFileIORequests = i1423[36]
  i1422.currentQualityLevel = i1423[37]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1433 = data
  i1432.weight = i1433[0]
  i1432.vertices = i1433[1]
  i1432.normals = i1433[2]
  i1432.tangents = i1433[3]
  return i1432
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1434 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1435 = data
  i1434.xPlacement = i1435[0]
  i1434.yPlacement = i1435[1]
  i1434.xAdvance = i1435[2]
  i1434.yAdvance = i1435[3]
  return i1434
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.CharacterController":{"enabled":0,"center":1,"radius":4,"height":5,"minMoveDistance":6,"skinWidth":7,"enableOverlapRecovery":8},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"72":[73],"74":[73],"75":[73],"76":[73],"77":[73],"78":[73],"79":[52],"80":[36],"81":[19],"82":[19],"83":[19],"84":[19],"85":[19],"86":[19],"87":[88],"89":[88],"90":[88],"91":[88],"92":[88],"93":[88],"94":[88],"95":[88],"96":[88],"97":[88],"98":[88],"99":[88],"100":[88],"101":[36],"102":[18],"103":[104],"105":[104],"22":[21],"44":[50],"20":[19],"106":[24],"107":[21],"108":[29,21],"109":[18],"110":[29,21],"111":[21],"112":[21],"113":[18,21],"34":[21,29],"114":[115],"116":[115],"117":[115],"118":[21],"119":[21],"26":[22],"27":[29,21],"120":[21],"24":[22],"121":[21],"122":[21],"123":[21],"124":[21],"125":[21],"126":[21],"127":[21],"40":[21],"128":[21],"129":[29,21],"130":[21],"131":[21],"132":[21],"133":[21],"134":[29,21],"135":[21],"136":[54],"137":[54],"55":[54],"138":[54],"139":[36],"140":[36]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Material","UnityEngine.MonoBehaviour","FindMonsterManager","FindMonsterDatabase","TurtorialArrow","HiddenMonsterPanel","UnityEngine.LineRenderer","UnityEngine.MeshCollider","UnityEngine.BoxCollider","HiddenMonster","UnityEngine.GameObject","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.Rigidbody","MovingPlatform","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.CanvasGroup","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Image","UnityEngine.AudioClip","UnityEngine.CanvasRenderer","UnityEngine.Sprite","ScaleYoyo","GameButton","HideButton","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Camera","UnityEngine.AudioListener","ScreenDeltaInputSystem","MonsterProgressBar","UnityEngine.UI.Mask","StoryTextView","UnityEngine.UI.Button","JumpButton","FMCharacter","PlayableJoystick","UnityEngine.Animator","FM3rdInput","FindMonsterPlayerControl","PlayerSO","UnityEngine.CharacterController","UnityEditor.Animations.AnimatorController","UnityEngine.SkinnedMeshRenderer","CharacterFootstep","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.AudioSource","PlayableAudio","LunaController","PointerHand","UnityEngine.SpriteRenderer","ShineBurst","ScreenTransition","MorphHuntStory","MonsterSO","ControlsTutorial","UnityEngine.Light","UnityEngine.Cubemap","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","AutoCanvasScaler","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "FSAHM_V12";

Deserializers.lunaInitializationTime = "12/07/2026 04:08:44";

Deserializers.lunaDaysRunning = "0.2";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "4141";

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

Deserializers.buildID = "94fbf573-afd6-45ff-b687-45f5ff648560";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

