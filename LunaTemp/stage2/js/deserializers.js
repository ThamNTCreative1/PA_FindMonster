var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i722 = root || request.c( 'UnityEngine.JointSpring' )
  var i723 = data
  i722.spring = i723[0]
  i722.damper = i723[1]
  i722.targetPosition = i723[2]
  return i722
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i724 = root || request.c( 'UnityEngine.JointMotor' )
  var i725 = data
  i724.m_TargetVelocity = i725[0]
  i724.m_Force = i725[1]
  i724.m_FreeSpin = i725[2]
  return i724
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i726 = root || request.c( 'UnityEngine.JointLimits' )
  var i727 = data
  i726.m_Min = i727[0]
  i726.m_Max = i727[1]
  i726.m_Bounciness = i727[2]
  i726.m_BounceMinVelocity = i727[3]
  i726.m_ContactDistance = i727[4]
  i726.minBounce = i727[5]
  i726.maxBounce = i727[6]
  return i726
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i728 = root || request.c( 'UnityEngine.JointDrive' )
  var i729 = data
  i728.m_PositionSpring = i729[0]
  i728.m_PositionDamper = i729[1]
  i728.m_MaximumForce = i729[2]
  i728.m_UseAcceleration = i729[3]
  return i728
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i731 = data
  i730.m_Spring = i731[0]
  i730.m_Damper = i731[1]
  return i730
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i733 = data
  i732.m_Limit = i733[0]
  i732.m_Bounciness = i733[1]
  i732.m_ContactDistance = i733[2]
  return i732
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i735 = data
  i734.m_ExtremumSlip = i735[0]
  i734.m_ExtremumValue = i735[1]
  i734.m_AsymptoteSlip = i735[2]
  i734.m_AsymptoteValue = i735[3]
  i734.m_Stiffness = i735[4]
  return i734
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i737 = data
  i736.m_LowerAngle = i737[0]
  i736.m_UpperAngle = i737[1]
  return i736
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i739 = data
  i738.m_MotorSpeed = i739[0]
  i738.m_MaximumMotorTorque = i739[1]
  return i738
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i741 = data
  i740.m_DampingRatio = i741[0]
  i740.m_Frequency = i741[1]
  i740.m_Angle = i741[2]
  return i740
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i743 = data
  i742.m_LowerTranslation = i743[0]
  i742.m_UpperTranslation = i743[1]
  return i742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i745 = data
  i744.position = new pc.Vec3( i745[0], i745[1], i745[2] )
  i744.scale = new pc.Vec3( i745[3], i745[4], i745[5] )
  i744.rotation = new pc.Quat(i745[6], i745[7], i745[8], i745[9])
  return i744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i747 = data
  request.r(i747[0], i747[1], 0, i746, 'additionalVertexStreams')
  i746.enabled = !!i747[2]
  request.r(i747[3], i747[4], 0, i746, 'sharedMaterial')
  var i749 = i747[5]
  var i748 = []
  for(var i = 0; i < i749.length; i += 2) {
  request.r(i749[i + 0], i749[i + 1], 2, i748, '')
  }
  i746.sharedMaterials = i748
  i746.receiveShadows = !!i747[6]
  i746.shadowCastingMode = i747[7]
  i746.sortingLayerID = i747[8]
  i746.sortingOrder = i747[9]
  i746.lightmapIndex = i747[10]
  i746.lightmapSceneIndex = i747[11]
  i746.lightmapScaleOffset = new pc.Vec4( i747[12], i747[13], i747[14], i747[15] )
  i746.lightProbeUsage = i747[16]
  i746.reflectionProbeUsage = i747[17]
  return i746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i753 = data
  request.r(i753[0], i753[1], 0, i752, 'sharedMesh')
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i755 = data
  request.r(i755[0], i755[1], 0, i754, 'sharedMesh')
  i754.convex = !!i755[2]
  i754.enabled = !!i755[3]
  i754.isTrigger = !!i755[4]
  request.r(i755[5], i755[6], 0, i754, 'material')
  return i754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i757 = data
  i756.name = i757[0]
  i756.tagId = i757[1]
  i756.enabled = !!i757[2]
  i756.isStatic = !!i757[3]
  i756.layer = i757[4]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i759 = data
  i758.center = new pc.Vec3( i759[0], i759[1], i759[2] )
  i758.size = new pc.Vec3( i759[3], i759[4], i759[5] )
  i758.enabled = !!i759[6]
  i758.isTrigger = !!i759[7]
  request.r(i759[8], i759[9], 0, i758, 'material')
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i761 = data
  i760.type = i761[0]
  i760.color = new pc.Color(i761[1], i761[2], i761[3], i761[4])
  i760.cullingMask = i761[5]
  i760.intensity = i761[6]
  i760.range = i761[7]
  i760.spotAngle = i761[8]
  i760.shadows = i761[9]
  i760.shadowNormalBias = i761[10]
  i760.shadowBias = i761[11]
  i760.shadowStrength = i761[12]
  i760.shadowResolution = i761[13]
  i760.lightmapBakeType = i761[14]
  i760.renderMode = i761[15]
  request.r(i761[16], i761[17], 0, i760, 'cookie')
  i760.cookieSize = i761[18]
  i760.shadowNearPlane = i761[19]
  i760.occlusionMaskChannel = i761[20]
  i760.isBaked = !!i761[21]
  i760.mixedLightingMode = i761[22]
  i760.enabled = !!i761[23]
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i762 = root || new pc.UnityMaterial()
  var i763 = data
  i762.name = i763[0]
  request.r(i763[1], i763[2], 0, i762, 'shader')
  i762.renderQueue = i763[3]
  i762.enableInstancing = !!i763[4]
  var i765 = i763[5]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i765[i + 0]) );
  }
  i762.floatParameters = i764
  var i767 = i763[6]
  var i766 = []
  for(var i = 0; i < i767.length; i += 1) {
    i766.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i767[i + 0]) );
  }
  i762.colorParameters = i766
  var i769 = i763[7]
  var i768 = []
  for(var i = 0; i < i769.length; i += 1) {
    i768.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i769[i + 0]) );
  }
  i762.vectorParameters = i768
  var i771 = i763[8]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i771[i + 0]) );
  }
  i762.textureParameters = i770
  var i773 = i763[9]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i773[i + 0]) );
  }
  i762.materialFlags = i772
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i777 = data
  i776.name = i777[0]
  i776.value = i777[1]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i781 = data
  i780.name = i781[0]
  i780.value = new pc.Color(i781[1], i781[2], i781[3], i781[4])
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i785 = data
  i784.name = i785[0]
  i784.value = new pc.Vec4( i785[1], i785[2], i785[3], i785[4] )
  return i784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i789 = data
  i788.name = i789[0]
  request.r(i789[1], i789[2], 0, i788, 'value')
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i793 = data
  i792.name = i793[0]
  i792.enabled = !!i793[1]
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i795 = data
  i794.name = i795[0]
  i794.width = i795[1]
  i794.height = i795[2]
  i794.mipmapCount = i795[3]
  i794.anisoLevel = i795[4]
  i794.filterMode = i795[5]
  i794.hdr = !!i795[6]
  i794.format = i795[7]
  i794.wrapMode = i795[8]
  i794.alphaIsTransparency = !!i795[9]
  i794.alphaSource = i795[10]
  i794.graphicsFormat = i795[11]
  i794.sRGBTexture = !!i795[12]
  i794.desiredColorSpace = i795[13]
  i794.wrapU = i795[14]
  i794.wrapV = i795[15]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i797 = data
  i796.name = i797[0]
  i796.halfPrecision = !!i797[1]
  i796.useSimplification = !!i797[2]
  i796.useUInt32IndexFormat = !!i797[3]
  i796.vertexCount = i797[4]
  i796.aabb = i797[5]
  var i799 = i797[6]
  var i798 = []
  for(var i = 0; i < i799.length; i += 1) {
    i798.push( !!i799[i + 0] );
  }
  i796.streams = i798
  i796.vertices = i797[7]
  var i801 = i797[8]
  var i800 = []
  for(var i = 0; i < i801.length; i += 1) {
    i800.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i801[i + 0]) );
  }
  i796.subMeshes = i800
  var i803 = i797[9]
  var i802 = []
  for(var i = 0; i < i803.length; i += 16) {
    i802.push( new pc.Mat4().setData(i803[i + 0], i803[i + 1], i803[i + 2], i803[i + 3],  i803[i + 4], i803[i + 5], i803[i + 6], i803[i + 7],  i803[i + 8], i803[i + 9], i803[i + 10], i803[i + 11],  i803[i + 12], i803[i + 13], i803[i + 14], i803[i + 15]) );
  }
  i796.bindposes = i802
  var i805 = i797[10]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i805[i + 0]) );
  }
  i796.blendShapes = i804
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i811 = data
  i810.triangles = i811[0]
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i817 = data
  i816.name = i817[0]
  var i819 = i817[1]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i819[i + 0]) );
  }
  i816.frames = i818
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i821 = data
  i820.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i821[0], i820.main)
  i820.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i821[1], i820.colorBySpeed)
  i820.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i821[2], i820.colorOverLifetime)
  i820.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i821[3], i820.emission)
  i820.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i821[4], i820.rotationBySpeed)
  i820.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i821[5], i820.rotationOverLifetime)
  i820.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i821[6], i820.shape)
  i820.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i821[7], i820.sizeBySpeed)
  i820.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i821[8], i820.sizeOverLifetime)
  i820.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i821[9], i820.textureSheetAnimation)
  i820.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i821[10], i820.velocityOverLifetime)
  i820.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i821[11], i820.noise)
  i820.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i821[12], i820.inheritVelocity)
  i820.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i821[13], i820.forceOverLifetime)
  i820.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i821[14], i820.limitVelocityOverLifetime)
  i820.useAutoRandomSeed = !!i821[15]
  i820.randomSeed = i821[16]
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i822 = root || new pc.ParticleSystemMain()
  var i823 = data
  i822.duration = i823[0]
  i822.loop = !!i823[1]
  i822.prewarm = !!i823[2]
  i822.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[3], i822.startDelay)
  i822.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[4], i822.startLifetime)
  i822.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[5], i822.startSpeed)
  i822.startSize3D = !!i823[6]
  i822.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[7], i822.startSizeX)
  i822.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[8], i822.startSizeY)
  i822.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[9], i822.startSizeZ)
  i822.startRotation3D = !!i823[10]
  i822.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[11], i822.startRotationX)
  i822.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[12], i822.startRotationY)
  i822.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[13], i822.startRotationZ)
  i822.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i823[14], i822.startColor)
  i822.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i823[15], i822.gravityModifier)
  i822.simulationSpace = i823[16]
  request.r(i823[17], i823[18], 0, i822, 'customSimulationSpace')
  i822.simulationSpeed = i823[19]
  i822.useUnscaledTime = !!i823[20]
  i822.scalingMode = i823[21]
  i822.playOnAwake = !!i823[22]
  i822.maxParticles = i823[23]
  i822.emitterVelocityMode = i823[24]
  i822.stopAction = i823[25]
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i824 = root || new pc.MinMaxCurve()
  var i825 = data
  i824.mode = i825[0]
  i824.curveMin = new pc.AnimationCurve( { keys_flow: i825[1] } )
  i824.curveMax = new pc.AnimationCurve( { keys_flow: i825[2] } )
  i824.curveMultiplier = i825[3]
  i824.constantMin = i825[4]
  i824.constantMax = i825[5]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i826 = root || new pc.MinMaxGradient()
  var i827 = data
  i826.mode = i827[0]
  i826.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i827[1], i826.gradientMin)
  i826.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i827[2], i826.gradientMax)
  i826.colorMin = new pc.Color(i827[3], i827[4], i827[5], i827[6])
  i826.colorMax = new pc.Color(i827[7], i827[8], i827[9], i827[10])
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i829 = data
  i828.mode = i829[0]
  var i831 = i829[1]
  var i830 = []
  for(var i = 0; i < i831.length; i += 1) {
    i830.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i831[i + 0]) );
  }
  i828.colorKeys = i830
  var i833 = i829[2]
  var i832 = []
  for(var i = 0; i < i833.length; i += 1) {
    i832.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i833[i + 0]) );
  }
  i828.alphaKeys = i832
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i834 = root || new pc.ParticleSystemColorBySpeed()
  var i835 = data
  i834.enabled = !!i835[0]
  i834.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i835[1], i834.color)
  i834.range = new pc.Vec2( i835[2], i835[3] )
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i839 = data
  i838.color = new pc.Color(i839[0], i839[1], i839[2], i839[3])
  i838.time = i839[4]
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i843 = data
  i842.alpha = i843[0]
  i842.time = i843[1]
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i844 = root || new pc.ParticleSystemColorOverLifetime()
  var i845 = data
  i844.enabled = !!i845[0]
  i844.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i845[1], i844.color)
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i846 = root || new pc.ParticleSystemEmitter()
  var i847 = data
  i846.enabled = !!i847[0]
  i846.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i847[1], i846.rateOverTime)
  i846.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i847[2], i846.rateOverDistance)
  var i849 = i847[3]
  var i848 = []
  for(var i = 0; i < i849.length; i += 1) {
    i848.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i849[i + 0]) );
  }
  i846.bursts = i848
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i852 = root || new pc.ParticleSystemBurst()
  var i853 = data
  i852.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[0], i852.count)
  i852.cycleCount = i853[1]
  i852.minCount = i853[2]
  i852.maxCount = i853[3]
  i852.repeatInterval = i853[4]
  i852.time = i853[5]
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i854 = root || new pc.ParticleSystemRotationBySpeed()
  var i855 = data
  i854.enabled = !!i855[0]
  i854.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[1], i854.x)
  i854.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[2], i854.y)
  i854.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[3], i854.z)
  i854.separateAxes = !!i855[4]
  i854.range = new pc.Vec2( i855[5], i855[6] )
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i856 = root || new pc.ParticleSystemRotationOverLifetime()
  var i857 = data
  i856.enabled = !!i857[0]
  i856.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[1], i856.x)
  i856.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[2], i856.y)
  i856.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i857[3], i856.z)
  i856.separateAxes = !!i857[4]
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i858 = root || new pc.ParticleSystemShape()
  var i859 = data
  i858.enabled = !!i859[0]
  i858.shapeType = i859[1]
  i858.randomDirectionAmount = i859[2]
  i858.sphericalDirectionAmount = i859[3]
  i858.randomPositionAmount = i859[4]
  i858.alignToDirection = !!i859[5]
  i858.radius = i859[6]
  i858.radiusMode = i859[7]
  i858.radiusSpread = i859[8]
  i858.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[9], i858.radiusSpeed)
  i858.radiusThickness = i859[10]
  i858.angle = i859[11]
  i858.length = i859[12]
  i858.boxThickness = new pc.Vec3( i859[13], i859[14], i859[15] )
  i858.meshShapeType = i859[16]
  request.r(i859[17], i859[18], 0, i858, 'mesh')
  request.r(i859[19], i859[20], 0, i858, 'meshRenderer')
  request.r(i859[21], i859[22], 0, i858, 'skinnedMeshRenderer')
  i858.useMeshMaterialIndex = !!i859[23]
  i858.meshMaterialIndex = i859[24]
  i858.useMeshColors = !!i859[25]
  i858.normalOffset = i859[26]
  i858.arc = i859[27]
  i858.arcMode = i859[28]
  i858.arcSpread = i859[29]
  i858.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[30], i858.arcSpeed)
  i858.donutRadius = i859[31]
  i858.position = new pc.Vec3( i859[32], i859[33], i859[34] )
  i858.rotation = new pc.Vec3( i859[35], i859[36], i859[37] )
  i858.scale = new pc.Vec3( i859[38], i859[39], i859[40] )
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i860 = root || new pc.ParticleSystemSizeBySpeed()
  var i861 = data
  i860.enabled = !!i861[0]
  i860.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[1], i860.x)
  i860.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[2], i860.y)
  i860.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[3], i860.z)
  i860.separateAxes = !!i861[4]
  i860.range = new pc.Vec2( i861[5], i861[6] )
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i862 = root || new pc.ParticleSystemSizeOverLifetime()
  var i863 = data
  i862.enabled = !!i863[0]
  i862.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[1], i862.x)
  i862.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[2], i862.y)
  i862.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[3], i862.z)
  i862.separateAxes = !!i863[4]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i864 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i865 = data
  i864.enabled = !!i865[0]
  i864.mode = i865[1]
  i864.animation = i865[2]
  i864.numTilesX = i865[3]
  i864.numTilesY = i865[4]
  i864.useRandomRow = !!i865[5]
  i864.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[6], i864.frameOverTime)
  i864.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[7], i864.startFrame)
  i864.cycleCount = i865[8]
  i864.rowIndex = i865[9]
  i864.flipU = i865[10]
  i864.flipV = i865[11]
  i864.spriteCount = i865[12]
  var i867 = i865[13]
  var i866 = []
  for(var i = 0; i < i867.length; i += 2) {
  request.r(i867[i + 0], i867[i + 1], 2, i866, '')
  }
  i864.sprites = i866
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i870 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i871 = data
  i870.enabled = !!i871[0]
  i870.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[1], i870.x)
  i870.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[2], i870.y)
  i870.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[3], i870.z)
  i870.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[4], i870.radial)
  i870.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[5], i870.speedModifier)
  i870.space = i871[6]
  i870.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[7], i870.orbitalX)
  i870.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[8], i870.orbitalY)
  i870.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[9], i870.orbitalZ)
  i870.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[10], i870.orbitalOffsetX)
  i870.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[11], i870.orbitalOffsetY)
  i870.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[12], i870.orbitalOffsetZ)
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i872 = root || new pc.ParticleSystemNoise()
  var i873 = data
  i872.enabled = !!i873[0]
  i872.separateAxes = !!i873[1]
  i872.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[2], i872.strengthX)
  i872.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[3], i872.strengthY)
  i872.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[4], i872.strengthZ)
  i872.frequency = i873[5]
  i872.damping = !!i873[6]
  i872.octaveCount = i873[7]
  i872.octaveMultiplier = i873[8]
  i872.octaveScale = i873[9]
  i872.quality = i873[10]
  i872.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[11], i872.scrollSpeed)
  i872.scrollSpeedMultiplier = i873[12]
  i872.remapEnabled = !!i873[13]
  i872.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[14], i872.remapX)
  i872.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[15], i872.remapY)
  i872.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[16], i872.remapZ)
  i872.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[17], i872.positionAmount)
  i872.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[18], i872.rotationAmount)
  i872.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[19], i872.sizeAmount)
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i874 = root || new pc.ParticleSystemInheritVelocity()
  var i875 = data
  i874.enabled = !!i875[0]
  i874.mode = i875[1]
  i874.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i875[2], i874.curve)
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i876 = root || new pc.ParticleSystemForceOverLifetime()
  var i877 = data
  i876.enabled = !!i877[0]
  i876.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[1], i876.x)
  i876.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[2], i876.y)
  i876.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[3], i876.z)
  i876.space = i877[4]
  i876.randomized = !!i877[5]
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i878 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i879 = data
  i878.enabled = !!i879[0]
  i878.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[1], i878.limit)
  i878.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[2], i878.limitX)
  i878.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[3], i878.limitY)
  i878.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[4], i878.limitZ)
  i878.dampen = i879[5]
  i878.separateAxes = !!i879[6]
  i878.space = i879[7]
  i878.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[8], i878.drag)
  i878.multiplyDragByParticleSize = !!i879[9]
  i878.multiplyDragByParticleVelocity = !!i879[10]
  return i878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i881 = data
  request.r(i881[0], i881[1], 0, i880, 'mesh')
  i880.meshCount = i881[2]
  i880.activeVertexStreamsCount = i881[3]
  i880.alignment = i881[4]
  i880.renderMode = i881[5]
  i880.sortMode = i881[6]
  i880.lengthScale = i881[7]
  i880.velocityScale = i881[8]
  i880.cameraVelocityScale = i881[9]
  i880.normalDirection = i881[10]
  i880.sortingFudge = i881[11]
  i880.minParticleSize = i881[12]
  i880.maxParticleSize = i881[13]
  i880.pivot = new pc.Vec3( i881[14], i881[15], i881[16] )
  request.r(i881[17], i881[18], 0, i880, 'trailMaterial')
  i880.applyActiveColorSpace = !!i881[19]
  i880.enabled = !!i881[20]
  request.r(i881[21], i881[22], 0, i880, 'sharedMaterial')
  var i883 = i881[23]
  var i882 = []
  for(var i = 0; i < i883.length; i += 2) {
  request.r(i883[i + 0], i883[i + 1], 2, i882, '')
  }
  i880.sharedMaterials = i882
  i880.receiveShadows = !!i881[24]
  i880.shadowCastingMode = i881[25]
  i880.sortingLayerID = i881[26]
  i880.sortingOrder = i881[27]
  i880.lightmapIndex = i881[28]
  i880.lightmapSceneIndex = i881[29]
  i880.lightmapScaleOffset = new pc.Vec4( i881[30], i881[31], i881[32], i881[33] )
  i880.lightProbeUsage = i881[34]
  i880.reflectionProbeUsage = i881[35]
  return i880
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i884 = root || request.c( 'FindMonsterManager' )
  var i885 = data
  request.r(i885[0], i885[1], 0, i884, 'database')
  var i887 = i885[2]
  var i886 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i887.length; i += 2) {
  request.r(i887[i + 0], i887[i + 1], 1, i886, '')
  }
  i884.listRespawn = i886
  request.r(i885[3], i885[4], 0, i884, 'playerTransform')
  request.r(i885[5], i885[6], 0, i884, 'targetTutorial')
  request.r(i885[7], i885[8], 0, i884, 'arrowTut')
  var i889 = i885[9]
  var i888 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i889.length; i += 2) {
  request.r(i889[i + 0], i889[i + 1], 1, i888, '')
  }
  i884.monsters = i888
  i884.playerTouchSize = new pc.Vec3( i885[10], i885[11], i885[12] )
  request.r(i885[13], i885[14], 0, i884, 'hiddenMonsterPanel')
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i895 = data
  i894.textureMode = i895[0]
  i894.alignment = i895[1]
  i894.widthCurve = new pc.AnimationCurve( { keys_flow: i895[2] } )
  i894.colorGradient = i895[3] ? new pc.ColorGradient(i895[3][0], i895[3][1], i895[3][2]) : null
  var i897 = i895[4]
  var i896 = []
  for(var i = 0; i < i897.length; i += 3) {
    i896.push( new pc.Vec3( i897[i + 0], i897[i + 1], i897[i + 2] ) );
  }
  i894.positions = i896
  i894.positionCount = i895[5]
  i894.widthMultiplier = i895[6]
  i894.startWidth = i895[7]
  i894.endWidth = i895[8]
  i894.numCornerVertices = i895[9]
  i894.numCapVertices = i895[10]
  i894.useWorldSpace = !!i895[11]
  i894.loop = !!i895[12]
  i894.startColor = new pc.Color(i895[13], i895[14], i895[15], i895[16])
  i894.endColor = new pc.Color(i895[17], i895[18], i895[19], i895[20])
  i894.generateLightingData = !!i895[21]
  i894.enabled = !!i895[22]
  request.r(i895[23], i895[24], 0, i894, 'sharedMaterial')
  var i899 = i895[25]
  var i898 = []
  for(var i = 0; i < i899.length; i += 2) {
  request.r(i899[i + 0], i899[i + 1], 2, i898, '')
  }
  i894.sharedMaterials = i898
  i894.receiveShadows = !!i895[26]
  i894.shadowCastingMode = i895[27]
  i894.sortingLayerID = i895[28]
  i894.sortingOrder = i895[29]
  i894.lightmapIndex = i895[30]
  i894.lightmapSceneIndex = i895[31]
  i894.lightmapScaleOffset = new pc.Vec4( i895[32], i895[33], i895[34], i895[35] )
  i894.lightProbeUsage = i895[36]
  i894.reflectionProbeUsage = i895[37]
  return i894
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i902 = root || request.c( 'TurtorialArrow' )
  var i903 = data
  request.r(i903[0], i903[1], 0, i902, 'lineRenderer')
  i902.offset = new pc.Vec3( i903[2], i903[3], i903[4] )
  i902.planetSegments = i903[5]
  return i902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i905 = data
  request.r(i905[0], i905[1], 0, i904, 'animatorController')
  request.r(i905[2], i905[3], 0, i904, 'avatar')
  i904.updateMode = i905[4]
  i904.hasTransformHierarchy = !!i905[5]
  i904.applyRootMotion = !!i905[6]
  var i907 = i905[7]
  var i906 = []
  for(var i = 0; i < i907.length; i += 2) {
  request.r(i907[i + 0], i907[i + 1], 2, i906, '')
  }
  i904.humanBones = i906
  i904.enabled = !!i905[8]
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i911 = data
  request.r(i911[0], i911[1], 0, i910, 'clip')
  request.r(i911[2], i911[3], 0, i910, 'outputAudioMixerGroup')
  i910.playOnAwake = !!i911[4]
  i910.loop = !!i911[5]
  i910.time = i911[6]
  i910.volume = i911[7]
  i910.pitch = i911[8]
  i910.enabled = !!i911[9]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i912 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i913 = data
  i912.color = new pc.Color(i913[0], i913[1], i913[2], i913[3])
  request.r(i913[4], i913[5], 0, i912, 'sprite')
  i912.flipX = !!i913[6]
  i912.flipY = !!i913[7]
  i912.drawMode = i913[8]
  i912.size = new pc.Vec2( i913[9], i913[10] )
  i912.tileMode = i913[11]
  i912.adaptiveModeThreshold = i913[12]
  i912.maskInteraction = i913[13]
  i912.spriteSortPoint = i913[14]
  i912.enabled = !!i913[15]
  request.r(i913[16], i913[17], 0, i912, 'sharedMaterial')
  var i915 = i913[18]
  var i914 = []
  for(var i = 0; i < i915.length; i += 2) {
  request.r(i915[i + 0], i915[i + 1], 2, i914, '')
  }
  i912.sharedMaterials = i914
  i912.receiveShadows = !!i913[19]
  i912.shadowCastingMode = i913[20]
  i912.sortingLayerID = i913[21]
  i912.sortingOrder = i913[22]
  i912.lightmapIndex = i913[23]
  i912.lightmapSceneIndex = i913[24]
  i912.lightmapScaleOffset = new pc.Vec4( i913[25], i913[26], i913[27], i913[28] )
  i912.lightProbeUsage = i913[29]
  i912.reflectionProbeUsage = i913[30]
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i917 = data
  i916.pivot = new pc.Vec2( i917[0], i917[1] )
  i916.anchorMin = new pc.Vec2( i917[2], i917[3] )
  i916.anchorMax = new pc.Vec2( i917[4], i917[5] )
  i916.sizeDelta = new pc.Vec2( i917[6], i917[7] )
  i916.anchoredPosition3D = new pc.Vec3( i917[8], i917[9], i917[10] )
  i916.rotation = new pc.Quat(i917[11], i917[12], i917[13], i917[14])
  i916.scale = new pc.Vec3( i917[15], i917[16], i917[17] )
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i919 = data
  i918.planeDistance = i919[0]
  i918.referencePixelsPerUnit = i919[1]
  i918.isFallbackOverlay = !!i919[2]
  i918.renderMode = i919[3]
  i918.renderOrder = i919[4]
  i918.sortingLayerName = i919[5]
  i918.sortingOrder = i919[6]
  i918.scaleFactor = i919[7]
  request.r(i919[8], i919[9], 0, i918, 'worldCamera')
  i918.overrideSorting = !!i919[10]
  i918.pixelPerfect = !!i919[11]
  i918.targetDisplay = i919[12]
  i918.overridePixelPerfect = !!i919[13]
  i918.enabled = !!i919[14]
  return i918
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i920 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i921 = data
  i920.m_UiScaleMode = i921[0]
  i920.m_ReferencePixelsPerUnit = i921[1]
  i920.m_ScaleFactor = i921[2]
  i920.m_ReferenceResolution = new pc.Vec2( i921[3], i921[4] )
  i920.m_ScreenMatchMode = i921[5]
  i920.m_MatchWidthOrHeight = i921[6]
  i920.m_PhysicalUnit = i921[7]
  i920.m_FallbackScreenDPI = i921[8]
  i920.m_DefaultSpriteDPI = i921[9]
  i920.m_DynamicPixelsPerUnit = i921[10]
  i920.m_PresetInfoIsWorld = !!i921[11]
  return i920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i923 = data
  i922.m_Alpha = i923[0]
  i922.m_Interactable = !!i923[1]
  i922.m_BlocksRaycasts = !!i923[2]
  i922.m_IgnoreParentGroups = !!i923[3]
  i922.enabled = !!i923[4]
  return i922
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i924 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i925 = data
  i924.m_IgnoreReversedGraphics = !!i925[0]
  i924.m_BlockingObjects = i925[1]
  i924.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i925[2] )
  return i924
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i926 = root || request.c( 'HiddenMonsterPanel' )
  var i927 = data
  request.r(i927[0], i927[1], 0, i926, 'icon')
  i926.openSound = request.d('FMAudio', i927[2], i926.openSound)
  request.r(i927[3], i927[4], 0, i926, 'popRoot')
  i926.popDuration = i927[5]
  return i926
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i928 = root || request.c( 'FMAudio' )
  var i929 = data
  request.r(i929[0], i929[1], 0, i928, 'clip')
  i928.channel = i929[2]
  i928.volume = i929[3]
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i931 = data
  i930.cullTransparentMesh = !!i931[0]
  return i930
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i932 = root || request.c( 'UnityEngine.UI.Image' )
  var i933 = data
  request.r(i933[0], i933[1], 0, i932, 'm_Sprite')
  i932.m_Type = i933[2]
  i932.m_PreserveAspect = !!i933[3]
  i932.m_FillCenter = !!i933[4]
  i932.m_FillMethod = i933[5]
  i932.m_FillAmount = i933[6]
  i932.m_FillClockwise = !!i933[7]
  i932.m_FillOrigin = i933[8]
  i932.m_UseSpriteMesh = !!i933[9]
  i932.m_PixelsPerUnitMultiplier = i933[10]
  request.r(i933[11], i933[12], 0, i932, 'm_Material')
  i932.m_Maskable = !!i933[13]
  i932.m_Color = new pc.Color(i933[14], i933[15], i933[16], i933[17])
  i932.m_RaycastTarget = !!i933[18]
  i932.m_RaycastPadding = new pc.Vec4( i933[19], i933[20], i933[21], i933[22] )
  return i932
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i934 = root || request.c( 'ScaleYoyo' )
  var i935 = data
  i934.delay = i935[0]
  i934.duration = i935[1]
  i934.easeType = i935[2]
  i934.loops = i935[3]
  i934.loopType = i935[4]
  i934.animationType = i935[5]
  i934.endValueV3 = new pc.Vec3( i935[6], i935[7], i935[8] )
  i934.isRelative = !!i935[9]
  i934.autoPlay = !!i935[10]
  return i934
}

Deserializers["GameButton"] = function (request, data, root) {
  var i936 = root || request.c( 'GameButton' )
  var i937 = data
  request.r(i937[0], i937[1], 0, i936, 'background')
  request.r(i937[2], i937[3], 0, i936, 'icon')
  request.r(i937[4], i937[5], 0, i936, 'title')
  i936.scale = new pc.Vec3( i937[6], i937[7], i937[8] )
  i936.pressAudio = request.d('FMAudio', i937[9], i936.pressAudio)
  i936.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i937[10], i936.m_OnClick)
  i936.m_Navigation = request.d('UnityEngine.UI.Navigation', i937[11], i936.m_Navigation)
  i936.m_Transition = i937[12]
  i936.m_Colors = request.d('UnityEngine.UI.ColorBlock', i937[13], i936.m_Colors)
  i936.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i937[14], i936.m_SpriteState)
  i936.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i937[15], i936.m_AnimationTriggers)
  i936.m_Interactable = !!i937[16]
  request.r(i937[17], i937[18], 0, i936, 'm_TargetGraphic')
  return i936
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i938 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i939 = data
  i938.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i939[0], i938.m_PersistentCalls)
  return i938
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i941 = data
  var i943 = i941[0]
  var i942 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i943.length; i += 1) {
    i942.add(request.d('UnityEngine.Events.PersistentCall', i943[i + 0]));
  }
  i940.m_Calls = i942
  return i940
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'm_Target')
  i946.m_TargetAssemblyTypeName = i947[2]
  i946.m_MethodName = i947[3]
  i946.m_Mode = i947[4]
  i946.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i947[5], i946.m_Arguments)
  i946.m_CallState = i947[6]
  return i946
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i948 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i949 = data
  i948.m_Mode = i949[0]
  i948.m_WrapAround = !!i949[1]
  request.r(i949[2], i949[3], 0, i948, 'm_SelectOnUp')
  request.r(i949[4], i949[5], 0, i948, 'm_SelectOnDown')
  request.r(i949[6], i949[7], 0, i948, 'm_SelectOnLeft')
  request.r(i949[8], i949[9], 0, i948, 'm_SelectOnRight')
  return i948
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i950 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i951 = data
  i950.m_NormalColor = new pc.Color(i951[0], i951[1], i951[2], i951[3])
  i950.m_HighlightedColor = new pc.Color(i951[4], i951[5], i951[6], i951[7])
  i950.m_PressedColor = new pc.Color(i951[8], i951[9], i951[10], i951[11])
  i950.m_SelectedColor = new pc.Color(i951[12], i951[13], i951[14], i951[15])
  i950.m_DisabledColor = new pc.Color(i951[16], i951[17], i951[18], i951[19])
  i950.m_ColorMultiplier = i951[20]
  i950.m_FadeDuration = i951[21]
  return i950
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i952 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i953 = data
  request.r(i953[0], i953[1], 0, i952, 'm_HighlightedSprite')
  request.r(i953[2], i953[3], 0, i952, 'm_PressedSprite')
  request.r(i953[4], i953[5], 0, i952, 'm_SelectedSprite')
  request.r(i953[6], i953[7], 0, i952, 'm_DisabledSprite')
  return i952
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i954 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i955 = data
  i954.m_NormalTrigger = i955[0]
  i954.m_HighlightedTrigger = i955[1]
  i954.m_PressedTrigger = i955[2]
  i954.m_SelectedTrigger = i955[3]
  i954.m_DisabledTrigger = i955[4]
  return i954
}

Deserializers["HideButton"] = function (request, data, root) {
  var i956 = root || request.c( 'HideButton' )
  var i957 = data
  return i956
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i959 = data
  request.r(i959[0], i959[1], 0, i958, 'm_ObjectArgument')
  i958.m_ObjectArgumentAssemblyTypeName = i959[2]
  i958.m_IntArgument = i959[3]
  i958.m_FloatArgument = i959[4]
  i958.m_StringArgument = i959[5]
  i958.m_BoolArgument = !!i959[6]
  return i958
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i960 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i961 = data
  i960.m_hasFontAssetChanged = !!i961[0]
  request.r(i961[1], i961[2], 0, i960, 'm_baseMaterial')
  i960.m_maskOffset = new pc.Vec4( i961[3], i961[4], i961[5], i961[6] )
  i960.m_text = i961[7]
  i960.m_isRightToLeft = !!i961[8]
  request.r(i961[9], i961[10], 0, i960, 'm_fontAsset')
  request.r(i961[11], i961[12], 0, i960, 'm_sharedMaterial')
  var i963 = i961[13]
  var i962 = []
  for(var i = 0; i < i963.length; i += 2) {
  request.r(i963[i + 0], i963[i + 1], 2, i962, '')
  }
  i960.m_fontSharedMaterials = i962
  request.r(i961[14], i961[15], 0, i960, 'm_fontMaterial')
  var i965 = i961[16]
  var i964 = []
  for(var i = 0; i < i965.length; i += 2) {
  request.r(i965[i + 0], i965[i + 1], 2, i964, '')
  }
  i960.m_fontMaterials = i964
  i960.m_fontColor32 = UnityEngine.Color32.ConstructColor(i961[17], i961[18], i961[19], i961[20])
  i960.m_fontColor = new pc.Color(i961[21], i961[22], i961[23], i961[24])
  i960.m_enableVertexGradient = !!i961[25]
  i960.m_colorMode = i961[26]
  i960.m_fontColorGradient = request.d('TMPro.VertexGradient', i961[27], i960.m_fontColorGradient)
  request.r(i961[28], i961[29], 0, i960, 'm_fontColorGradientPreset')
  request.r(i961[30], i961[31], 0, i960, 'm_spriteAsset')
  i960.m_tintAllSprites = !!i961[32]
  request.r(i961[33], i961[34], 0, i960, 'm_StyleSheet')
  i960.m_TextStyleHashCode = i961[35]
  i960.m_overrideHtmlColors = !!i961[36]
  i960.m_faceColor = UnityEngine.Color32.ConstructColor(i961[37], i961[38], i961[39], i961[40])
  i960.m_fontSize = i961[41]
  i960.m_fontSizeBase = i961[42]
  i960.m_fontWeight = i961[43]
  i960.m_enableAutoSizing = !!i961[44]
  i960.m_fontSizeMin = i961[45]
  i960.m_fontSizeMax = i961[46]
  i960.m_fontStyle = i961[47]
  i960.m_HorizontalAlignment = i961[48]
  i960.m_VerticalAlignment = i961[49]
  i960.m_textAlignment = i961[50]
  i960.m_characterSpacing = i961[51]
  i960.m_characterHorizontalScale = i961[52]
  i960.m_wordSpacing = i961[53]
  i960.m_lineSpacing = i961[54]
  i960.m_lineSpacingMax = i961[55]
  i960.m_paragraphSpacing = i961[56]
  i960.m_charWidthMaxAdj = i961[57]
  i960.m_TextWrappingMode = i961[58]
  i960.m_wordWrappingRatios = i961[59]
  i960.m_overflowMode = i961[60]
  request.r(i961[61], i961[62], 0, i960, 'm_linkedTextComponent')
  request.r(i961[63], i961[64], 0, i960, 'parentLinkedComponent')
  i960.m_enableKerning = !!i961[65]
  var i967 = i961[66]
  var i966 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i967.length; i += 1) {
    i966.add(i967[i + 0]);
  }
  i960.m_ActiveFontFeatures = i966
  i960.m_enableExtraPadding = !!i961[67]
  i960.checkPaddingRequired = !!i961[68]
  i960.m_isRichText = !!i961[69]
  i960.m_parseCtrlCharacters = !!i961[70]
  i960.m_isOrthographic = !!i961[71]
  i960.m_isCullingEnabled = !!i961[72]
  i960.m_horizontalMapping = i961[73]
  i960.m_verticalMapping = i961[74]
  i960.m_uvLineOffset = i961[75]
  i960.m_geometrySortingOrder = i961[76]
  i960.m_IsTextObjectScaleStatic = !!i961[77]
  i960.m_VertexBufferAutoSizeReduction = !!i961[78]
  i960.m_useMaxVisibleDescender = !!i961[79]
  i960.m_pageToDisplay = i961[80]
  i960.m_margin = new pc.Vec4( i961[81], i961[82], i961[83], i961[84] )
  i960.m_isUsingLegacyAnimationComponent = !!i961[85]
  i960.m_isVolumetricText = !!i961[86]
  request.r(i961[87], i961[88], 0, i960, 'm_Material')
  i960.m_EmojiFallbackSupport = !!i961[89]
  i960.m_Maskable = !!i961[90]
  i960.m_Color = new pc.Color(i961[91], i961[92], i961[93], i961[94])
  i960.m_RaycastTarget = !!i961[95]
  i960.m_RaycastPadding = new pc.Vec4( i961[96], i961[97], i961[98], i961[99] )
  return i960
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i968 = root || request.c( 'TMPro.VertexGradient' )
  var i969 = data
  i968.topLeft = new pc.Color(i969[0], i969[1], i969[2], i969[3])
  i968.topRight = new pc.Color(i969[4], i969[5], i969[6], i969[7])
  i968.bottomLeft = new pc.Color(i969[8], i969[9], i969[10], i969[11])
  i968.bottomRight = new pc.Color(i969[12], i969[13], i969[14], i969[15])
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i973 = data
  i972.name = i973[0]
  i972.index = i973[1]
  i972.startup = !!i973[2]
  return i972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i975 = data
  i974.aspect = i975[0]
  i974.orthographic = !!i975[1]
  i974.orthographicSize = i975[2]
  i974.backgroundColor = new pc.Color(i975[3], i975[4], i975[5], i975[6])
  i974.nearClipPlane = i975[7]
  i974.farClipPlane = i975[8]
  i974.fieldOfView = i975[9]
  i974.depth = i975[10]
  i974.clearFlags = i975[11]
  i974.cullingMask = i975[12]
  i974.rect = i975[13]
  request.r(i975[14], i975[15], 0, i974, 'targetTexture')
  i974.usePhysicalProperties = !!i975[16]
  i974.focalLength = i975[17]
  i974.sensorSize = new pc.Vec2( i975[18], i975[19] )
  i974.lensShift = new pc.Vec2( i975[20], i975[21] )
  i974.gateFit = i975[22]
  i974.commandBufferCount = i975[23]
  i974.cameraType = i975[24]
  i974.enabled = !!i975[25]
  return i974
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i976 = root || request.c( 'ScreenDeltaInputSystem' )
  var i977 = data
  return i976
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i978 = root || request.c( 'MonsterProgressBar' )
  var i979 = data
  i978.countSceneMonsters = !!i979[0]
  i978.startFound = i979[1]
  i978.total = i979[2]
  request.r(i979[3], i979[4], 0, i978, 'fill')
  request.r(i979[5], i979[6], 0, i978, 'countText')
  request.r(i979[7], i979[8], 0, i978, 'icon')
  i978.fillSpeed = i979[9]
  return i978
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.UI.Mask' )
  var i981 = data
  i980.m_ShowMaskGraphic = !!i981[0]
  return i980
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i982 = root || request.c( 'StoryTextView' )
  var i983 = data
  request.r(i983[0], i983[1], 0, i982, 'label')
  i982.popDuration = i983[2]
  i982.pulseAmount = i983[3]
  i982.pulseSpeed = i983[4]
  i982.fadeDuration = i983[5]
  return i982
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i984 = root || request.c( 'UnityEngine.UI.Button' )
  var i985 = data
  i984.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i985[0], i984.m_OnClick)
  i984.m_Navigation = request.d('UnityEngine.UI.Navigation', i985[1], i984.m_Navigation)
  i984.m_Transition = i985[2]
  i984.m_Colors = request.d('UnityEngine.UI.ColorBlock', i985[3], i984.m_Colors)
  i984.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i985[4], i984.m_SpriteState)
  i984.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i985[5], i984.m_AnimationTriggers)
  i984.m_Interactable = !!i985[6]
  request.r(i985[7], i985[8], 0, i984, 'm_TargetGraphic')
  return i984
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i986 = root || request.c( 'JumpButton' )
  var i987 = data
  request.r(i987[0], i987[1], 0, i986, 'character')
  return i986
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i988 = root || request.c( 'PlayableJoystick' )
  var i989 = data
  i988.handleRange = i989[0]
  i988.deadZone = i989[1]
  i988.floating = !!i989[2]
  request.r(i989[3], i989[4], 0, i988, 'background')
  request.r(i989[5], i989[6], 0, i988, 'knob')
  return i988
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i990 = root || request.c( 'FMCharacter' )
  var i991 = data
  request.r(i991[0], i991[1], 0, i990, 'planetTransform')
  request.r(i991[2], i991[3], 0, i990, 'animator')
  request.r(i991[4], i991[5], 0, i990, 'joystick')
  i990._rotationRate = i991[6]
  i990._maxWalkSpeed = i991[7]
  i990._maxAcceleration = i991[8]
  i990._brakingDecelerationWalking = i991[9]
  i990._airControl = i991[10]
  i990._jumpImpulse = i991[11]
  i990._gravity = new pc.Vec3( i991[12], i991[13], i991[14] )
  i990._gravityScale = i991[15]
  request.r(i991[16], i991[17], 0, i990, '_camera')
  i990.jumpSound = request.d('FMAudio', i991[18], i990.jumpSound)
  i990.stepHeight = i991[19]
  return i990
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i992 = root || request.c( 'FM3rdInput' )
  var i993 = data
  request.r(i993[0], i993[1], 0, i992, 'followTarget')
  i992.followDistance = i993[2]
  i992.followMinDistance = i993[3]
  i992.followMaxDistance = i993[4]
  i992.maxPitch = i993[5]
  i992.minPitch = i993[6]
  i992.invertLook = !!i993[7]
  i992.lookSensitivity = new pc.Vec2( i993[8], i993[9] )
  request.r(i993[10], i993[11], 0, i992, 'planetTransform')
  i992.cameraDistance = i993[12]
  i992.cameraRadius = i993[13]
  i992.cameraReturnSpeed = i993[14]
  request.r(i993[15], i993[16], 0, i992, 'cam')
  request.r(i993[17], i993[18], 0, i992, 'lookArea')
  i992.extraRoll = i993[19]
  i992.autoReturnDelay = i993[20]
  i992.autoReturnSpeed = i993[21]
  i992.defaultPitch = i993[22]
  i992.enableAutoReturn = !!i993[23]
  i992.forwardSpeedMultiplier = i993[24]
  i992.backwardSpeedMultiplier = i993[25]
  return i992
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i994 = root || request.c( 'FindMonsterPlayerControl' )
  var i995 = data
  request.r(i995[0], i995[1], 0, i994, 'playerSO')
  request.r(i995[2], i995[3], 0, i994, 'playerBase')
  request.r(i995[4], i995[5], 0, i994, 'morphRoot')
  request.r(i995[6], i995[7], 0, i994, 'poopFx')
  request.r(i995[8], i995[9], 0, i994, 'poopRoot')
  request.r(i995[10], i995[11], 0, i994, 'trailSpeed')
  i994.popSound = request.d('FMAudio', i995[12], i994.popSound)
  i994.respawnBelowY = i995[13]
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i997 = data
  i996.enabled = !!i997[0]
  i996.center = new pc.Vec3( i997[1], i997[2], i997[3] )
  i996.radius = i997[4]
  i996.height = i997[5]
  i996.minMoveDistance = i997[6]
  i996.skinWidth = i997[7]
  i996.enableOverlapRecovery = !!i997[8]
  return i996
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

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i1016 = root || request.c( 'PlayableAudio' )
  var i1017 = data
  request.r(i1017[0], i1017[1], 0, i1016, 'source')
  request.r(i1017[2], i1017[3], 0, i1016, 'buttonClick')
  return i1016
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1018 = root || request.c( 'LunaController' )
  var i1019 = data
  i1018.LimitTimePlay = !!i1019[0]
  i1018.TimePlay = i1019[1]
  i1018.TypeMorph1 = i1019[2]
  i1018.TypeMorph2 = i1019[3]
  i1018.LimitClick = !!i1019[4]
  i1018.MaxClick = i1019[5]
  request.r(i1019[6], i1019[7], 0, i1018, 'BGM')
  request.r(i1019[8], i1019[9], 0, i1018, 'musicSource')
  i1018.musicVolume = i1019[10]
  var i1021 = i1019[11]
  var i1020 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1021.length; i += 2) {
  request.r(i1021[i + 0], i1021[i + 1], 1, i1020, '')
  }
  i1018.CTA = i1020
  request.r(i1019[12], i1019[13], 0, i1018, 'endCard')
  request.r(i1019[14], i1019[15], 0, i1018, 'clickLimitCard')
  return i1018
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i1024 = root || request.c( 'PointerHand' )
  var i1025 = data
  request.r(i1025[0], i1025[1], 0, i1024, 'pivot')
  request.r(i1025[2], i1025[3], 0, i1024, 'visual')
  request.r(i1025[4], i1025[5], 0, i1024, 'ripple')
  i1024.height = i1025[6]
  i1024.fingerDirection = new pc.Vec2( i1025[7], i1025[8] )
  i1024.cycle = i1025[9]
  i1024.pause = i1025[10]
  i1024.liftDistance = i1025[11]
  i1024.rippleScale = i1025[12]
  i1024.appearDuration = i1025[13]
  return i1024
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i1026 = root || request.c( 'ShineBurst' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'sprite')
  i1026.duration = i1027[2]
  i1026.startScale = i1027[3]
  i1026.endScale = i1027[4]
  return i1026
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i1028 = root || request.c( 'ScreenTransition' )
  var i1029 = data
  request.r(i1029[0], i1029[1], 0, i1028, 'overlay')
  request.r(i1029[2], i1029[3], 0, i1028, 'glow')
  request.r(i1029[4], i1029[5], 0, i1028, 'swirl')
  request.r(i1029[6], i1029[7], 0, i1028, 'swirlInner')
  request.r(i1029[8], i1029[9], 0, i1028, 'flash')
  var i1031 = i1029[10]
  var i1030 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1031.length; i += 2) {
  request.r(i1031[i + 0], i1031[i + 1], 1, i1030, '')
  }
  i1028.sparkles = i1030
  request.r(i1029[11], i1029[12], 0, i1028, 'vortex')
  var i1033 = i1029[13]
  var i1032 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1033.length; i += 2) {
  request.r(i1033[i + 0], i1033[i + 1], 1, i1032, '')
  }
  i1028.vortexArms = i1032
  i1028.coverDuration = i1029[14]
  i1028.holdDuration = i1029[15]
  i1028.revealDuration = i1029[16]
  i1028.swirlSpeed = i1029[17]
  i1028.swirlMaxScale = i1029[18]
  i1028.sparkleRadius = i1029[19]
  i1028.sparkleInnerRadius = i1029[20]
  i1028.overlayPulseColor = new pc.Color(i1029[21], i1029[22], i1029[23], i1029[24])
  i1028.vortexSpeed = i1029[25]
  i1028.sparkleSpin = i1029[26]
  request.r(i1029[27], i1029[28], 0, i1028, 'warpCamera')
  i1028.warpFov = i1029[29]
  request.r(i1029[30], i1029[31], 0, i1028, 'cameraRig')
  i1028.rollDegrees = i1029[32]
  return i1028
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i1036 = root || request.c( 'MorphHuntStory' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'player')
  request.r(i1037[2], i1037[3], 0, i1036, 'look')
  var i1039 = i1037[4]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 2) {
  request.r(i1039[i + 0], i1039[i + 1], 2, i1038, '')
  }
  i1036.morphs = i1038
  request.r(i1037[5], i1037[6], 0, i1036, 'luna')
  var i1041 = i1037[7]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 2) {
  request.r(i1041[i + 0], i1041[i + 1], 2, i1040, '')
  }
  i1036.morphOptions = i1040
  var i1043 = i1037[8]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 2) {
  request.r(i1043[i + 0], i1043[i + 1], 2, i1042, '')
  }
  i1036.morphViews = i1042
  var i1045 = i1037[9]
  var i1044 = []
  for(var i = 0; i < i1045.length; i += 2) {
  request.r(i1045[i + 0], i1045[i + 1], 2, i1044, '')
  }
  i1036.finalIcons = i1044
  request.r(i1037[10], i1037[11], 0, i1036, 'startLookAt')
  i1036.startPitch = i1037[12]
  request.r(i1037[13], i1037[14], 0, i1036, 'hand')
  i1036.handOffset = new pc.Vec3( i1037[15], i1037[16], i1037[17] )
  request.r(i1037[18], i1037[19], 0, i1036, 'storyText')
  request.r(i1037[20], i1037[21], 0, i1036, 'unlockText')
  request.r(i1037[22], i1037[23], 0, i1036, 'shine')
  request.r(i1037[24], i1037[25], 0, i1036, 'finalPanel')
  request.r(i1037[26], i1037[27], 0, i1036, 'snow')
  i1036.introText = i1037[28]
  i1036.unlockedFormat = i1037[29]
  i1036.oneMoreText = i1037[30]
  i1036.introDelay = i1037[31]
  i1036.handHideDistance = i1037[32]
  i1036.cameraTurnDuration = i1037[33]
  i1036.finalDuration = i1037[34]
  return i1036
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i1052 = root || request.c( 'PlayableFrame' )
  var i1053 = data
  request.r(i1053[0], i1053[1], 0, i1052, 'popRoot')
  i1052.popDuration = i1053[2]
  return i1052
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i1054 = root || request.c( 'ControlsTutorial' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'player')
  request.r(i1055[2], i1055[3], 0, i1054, 'look')
  request.r(i1055[4], i1055[5], 0, i1054, 'hand')
  request.r(i1055[6], i1055[7], 0, i1054, 'text')
  request.r(i1055[8], i1055[9], 0, i1054, 'viewFrom')
  request.r(i1055[10], i1055[11], 0, i1054, 'viewTo')
  request.r(i1055[12], i1055[13], 0, i1054, 'joystickRing')
  request.r(i1055[14], i1055[15], 0, i1054, 'jumpButton')
  i1054.viewText = i1055[16]
  i1054.moveText = i1055[17]
  i1054.jumpText = i1055[18]
  i1054.lookDegrees = i1055[19]
  i1054.moveDistance = i1055[20]
  i1054.jumps = i1055[21]
  i1054.jumpStep = !!i1055[22]
  i1054.startDelay = i1055[23]
  i1054.stepGap = i1055[24]
  i1054.swipeDuration = i1055[25]
  i1054.joystickSwipe = i1055[26]
  return i1054
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i1056 = root || request.c( 'HiddenMonster' )
  var i1057 = data
  request.r(i1057[0], i1057[1], 0, i1056, 'checkMark')
  request.r(i1057[2], i1057[3], 0, i1056, 'claimFx')
  return i1056
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i1058 = root || request.c( 'BarrelFailWatcher' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'player')
  request.r(i1059[2], i1059[3], 0, i1058, 'target')
  i1058.zoneCenter = new pc.Vec3( i1059[4], i1059[5], i1059[6] )
  i1058.zoneSize = new pc.Vec3( i1059[7], i1059[8], i1059[9] )
  i1058.floorY = i1059[10]
  i1058.floorTolerance = i1059[11]
  i1058.minRise = i1059[12]
  request.r(i1059[13], i1059[14], 0, i1058, 'failText')
  i1058.message = i1059[15]
  i1058.showDuration = i1059[16]
  i1058.failSound = request.d('FMAudio', i1059[17], i1058.failSound)
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1061 = data
  i1060.ambientIntensity = i1061[0]
  i1060.reflectionIntensity = i1061[1]
  i1060.ambientMode = i1061[2]
  i1060.ambientLight = new pc.Color(i1061[3], i1061[4], i1061[5], i1061[6])
  i1060.ambientSkyColor = new pc.Color(i1061[7], i1061[8], i1061[9], i1061[10])
  i1060.ambientGroundColor = new pc.Color(i1061[11], i1061[12], i1061[13], i1061[14])
  i1060.ambientEquatorColor = new pc.Color(i1061[15], i1061[16], i1061[17], i1061[18])
  i1060.fogColor = new pc.Color(i1061[19], i1061[20], i1061[21], i1061[22])
  i1060.fogEndDistance = i1061[23]
  i1060.fogStartDistance = i1061[24]
  i1060.fogDensity = i1061[25]
  i1060.fog = !!i1061[26]
  request.r(i1061[27], i1061[28], 0, i1060, 'skybox')
  i1060.fogMode = i1061[29]
  var i1063 = i1061[30]
  var i1062 = []
  for(var i = 0; i < i1063.length; i += 1) {
    i1062.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1063[i + 0]) );
  }
  i1060.lightmaps = i1062
  i1060.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1061[31], i1060.lightProbes)
  i1060.lightmapsMode = i1061[32]
  i1060.mixedBakeMode = i1061[33]
  i1060.environmentLightingMode = i1061[34]
  i1060.ambientProbe = new pc.SphericalHarmonicsL2(i1061[35])
  request.r(i1061[36], i1061[37], 0, i1060, 'customReflection')
  request.r(i1061[38], i1061[39], 0, i1060, 'defaultReflection')
  i1060.defaultReflectionMode = i1061[40]
  i1060.defaultReflectionResolution = i1061[41]
  i1060.sunLightObjectId = i1061[42]
  i1060.pixelLightCount = i1061[43]
  i1060.defaultReflectionHDR = !!i1061[44]
  i1060.hasLightDataAsset = !!i1061[45]
  i1060.hasManualGenerate = !!i1061[46]
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1066 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1067 = data
  request.r(i1067[0], i1067[1], 0, i1066, 'lightmapColor')
  request.r(i1067[2], i1067[3], 0, i1066, 'lightmapDirection')
  request.r(i1067[4], i1067[5], 0, i1066, 'shadowMask')
  return i1066
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1068 = root || new UnityEngine.LightProbes()
  var i1069 = data
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1075 = data
  var i1077 = i1075[0]
  var i1076 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1077.length; i += 1) {
    i1076.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1077[i + 0]));
  }
  i1074.ShaderCompilationErrors = i1076
  i1074.name = i1075[1]
  i1074.guid = i1075[2]
  var i1079 = i1075[3]
  var i1078 = []
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.push( i1079[i + 0] );
  }
  i1074.shaderDefinedKeywords = i1078
  var i1081 = i1075[4]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 1) {
    i1080.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1081[i + 0]) );
  }
  i1074.passes = i1080
  var i1083 = i1075[5]
  var i1082 = []
  for(var i = 0; i < i1083.length; i += 1) {
    i1082.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1083[i + 0]) );
  }
  i1074.usePasses = i1082
  var i1085 = i1075[6]
  var i1084 = []
  for(var i = 0; i < i1085.length; i += 1) {
    i1084.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1085[i + 0]) );
  }
  i1074.defaultParameterValues = i1084
  request.r(i1075[7], i1075[8], 0, i1074, 'unityFallbackShader')
  i1074.readDepth = !!i1075[9]
  i1074.hasDepthOnlyPass = !!i1075[10]
  i1074.isCreatedByShaderGraph = !!i1075[11]
  i1074.disableBatching = !!i1075[12]
  i1074.compiled = !!i1075[13]
  return i1074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1089 = data
  i1088.shaderName = i1089[0]
  i1088.errorMessage = i1089[1]
  return i1088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1094 = root || new pc.UnityShaderPass()
  var i1095 = data
  i1094.id = i1095[0]
  i1094.subShaderIndex = i1095[1]
  i1094.name = i1095[2]
  i1094.passType = i1095[3]
  i1094.grabPassTextureName = i1095[4]
  i1094.usePass = !!i1095[5]
  i1094.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[6], i1094.zTest)
  i1094.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[7], i1094.zWrite)
  i1094.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[8], i1094.culling)
  i1094.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1095[9], i1094.blending)
  i1094.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1095[10], i1094.alphaBlending)
  i1094.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[11], i1094.colorWriteMask)
  i1094.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[12], i1094.offsetUnits)
  i1094.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[13], i1094.offsetFactor)
  i1094.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[14], i1094.stencilRef)
  i1094.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[15], i1094.stencilReadMask)
  i1094.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1095[16], i1094.stencilWriteMask)
  i1094.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1095[17], i1094.stencilOp)
  i1094.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1095[18], i1094.stencilOpFront)
  i1094.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1095[19], i1094.stencilOpBack)
  var i1097 = i1095[20]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1097[i + 0]) );
  }
  i1094.tags = i1096
  var i1099 = i1095[21]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 1) {
    i1098.push( i1099[i + 0] );
  }
  i1094.passDefinedKeywords = i1098
  var i1101 = i1095[22]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 1) {
    i1100.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1101[i + 0]) );
  }
  i1094.passDefinedKeywordGroups = i1100
  var i1103 = i1095[23]
  var i1102 = []
  for(var i = 0; i < i1103.length; i += 1) {
    i1102.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1103[i + 0]) );
  }
  i1094.variants = i1102
  var i1105 = i1095[24]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 1) {
    i1104.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1105[i + 0]) );
  }
  i1094.excludedVariants = i1104
  i1094.hasDepthReader = !!i1095[25]
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1107 = data
  i1106.val = i1107[0]
  i1106.name = i1107[1]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1109 = data
  i1108.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1109[0], i1108.src)
  i1108.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1109[1], i1108.dst)
  i1108.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1109[2], i1108.op)
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1111 = data
  i1110.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[0], i1110.pass)
  i1110.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[1], i1110.fail)
  i1110.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[2], i1110.zFail)
  i1110.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[3], i1110.comp)
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1115 = data
  i1114.name = i1115[0]
  i1114.value = i1115[1]
  return i1114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1119 = data
  var i1121 = i1119[0]
  var i1120 = []
  for(var i = 0; i < i1121.length; i += 1) {
    i1120.push( i1121[i + 0] );
  }
  i1118.keywords = i1120
  i1118.hasDiscard = !!i1119[1]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1124 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1125 = data
  i1124.passId = i1125[0]
  i1124.subShaderIndex = i1125[1]
  var i1127 = i1125[2]
  var i1126 = []
  for(var i = 0; i < i1127.length; i += 1) {
    i1126.push( i1127[i + 0] );
  }
  i1124.keywords = i1126
  i1124.vertexProgram = i1125[3]
  i1124.fragmentProgram = i1125[4]
  i1124.exportedForWebGl2 = !!i1125[5]
  i1124.readDepth = !!i1125[6]
  return i1124
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1131 = data
  request.r(i1131[0], i1131[1], 0, i1130, 'shader')
  i1130.pass = i1131[2]
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1135 = data
  i1134.name = i1135[0]
  i1134.type = i1135[1]
  i1134.value = new pc.Vec4( i1135[2], i1135[3], i1135[4], i1135[5] )
  i1134.textureValue = i1135[6]
  i1134.shaderPropertyFlag = i1135[7]
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1137 = data
  i1136.name = i1137[0]
  request.r(i1137[1], i1137[2], 0, i1136, 'texture')
  i1136.aabb = i1137[3]
  i1136.vertices = i1137[4]
  i1136.triangles = i1137[5]
  i1136.textureRect = UnityEngine.Rect.MinMaxRect(i1137[6], i1137[7], i1137[8], i1137[9])
  i1136.packedRect = UnityEngine.Rect.MinMaxRect(i1137[10], i1137[11], i1137[12], i1137[13])
  i1136.border = new pc.Vec4( i1137[14], i1137[15], i1137[16], i1137[17] )
  i1136.transparency = i1137[18]
  i1136.bounds = i1137[19]
  i1136.pixelsPerUnit = i1137[20]
  i1136.textureWidth = i1137[21]
  i1136.textureHeight = i1137[22]
  i1136.nativeSize = new pc.Vec2( i1137[23], i1137[24] )
  i1136.pivot = new pc.Vec2( i1137[25], i1137[26] )
  i1136.textureRectOffset = new pc.Vec2( i1137[27], i1137[28] )
  return i1136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1139 = data
  i1138.name = i1139[0]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1141 = data
  i1140.name = i1141[0]
  i1140.wrapMode = i1141[1]
  i1140.isLooping = !!i1141[2]
  i1140.length = i1141[3]
  var i1143 = i1141[4]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 1) {
    i1142.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1143[i + 0]) );
  }
  i1140.curves = i1142
  var i1145 = i1141[5]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 1) {
    i1144.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1145[i + 0]) );
  }
  i1140.events = i1144
  i1140.halfPrecision = !!i1141[6]
  i1140._frameRate = i1141[7]
  i1140.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1141[8], i1140.localBounds)
  i1140.hasMuscleCurves = !!i1141[9]
  var i1147 = i1141[10]
  var i1146 = []
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.push( i1147[i + 0] );
  }
  i1140.clipMuscleConstant = i1146
  i1140.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1141[11], i1140.clipBindingConstant)
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1151 = data
  i1150.path = i1151[0]
  i1150.hash = i1151[1]
  i1150.componentType = i1151[2]
  i1150.property = i1151[3]
  i1150.keys = i1151[4]
  var i1153 = i1151[5]
  var i1152 = []
  for(var i = 0; i < i1153.length; i += 1) {
    i1152.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1153[i + 0]) );
  }
  i1150.objectReferenceKeys = i1152
  return i1150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1157 = data
  i1156.time = i1157[0]
  request.r(i1157[1], i1157[2], 0, i1156, 'value')
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1161 = data
  i1160.functionName = i1161[0]
  i1160.floatParameter = i1161[1]
  i1160.intParameter = i1161[2]
  i1160.stringParameter = i1161[3]
  request.r(i1161[4], i1161[5], 0, i1160, 'objectReferenceParameter')
  i1160.time = i1161[6]
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1163 = data
  i1162.center = new pc.Vec3( i1163[0], i1163[1], i1163[2] )
  i1162.extends = new pc.Vec3( i1163[3], i1163[4], i1163[5] )
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1167 = data
  var i1169 = i1167[0]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( i1169[i + 0] );
  }
  i1166.genericBindings = i1168
  var i1171 = i1167[1]
  var i1170 = []
  for(var i = 0; i < i1171.length; i += 1) {
    i1170.push( i1171[i + 0] );
  }
  i1166.pptrCurveMapping = i1170
  return i1166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1173 = data
  i1172.name = i1173[0]
  var i1175 = i1173[1]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1175[i + 0]) );
  }
  i1172.layers = i1174
  var i1177 = i1173[2]
  var i1176 = []
  for(var i = 0; i < i1177.length; i += 1) {
    i1176.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1177[i + 0]) );
  }
  i1172.parameters = i1176
  i1172.animationClips = i1173[3]
  i1172.avatarUnsupported = i1173[4]
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1181 = data
  i1180.name = i1181[0]
  i1180.defaultWeight = i1181[1]
  i1180.blendingMode = i1181[2]
  i1180.avatarMask = i1181[3]
  i1180.syncedLayerIndex = i1181[4]
  i1180.syncedLayerAffectsTiming = !!i1181[5]
  i1180.syncedLayers = i1181[6]
  i1180.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1181[7], i1180.stateMachine)
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1183 = data
  i1182.id = i1183[0]
  i1182.name = i1183[1]
  i1182.path = i1183[2]
  var i1185 = i1183[3]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1185[i + 0]) );
  }
  i1182.states = i1184
  var i1187 = i1183[4]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 1) {
    i1186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1187[i + 0]) );
  }
  i1182.machines = i1186
  var i1189 = i1183[5]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1189[i + 0]) );
  }
  i1182.entryStateTransitions = i1188
  var i1191 = i1183[6]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1191[i + 0]) );
  }
  i1182.exitStateTransitions = i1190
  var i1193 = i1183[7]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 1) {
    i1192.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1193[i + 0]) );
  }
  i1182.anyStateTransitions = i1192
  i1182.defaultStateId = i1183[8]
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1197 = data
  i1196.id = i1197[0]
  i1196.name = i1197[1]
  i1196.cycleOffset = i1197[2]
  i1196.cycleOffsetParameter = i1197[3]
  i1196.cycleOffsetParameterActive = !!i1197[4]
  i1196.mirror = !!i1197[5]
  i1196.mirrorParameter = i1197[6]
  i1196.mirrorParameterActive = !!i1197[7]
  i1196.motionId = i1197[8]
  i1196.nameHash = i1197[9]
  i1196.fullPathHash = i1197[10]
  i1196.speed = i1197[11]
  i1196.speedParameter = i1197[12]
  i1196.speedParameterActive = !!i1197[13]
  i1196.tag = i1197[14]
  i1196.tagHash = i1197[15]
  i1196.writeDefaultValues = !!i1197[16]
  var i1199 = i1197[17]
  var i1198 = []
  for(var i = 0; i < i1199.length; i += 2) {
  request.r(i1199[i + 0], i1199[i + 1], 2, i1198, '')
  }
  i1196.behaviours = i1198
  var i1201 = i1197[18]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1201[i + 0]) );
  }
  i1196.transitions = i1200
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1207 = data
  i1206.fullPath = i1207[0]
  i1206.canTransitionToSelf = !!i1207[1]
  i1206.duration = i1207[2]
  i1206.exitTime = i1207[3]
  i1206.hasExitTime = !!i1207[4]
  i1206.hasFixedDuration = !!i1207[5]
  i1206.interruptionSource = i1207[6]
  i1206.offset = i1207[7]
  i1206.orderedInterruption = !!i1207[8]
  i1206.destinationStateId = i1207[9]
  i1206.isExit = !!i1207[10]
  i1206.mute = !!i1207[11]
  i1206.solo = !!i1207[12]
  var i1209 = i1207[13]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1209[i + 0]) );
  }
  i1206.conditions = i1208
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1213 = data
  i1212.mode = i1213[0]
  i1212.parameter = i1213[1]
  i1212.threshold = i1213[2]
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1219 = data
  i1218.destinationStateId = i1219[0]
  i1218.isExit = !!i1219[1]
  i1218.mute = !!i1219[2]
  i1218.solo = !!i1219[3]
  var i1221 = i1219[4]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1221[i + 0]) );
  }
  i1218.conditions = i1220
  return i1218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1225 = data
  i1224.defaultBool = !!i1225[0]
  i1224.defaultFloat = i1225[1]
  i1224.defaultInt = i1225[2]
  i1224.name = i1225[3]
  i1224.nameHash = i1225[4]
  i1224.type = i1225[5]
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1227 = data
  i1226.name = i1227[0]
  i1226.bytes64 = i1227[1]
  i1226.data = i1227[2]
  return i1226
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1228 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1229 = data
  i1228.normalStyle = i1229[0]
  i1228.normalSpacingOffset = i1229[1]
  i1228.boldStyle = i1229[2]
  i1228.boldSpacing = i1229[3]
  i1228.italicStyle = i1229[4]
  i1228.tabSize = i1229[5]
  request.r(i1229[6], i1229[7], 0, i1228, 'atlas')
  i1228.m_SourceFontFileGUID = i1229[8]
  i1228.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1229[9], i1228.m_CreationSettings)
  request.r(i1229[10], i1229[11], 0, i1228, 'm_SourceFontFile')
  i1228.m_SourceFontFilePath = i1229[12]
  i1228.m_AtlasPopulationMode = i1229[13]
  i1228.InternalDynamicOS = !!i1229[14]
  var i1231 = i1229[15]
  var i1230 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.add(request.d('UnityEngine.TextCore.Glyph', i1231[i + 0]));
  }
  i1228.m_GlyphTable = i1230
  var i1233 = i1229[16]
  var i1232 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1233.length; i += 1) {
    i1232.add(request.d('TMPro.TMP_Character', i1233[i + 0]));
  }
  i1228.m_CharacterTable = i1232
  var i1235 = i1229[17]
  var i1234 = []
  for(var i = 0; i < i1235.length; i += 2) {
  request.r(i1235[i + 0], i1235[i + 1], 2, i1234, '')
  }
  i1228.m_AtlasTextures = i1234
  i1228.m_AtlasTextureIndex = i1229[18]
  i1228.m_IsMultiAtlasTexturesEnabled = !!i1229[19]
  i1228.m_GetFontFeatures = !!i1229[20]
  i1228.m_ClearDynamicDataOnBuild = !!i1229[21]
  i1228.m_AtlasWidth = i1229[22]
  i1228.m_AtlasHeight = i1229[23]
  i1228.m_AtlasPadding = i1229[24]
  i1228.m_AtlasRenderMode = i1229[25]
  var i1237 = i1229[26]
  var i1236 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.add(request.d('UnityEngine.TextCore.GlyphRect', i1237[i + 0]));
  }
  i1228.m_UsedGlyphRects = i1236
  var i1239 = i1229[27]
  var i1238 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1239.length; i += 1) {
    i1238.add(request.d('UnityEngine.TextCore.GlyphRect', i1239[i + 0]));
  }
  i1228.m_FreeGlyphRects = i1238
  i1228.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1229[28], i1228.m_FontFeatureTable)
  i1228.m_ShouldReimportFontFeatures = !!i1229[29]
  var i1241 = i1229[30]
  var i1240 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1241.length; i += 2) {
  request.r(i1241[i + 0], i1241[i + 1], 1, i1240, '')
  }
  i1228.m_FallbackFontAssetTable = i1240
  var i1243 = i1229[31]
  var i1242 = []
  for(var i = 0; i < i1243.length; i += 1) {
    i1242.push( request.d('TMPro.TMP_FontWeightPair', i1243[i + 0]) );
  }
  i1228.m_FontWeightTable = i1242
  var i1245 = i1229[32]
  var i1244 = []
  for(var i = 0; i < i1245.length; i += 1) {
    i1244.push( request.d('TMPro.TMP_FontWeightPair', i1245[i + 0]) );
  }
  i1228.fontWeights = i1244
  i1228.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1229[33], i1228.m_fontInfo)
  var i1247 = i1229[34]
  var i1246 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1247.length; i += 1) {
    i1246.add(request.d('TMPro.TMP_Glyph', i1247[i + 0]));
  }
  i1228.m_glyphInfoList = i1246
  i1228.m_KerningTable = request.d('TMPro.KerningTable', i1229[35], i1228.m_KerningTable)
  var i1249 = i1229[36]
  var i1248 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1249.length; i += 2) {
  request.r(i1249[i + 0], i1249[i + 1], 1, i1248, '')
  }
  i1228.fallbackFontAssets = i1248
  i1228.m_Version = i1229[37]
  i1228.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1229[38], i1228.m_FaceInfo)
  request.r(i1229[39], i1229[40], 0, i1228, 'm_Material')
  return i1228
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1250 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1251 = data
  i1250.sourceFontFileName = i1251[0]
  i1250.sourceFontFileGUID = i1251[1]
  i1250.faceIndex = i1251[2]
  i1250.pointSizeSamplingMode = i1251[3]
  i1250.pointSize = i1251[4]
  i1250.padding = i1251[5]
  i1250.paddingMode = i1251[6]
  i1250.packingMode = i1251[7]
  i1250.atlasWidth = i1251[8]
  i1250.atlasHeight = i1251[9]
  i1250.characterSetSelectionMode = i1251[10]
  i1250.characterSequence = i1251[11]
  i1250.referencedFontAssetGUID = i1251[12]
  i1250.referencedTextAssetGUID = i1251[13]
  i1250.fontStyle = i1251[14]
  i1250.fontStyleModifier = i1251[15]
  i1250.renderMode = i1251[16]
  i1250.includeFontFeatures = !!i1251[17]
  return i1250
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1255 = data
  i1254.m_Index = i1255[0]
  i1254.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1255[1], i1254.m_Metrics)
  i1254.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1255[2], i1254.m_GlyphRect)
  i1254.m_Scale = i1255[3]
  i1254.m_AtlasIndex = i1255[4]
  i1254.m_ClassDefinitionType = i1255[5]
  return i1254
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1256 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1257 = data
  i1256.m_Width = i1257[0]
  i1256.m_Height = i1257[1]
  i1256.m_HorizontalBearingX = i1257[2]
  i1256.m_HorizontalBearingY = i1257[3]
  i1256.m_HorizontalAdvance = i1257[4]
  return i1256
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1258 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1259 = data
  i1258.m_X = i1259[0]
  i1258.m_Y = i1259[1]
  i1258.m_Width = i1259[2]
  i1258.m_Height = i1259[3]
  return i1258
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1262 = root || request.c( 'TMPro.TMP_Character' )
  var i1263 = data
  i1262.m_ElementType = i1263[0]
  i1262.m_Unicode = i1263[1]
  i1262.m_GlyphIndex = i1263[2]
  i1262.m_Scale = i1263[3]
  return i1262
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1268 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1269 = data
  var i1271 = i1269[0]
  var i1270 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1271.length; i += 1) {
    i1270.add(request.d('TMPro.MultipleSubstitutionRecord', i1271[i + 0]));
  }
  i1268.m_MultipleSubstitutionRecords = i1270
  var i1273 = i1269[1]
  var i1272 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1273.length; i += 1) {
    i1272.add(request.d('TMPro.LigatureSubstitutionRecord', i1273[i + 0]));
  }
  i1268.m_LigatureSubstitutionRecords = i1272
  var i1275 = i1269[2]
  var i1274 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1275[i + 0]));
  }
  i1268.m_GlyphPairAdjustmentRecords = i1274
  var i1277 = i1269[3]
  var i1276 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1277[i + 0]));
  }
  i1268.m_MarkToBaseAdjustmentRecords = i1276
  var i1279 = i1269[4]
  var i1278 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1279[i + 0]));
  }
  i1268.m_MarkToMarkAdjustmentRecords = i1278
  return i1268
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1282 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1283 = data
  i1282.m_TargetGlyphID = i1283[0]
  i1282.m_SubstituteGlyphIDs = i1283[1]
  return i1282
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1286 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1287 = data
  i1286.m_ComponentGlyphIDs = i1287[0]
  i1286.m_LigatureGlyphID = i1287[1]
  return i1286
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1290 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1291 = data
  i1290.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1291[0], i1290.m_FirstAdjustmentRecord)
  i1290.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1291[1], i1290.m_SecondAdjustmentRecord)
  i1290.m_FeatureLookupFlags = i1291[2]
  return i1290
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1292 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1293 = data
  i1292.m_GlyphIndex = i1293[0]
  i1292.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1293[1], i1292.m_GlyphValueRecord)
  return i1292
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1294 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1295 = data
  i1294.m_XPlacement = i1295[0]
  i1294.m_YPlacement = i1295[1]
  i1294.m_XAdvance = i1295[2]
  i1294.m_YAdvance = i1295[3]
  return i1294
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1298 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1299 = data
  i1298.m_BaseGlyphID = i1299[0]
  i1298.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1299[1], i1298.m_BaseGlyphAnchorPoint)
  i1298.m_MarkGlyphID = i1299[2]
  i1298.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1299[3], i1298.m_MarkPositionAdjustment)
  return i1298
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1300 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1301 = data
  i1300.m_XCoordinate = i1301[0]
  i1300.m_YCoordinate = i1301[1]
  return i1300
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1302 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1303 = data
  i1302.m_XPositionAdjustment = i1303[0]
  i1302.m_YPositionAdjustment = i1303[1]
  return i1302
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1306 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1307 = data
  i1306.m_BaseMarkGlyphID = i1307[0]
  i1306.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1307[1], i1306.m_BaseMarkGlyphAnchorPoint)
  i1306.m_CombiningMarkGlyphID = i1307[2]
  i1306.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1307[3], i1306.m_CombiningMarkPositionAdjustment)
  return i1306
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1312 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1313 = data
  request.r(i1313[0], i1313[1], 0, i1312, 'regularTypeface')
  request.r(i1313[2], i1313[3], 0, i1312, 'italicTypeface')
  return i1312
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1315 = data
  i1314.Name = i1315[0]
  i1314.PointSize = i1315[1]
  i1314.Scale = i1315[2]
  i1314.CharacterCount = i1315[3]
  i1314.LineHeight = i1315[4]
  i1314.Baseline = i1315[5]
  i1314.Ascender = i1315[6]
  i1314.CapHeight = i1315[7]
  i1314.Descender = i1315[8]
  i1314.CenterLine = i1315[9]
  i1314.SuperscriptOffset = i1315[10]
  i1314.SubscriptOffset = i1315[11]
  i1314.SubSize = i1315[12]
  i1314.Underline = i1315[13]
  i1314.UnderlineThickness = i1315[14]
  i1314.strikethrough = i1315[15]
  i1314.strikethroughThickness = i1315[16]
  i1314.TabWidth = i1315[17]
  i1314.Padding = i1315[18]
  i1314.AtlasWidth = i1315[19]
  i1314.AtlasHeight = i1315[20]
  return i1314
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1319 = data
  i1318.id = i1319[0]
  i1318.x = i1319[1]
  i1318.y = i1319[2]
  i1318.width = i1319[3]
  i1318.height = i1319[4]
  i1318.xOffset = i1319[5]
  i1318.yOffset = i1319[6]
  i1318.xAdvance = i1319[7]
  i1318.scale = i1319[8]
  return i1318
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1320 = root || request.c( 'TMPro.KerningTable' )
  var i1321 = data
  var i1323 = i1321[0]
  var i1322 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1323.length; i += 1) {
    i1322.add(request.d('TMPro.KerningPair', i1323[i + 0]));
  }
  i1320.kerningPairs = i1322
  return i1320
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1326 = root || request.c( 'TMPro.KerningPair' )
  var i1327 = data
  i1326.xOffset = i1327[0]
  i1326.m_FirstGlyph = i1327[1]
  i1326.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1327[2], i1326.m_FirstGlyphAdjustments)
  i1326.m_SecondGlyph = i1327[3]
  i1326.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1327[4], i1326.m_SecondGlyphAdjustments)
  i1326.m_IgnoreSpacingAdjustments = !!i1327[5]
  return i1326
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1328 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1329 = data
  i1328.m_FaceIndex = i1329[0]
  i1328.m_FamilyName = i1329[1]
  i1328.m_StyleName = i1329[2]
  i1328.m_PointSize = i1329[3]
  i1328.m_Scale = i1329[4]
  i1328.m_UnitsPerEM = i1329[5]
  i1328.m_LineHeight = i1329[6]
  i1328.m_AscentLine = i1329[7]
  i1328.m_CapLine = i1329[8]
  i1328.m_MeanLine = i1329[9]
  i1328.m_Baseline = i1329[10]
  i1328.m_DescentLine = i1329[11]
  i1328.m_SuperscriptOffset = i1329[12]
  i1328.m_SuperscriptSize = i1329[13]
  i1328.m_SubscriptOffset = i1329[14]
  i1328.m_SubscriptSize = i1329[15]
  i1328.m_UnderlineOffset = i1329[16]
  i1328.m_UnderlineThickness = i1329[17]
  i1328.m_StrikethroughOffset = i1329[18]
  i1328.m_StrikethroughThickness = i1329[19]
  i1328.m_TabWidth = i1329[20]
  return i1328
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i1330 = root || request.c( 'PlayerSO' )
  var i1331 = data
  i1330.maxSpeed = i1331[0]
  i1330.jumpImpulse = i1331[1]
  return i1330
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i1332 = root || request.c( 'FindMonsterDatabase' )
  var i1333 = data
  var i1335 = i1333[0]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i1335.length; i += 2) {
  request.r(i1335[i + 0], i1335[i + 1], 1, i1334, '')
  }
  i1332.database = i1334
  return i1332
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i1338 = root || request.c( 'MonsterSO' )
  var i1339 = data
  i1338.id = i1339[0]
  i1338.displayName = i1339[1]
  request.r(i1339[2], i1339[3], 0, i1338, 'icon')
  request.r(i1339[4], i1339[5], 0, i1338, 'prefab')
  return i1338
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1340 = root || request.c( 'TMPro.TMP_Settings' )
  var i1341 = data
  i1340.assetVersion = i1341[0]
  i1340.m_TextWrappingMode = i1341[1]
  i1340.m_enableKerning = !!i1341[2]
  var i1343 = i1341[3]
  var i1342 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.add(i1343[i + 0]);
  }
  i1340.m_ActiveFontFeatures = i1342
  i1340.m_enableExtraPadding = !!i1341[4]
  i1340.m_enableTintAllSprites = !!i1341[5]
  i1340.m_enableParseEscapeCharacters = !!i1341[6]
  i1340.m_EnableRaycastTarget = !!i1341[7]
  i1340.m_GetFontFeaturesAtRuntime = !!i1341[8]
  i1340.m_missingGlyphCharacter = i1341[9]
  i1340.m_ClearDynamicDataOnBuild = !!i1341[10]
  i1340.m_warningsDisabled = !!i1341[11]
  request.r(i1341[12], i1341[13], 0, i1340, 'm_defaultFontAsset')
  i1340.m_defaultFontAssetPath = i1341[14]
  i1340.m_defaultFontSize = i1341[15]
  i1340.m_defaultAutoSizeMinRatio = i1341[16]
  i1340.m_defaultAutoSizeMaxRatio = i1341[17]
  i1340.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1341[18], i1341[19] )
  i1340.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1341[20], i1341[21] )
  i1340.m_autoSizeTextContainer = !!i1341[22]
  i1340.m_IsTextObjectScaleStatic = !!i1341[23]
  var i1345 = i1341[24]
  var i1344 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1345.length; i += 2) {
  request.r(i1345[i + 0], i1345[i + 1], 1, i1344, '')
  }
  i1340.m_fallbackFontAssets = i1344
  i1340.m_matchMaterialPreset = !!i1341[25]
  i1340.m_HideSubTextObjects = !!i1341[26]
  request.r(i1341[27], i1341[28], 0, i1340, 'm_defaultSpriteAsset')
  i1340.m_defaultSpriteAssetPath = i1341[29]
  i1340.m_enableEmojiSupport = !!i1341[30]
  i1340.m_MissingCharacterSpriteUnicode = i1341[31]
  var i1347 = i1341[32]
  var i1346 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1347.length; i += 2) {
  request.r(i1347[i + 0], i1347[i + 1], 1, i1346, '')
  }
  i1340.m_EmojiFallbackTextAssets = i1346
  i1340.m_defaultColorGradientPresetsPath = i1341[33]
  request.r(i1341[34], i1341[35], 0, i1340, 'm_defaultStyleSheet')
  i1340.m_StyleSheetsResourcePath = i1341[36]
  request.r(i1341[37], i1341[38], 0, i1340, 'm_leadingCharacters')
  request.r(i1341[39], i1341[40], 0, i1340, 'm_followingCharacters')
  i1340.m_UseModernHangulLineBreakingRules = !!i1341[41]
  return i1340
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1350 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1351 = data
  request.r(i1351[0], i1351[1], 0, i1350, 'spriteSheet')
  var i1353 = i1351[2]
  var i1352 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1353.length; i += 1) {
    i1352.add(request.d('TMPro.TMP_Sprite', i1353[i + 0]));
  }
  i1350.spriteInfoList = i1352
  var i1355 = i1351[3]
  var i1354 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1355.length; i += 2) {
  request.r(i1355[i + 0], i1355[i + 1], 1, i1354, '')
  }
  i1350.fallbackSpriteAssets = i1354
  var i1357 = i1351[4]
  var i1356 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1357.length; i += 1) {
    i1356.add(request.d('TMPro.TMP_SpriteCharacter', i1357[i + 0]));
  }
  i1350.m_SpriteCharacterTable = i1356
  var i1359 = i1351[5]
  var i1358 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.add(request.d('TMPro.TMP_SpriteGlyph', i1359[i + 0]));
  }
  i1350.m_GlyphTable = i1358
  i1350.m_Version = i1351[6]
  i1350.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1351[7], i1350.m_FaceInfo)
  request.r(i1351[8], i1351[9], 0, i1350, 'm_Material')
  return i1350
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1362 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1363 = data
  i1362.name = i1363[0]
  i1362.hashCode = i1363[1]
  i1362.unicode = i1363[2]
  i1362.pivot = new pc.Vec2( i1363[3], i1363[4] )
  request.r(i1363[5], i1363[6], 0, i1362, 'sprite')
  i1362.id = i1363[7]
  i1362.x = i1363[8]
  i1362.y = i1363[9]
  i1362.width = i1363[10]
  i1362.height = i1363[11]
  i1362.xOffset = i1363[12]
  i1362.yOffset = i1363[13]
  i1362.xAdvance = i1363[14]
  i1362.scale = i1363[15]
  return i1362
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1368 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1369 = data
  i1368.m_Name = i1369[0]
  i1368.m_ElementType = i1369[1]
  i1368.m_Unicode = i1369[2]
  i1368.m_GlyphIndex = i1369[3]
  i1368.m_Scale = i1369[4]
  return i1368
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1372 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1373 = data
  request.r(i1373[0], i1373[1], 0, i1372, 'sprite')
  i1372.m_Index = i1373[2]
  i1372.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1373[3], i1372.m_Metrics)
  i1372.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1373[4], i1372.m_GlyphRect)
  i1372.m_Scale = i1373[5]
  i1372.m_AtlasIndex = i1373[6]
  i1372.m_ClassDefinitionType = i1373[7]
  return i1372
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1374 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1375 = data
  var i1377 = i1375[0]
  var i1376 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.add(request.d('TMPro.TMP_Style', i1377[i + 0]));
  }
  i1374.m_StyleList = i1376
  return i1374
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1380 = root || request.c( 'TMPro.TMP_Style' )
  var i1381 = data
  i1380.m_Name = i1381[0]
  i1380.m_HashCode = i1381[1]
  i1380.m_OpeningDefinition = i1381[2]
  i1380.m_ClosingDefinition = i1381[3]
  i1380.m_OpeningTagArray = i1381[4]
  i1380.m_ClosingTagArray = i1381[5]
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1382 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1383 = data
  var i1385 = i1383[0]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1385[i + 0]) );
  }
  i1382.files = i1384
  i1382.componentToPrefabIds = i1383[1]
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1389 = data
  i1388.path = i1389[0]
  request.r(i1389[1], i1389[2], 0, i1388, 'unityObject')
  return i1388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1391 = data
  var i1393 = i1391[0]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1393[i + 0]) );
  }
  i1390.scriptsExecutionOrder = i1392
  var i1395 = i1391[1]
  var i1394 = []
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1395[i + 0]) );
  }
  i1390.sortingLayers = i1394
  var i1397 = i1391[2]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1397[i + 0]) );
  }
  i1390.cullingLayers = i1396
  i1390.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1391[3], i1390.timeSettings)
  i1390.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1391[4], i1390.physicsSettings)
  i1390.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1391[5], i1390.physics2DSettings)
  i1390.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1391[6], i1390.qualitySettings)
  i1390.enableRealtimeShadows = !!i1391[7]
  i1390.enableAutoInstancing = !!i1391[8]
  i1390.enableStaticBatching = !!i1391[9]
  i1390.enableDynamicBatching = !!i1391[10]
  i1390.usePreservativeDynamicBatching = !!i1391[11]
  i1390.lightmapEncodingQuality = i1391[12]
  i1390.desiredColorSpace = i1391[13]
  var i1399 = i1391[14]
  var i1398 = []
  for(var i = 0; i < i1399.length; i += 1) {
    i1398.push( i1399[i + 0] );
  }
  i1390.allTags = i1398
  return i1390
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1403 = data
  i1402.name = i1403[0]
  i1402.value = i1403[1]
  return i1402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1407 = data
  i1406.id = i1407[0]
  i1406.name = i1407[1]
  i1406.value = i1407[2]
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1410 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1411 = data
  i1410.id = i1411[0]
  i1410.name = i1411[1]
  return i1410
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1413 = data
  i1412.fixedDeltaTime = i1413[0]
  i1412.maximumDeltaTime = i1413[1]
  i1412.timeScale = i1413[2]
  i1412.maximumParticleTimestep = i1413[3]
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1415 = data
  i1414.gravity = new pc.Vec3( i1415[0], i1415[1], i1415[2] )
  i1414.defaultSolverIterations = i1415[3]
  i1414.bounceThreshold = i1415[4]
  i1414.autoSyncTransforms = !!i1415[5]
  i1414.autoSimulation = !!i1415[6]
  var i1417 = i1415[7]
  var i1416 = []
  for(var i = 0; i < i1417.length; i += 1) {
    i1416.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1417[i + 0]) );
  }
  i1414.collisionMatrix = i1416
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1421 = data
  i1420.enabled = !!i1421[0]
  i1420.layerId = i1421[1]
  i1420.otherLayerId = i1421[2]
  return i1420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1423 = data
  request.r(i1423[0], i1423[1], 0, i1422, 'material')
  i1422.gravity = new pc.Vec2( i1423[2], i1423[3] )
  i1422.positionIterations = i1423[4]
  i1422.velocityIterations = i1423[5]
  i1422.velocityThreshold = i1423[6]
  i1422.maxLinearCorrection = i1423[7]
  i1422.maxAngularCorrection = i1423[8]
  i1422.maxTranslationSpeed = i1423[9]
  i1422.maxRotationSpeed = i1423[10]
  i1422.baumgarteScale = i1423[11]
  i1422.baumgarteTOIScale = i1423[12]
  i1422.timeToSleep = i1423[13]
  i1422.linearSleepTolerance = i1423[14]
  i1422.angularSleepTolerance = i1423[15]
  i1422.defaultContactOffset = i1423[16]
  i1422.autoSimulation = !!i1423[17]
  i1422.queriesHitTriggers = !!i1423[18]
  i1422.queriesStartInColliders = !!i1423[19]
  i1422.callbacksOnDisable = !!i1423[20]
  i1422.reuseCollisionCallbacks = !!i1423[21]
  i1422.autoSyncTransforms = !!i1423[22]
  var i1425 = i1423[23]
  var i1424 = []
  for(var i = 0; i < i1425.length; i += 1) {
    i1424.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1425[i + 0]) );
  }
  i1422.collisionMatrix = i1424
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1429 = data
  i1428.enabled = !!i1429[0]
  i1428.layerId = i1429[1]
  i1428.otherLayerId = i1429[2]
  return i1428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1431 = data
  var i1433 = i1431[0]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1433[i + 0]) );
  }
  i1430.qualityLevels = i1432
  var i1435 = i1431[1]
  var i1434 = []
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.push( i1435[i + 0] );
  }
  i1430.names = i1434
  i1430.shadows = i1431[2]
  i1430.anisotropicFiltering = i1431[3]
  i1430.antiAliasing = i1431[4]
  i1430.lodBias = i1431[5]
  i1430.shadowCascades = i1431[6]
  i1430.shadowDistance = i1431[7]
  i1430.shadowmaskMode = i1431[8]
  i1430.shadowProjection = i1431[9]
  i1430.shadowResolution = i1431[10]
  i1430.softParticles = !!i1431[11]
  i1430.softVegetation = !!i1431[12]
  i1430.activeColorSpace = i1431[13]
  i1430.desiredColorSpace = i1431[14]
  i1430.masterTextureLimit = i1431[15]
  i1430.maxQueuedFrames = i1431[16]
  i1430.particleRaycastBudget = i1431[17]
  i1430.pixelLightCount = i1431[18]
  i1430.realtimeReflectionProbes = !!i1431[19]
  i1430.shadowCascade2Split = i1431[20]
  i1430.shadowCascade4Split = new pc.Vec3( i1431[21], i1431[22], i1431[23] )
  i1430.streamingMipmapsActive = !!i1431[24]
  i1430.vSyncCount = i1431[25]
  i1430.asyncUploadBufferSize = i1431[26]
  i1430.asyncUploadTimeSlice = i1431[27]
  i1430.billboardsFaceCameraPosition = !!i1431[28]
  i1430.shadowNearPlaneOffset = i1431[29]
  i1430.streamingMipmapsMemoryBudget = i1431[30]
  i1430.maximumLODLevel = i1431[31]
  i1430.streamingMipmapsAddAllCameras = !!i1431[32]
  i1430.streamingMipmapsMaxLevelReduction = i1431[33]
  i1430.streamingMipmapsRenderersPerFrame = i1431[34]
  i1430.resolutionScalingFixedDPIFactor = i1431[35]
  i1430.streamingMipmapsMaxFileIORequests = i1431[36]
  i1430.currentQualityLevel = i1431[37]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1441 = data
  i1440.weight = i1441[0]
  i1440.vertices = i1441[1]
  i1440.normals = i1441[2]
  i1440.tangents = i1441[3]
  return i1440
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1442 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1443 = data
  i1442.xPlacement = i1443[0]
  i1442.yPlacement = i1443[1]
  i1442.xAdvance = i1443[2]
  i1442.yAdvance = i1443[3]
  return i1442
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

Deserializers.creativeName = "C1_2611_TamNTM_SBFM_V10_HoaiTT";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "4217";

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

Deserializers.buildID = "1093ec5c-34ca-4473-9a95-d7701d2bfc05";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

