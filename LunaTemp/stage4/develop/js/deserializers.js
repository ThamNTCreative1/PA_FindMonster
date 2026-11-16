var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i728 = root || request.c( 'UnityEngine.JointSpring' )
  var i729 = data
  i728.spring = i729[0]
  i728.damper = i729[1]
  i728.targetPosition = i729[2]
  return i728
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.JointMotor' )
  var i731 = data
  i730.m_TargetVelocity = i731[0]
  i730.m_Force = i731[1]
  i730.m_FreeSpin = i731[2]
  return i730
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.JointLimits' )
  var i733 = data
  i732.m_Min = i733[0]
  i732.m_Max = i733[1]
  i732.m_Bounciness = i733[2]
  i732.m_BounceMinVelocity = i733[3]
  i732.m_ContactDistance = i733[4]
  i732.minBounce = i733[5]
  i732.maxBounce = i733[6]
  return i732
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.JointDrive' )
  var i735 = data
  i734.m_PositionSpring = i735[0]
  i734.m_PositionDamper = i735[1]
  i734.m_MaximumForce = i735[2]
  i734.m_UseAcceleration = i735[3]
  return i734
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i737 = data
  i736.m_Spring = i737[0]
  i736.m_Damper = i737[1]
  return i736
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i739 = data
  i738.m_Limit = i739[0]
  i738.m_Bounciness = i739[1]
  i738.m_ContactDistance = i739[2]
  return i738
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i741 = data
  i740.m_ExtremumSlip = i741[0]
  i740.m_ExtremumValue = i741[1]
  i740.m_AsymptoteSlip = i741[2]
  i740.m_AsymptoteValue = i741[3]
  i740.m_Stiffness = i741[4]
  return i740
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i743 = data
  i742.m_LowerAngle = i743[0]
  i742.m_UpperAngle = i743[1]
  return i742
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i745 = data
  i744.m_MotorSpeed = i745[0]
  i744.m_MaximumMotorTorque = i745[1]
  return i744
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i747 = data
  i746.m_DampingRatio = i747[0]
  i746.m_Frequency = i747[1]
  i746.m_Angle = i747[2]
  return i746
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i749 = data
  i748.m_LowerTranslation = i749[0]
  i748.m_UpperTranslation = i749[1]
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i751 = data
  i750.position = new pc.Vec3( i751[0], i751[1], i751[2] )
  i750.scale = new pc.Vec3( i751[3], i751[4], i751[5] )
  i750.rotation = new pc.Quat(i751[6], i751[7], i751[8], i751[9])
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i753 = data
  request.r(i753[0], i753[1], 0, i752, 'additionalVertexStreams')
  i752.enabled = !!i753[2]
  request.r(i753[3], i753[4], 0, i752, 'sharedMaterial')
  var i755 = i753[5]
  var i754 = []
  for(var i = 0; i < i755.length; i += 2) {
  request.r(i755[i + 0], i755[i + 1], 2, i754, '')
  }
  i752.sharedMaterials = i754
  i752.receiveShadows = !!i753[6]
  i752.shadowCastingMode = i753[7]
  i752.sortingLayerID = i753[8]
  i752.sortingOrder = i753[9]
  i752.lightmapIndex = i753[10]
  i752.lightmapSceneIndex = i753[11]
  i752.lightmapScaleOffset = new pc.Vec4( i753[12], i753[13], i753[14], i753[15] )
  i752.lightProbeUsage = i753[16]
  i752.reflectionProbeUsage = i753[17]
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i759 = data
  request.r(i759[0], i759[1], 0, i758, 'sharedMesh')
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i761 = data
  request.r(i761[0], i761[1], 0, i760, 'sharedMesh')
  i760.convex = !!i761[2]
  i760.enabled = !!i761[3]
  i760.isTrigger = !!i761[4]
  request.r(i761[5], i761[6], 0, i760, 'material')
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i763 = data
  i762.name = i763[0]
  i762.tagId = i763[1]
  i762.enabled = !!i763[2]
  i762.isStatic = !!i763[3]
  i762.layer = i763[4]
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i765 = data
  i764.center = new pc.Vec3( i765[0], i765[1], i765[2] )
  i764.size = new pc.Vec3( i765[3], i765[4], i765[5] )
  i764.enabled = !!i765[6]
  i764.isTrigger = !!i765[7]
  request.r(i765[8], i765[9], 0, i764, 'material')
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i767 = data
  i766.type = i767[0]
  i766.color = new pc.Color(i767[1], i767[2], i767[3], i767[4])
  i766.cullingMask = i767[5]
  i766.intensity = i767[6]
  i766.range = i767[7]
  i766.spotAngle = i767[8]
  i766.shadows = i767[9]
  i766.shadowNormalBias = i767[10]
  i766.shadowBias = i767[11]
  i766.shadowStrength = i767[12]
  i766.shadowResolution = i767[13]
  i766.lightmapBakeType = i767[14]
  i766.renderMode = i767[15]
  request.r(i767[16], i767[17], 0, i766, 'cookie')
  i766.cookieSize = i767[18]
  i766.shadowNearPlane = i767[19]
  i766.occlusionMaskChannel = i767[20]
  i766.isBaked = !!i767[21]
  i766.mixedLightingMode = i767[22]
  i766.enabled = !!i767[23]
  return i766
}

Deserializers["SolidBox"] = function (request, data, root) {
  var i768 = root || request.c( 'SolidBox' )
  var i769 = data
  i768.liftOntoTop = i769[0]
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i770 = root || new pc.UnityMaterial()
  var i771 = data
  i770.name = i771[0]
  request.r(i771[1], i771[2], 0, i770, 'shader')
  i770.renderQueue = i771[3]
  i770.enableInstancing = !!i771[4]
  var i773 = i771[5]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i773[i + 0]) );
  }
  i770.floatParameters = i772
  var i775 = i771[6]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i775[i + 0]) );
  }
  i770.colorParameters = i774
  var i777 = i771[7]
  var i776 = []
  for(var i = 0; i < i777.length; i += 1) {
    i776.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i777[i + 0]) );
  }
  i770.vectorParameters = i776
  var i779 = i771[8]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i779[i + 0]) );
  }
  i770.textureParameters = i778
  var i781 = i771[9]
  var i780 = []
  for(var i = 0; i < i781.length; i += 1) {
    i780.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i781[i + 0]) );
  }
  i770.materialFlags = i780
  return i770
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i785 = data
  i784.name = i785[0]
  i784.value = i785[1]
  return i784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i788 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i789 = data
  i788.name = i789[0]
  i788.value = new pc.Color(i789[1], i789[2], i789[3], i789[4])
  return i788
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i793 = data
  i792.name = i793[0]
  i792.value = new pc.Vec4( i793[1], i793[2], i793[3], i793[4] )
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i796 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i797 = data
  i796.name = i797[0]
  request.r(i797[1], i797[2], 0, i796, 'value')
  return i796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i801 = data
  i800.name = i801[0]
  i800.enabled = !!i801[1]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i803 = data
  i802.name = i803[0]
  i802.width = i803[1]
  i802.height = i803[2]
  i802.mipmapCount = i803[3]
  i802.anisoLevel = i803[4]
  i802.filterMode = i803[5]
  i802.hdr = !!i803[6]
  i802.format = i803[7]
  i802.wrapMode = i803[8]
  i802.alphaIsTransparency = !!i803[9]
  i802.alphaSource = i803[10]
  i802.graphicsFormat = i803[11]
  i802.sRGBTexture = !!i803[12]
  i802.desiredColorSpace = i803[13]
  i802.wrapU = i803[14]
  i802.wrapV = i803[15]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i805 = data
  i804.name = i805[0]
  i804.halfPrecision = !!i805[1]
  i804.useSimplification = !!i805[2]
  i804.useUInt32IndexFormat = !!i805[3]
  i804.vertexCount = i805[4]
  i804.aabb = i805[5]
  var i807 = i805[6]
  var i806 = []
  for(var i = 0; i < i807.length; i += 1) {
    i806.push( !!i807[i + 0] );
  }
  i804.streams = i806
  i804.vertices = i805[7]
  var i809 = i805[8]
  var i808 = []
  for(var i = 0; i < i809.length; i += 1) {
    i808.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i809[i + 0]) );
  }
  i804.subMeshes = i808
  var i811 = i805[9]
  var i810 = []
  for(var i = 0; i < i811.length; i += 16) {
    i810.push( new pc.Mat4().setData(i811[i + 0], i811[i + 1], i811[i + 2], i811[i + 3],  i811[i + 4], i811[i + 5], i811[i + 6], i811[i + 7],  i811[i + 8], i811[i + 9], i811[i + 10], i811[i + 11],  i811[i + 12], i811[i + 13], i811[i + 14], i811[i + 15]) );
  }
  i804.bindposes = i810
  var i813 = i805[10]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i813[i + 0]) );
  }
  i804.blendShapes = i812
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i819 = data
  i818.triangles = i819[0]
  return i818
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i825 = data
  i824.name = i825[0]
  var i827 = i825[1]
  var i826 = []
  for(var i = 0; i < i827.length; i += 1) {
    i826.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i827[i + 0]) );
  }
  i824.frames = i826
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i829 = data
  i828.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i829[0], i828.main)
  i828.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i829[1], i828.colorBySpeed)
  i828.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i829[2], i828.colorOverLifetime)
  i828.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i829[3], i828.emission)
  i828.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i829[4], i828.rotationBySpeed)
  i828.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i829[5], i828.rotationOverLifetime)
  i828.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i829[6], i828.shape)
  i828.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i829[7], i828.sizeBySpeed)
  i828.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i829[8], i828.sizeOverLifetime)
  i828.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i829[9], i828.textureSheetAnimation)
  i828.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i829[10], i828.velocityOverLifetime)
  i828.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i829[11], i828.noise)
  i828.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i829[12], i828.inheritVelocity)
  i828.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i829[13], i828.forceOverLifetime)
  i828.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i829[14], i828.limitVelocityOverLifetime)
  i828.useAutoRandomSeed = !!i829[15]
  i828.randomSeed = i829[16]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i830 = root || new pc.ParticleSystemMain()
  var i831 = data
  i830.duration = i831[0]
  i830.loop = !!i831[1]
  i830.prewarm = !!i831[2]
  i830.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[3], i830.startDelay)
  i830.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[4], i830.startLifetime)
  i830.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[5], i830.startSpeed)
  i830.startSize3D = !!i831[6]
  i830.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[7], i830.startSizeX)
  i830.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[8], i830.startSizeY)
  i830.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[9], i830.startSizeZ)
  i830.startRotation3D = !!i831[10]
  i830.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[11], i830.startRotationX)
  i830.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[12], i830.startRotationY)
  i830.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[13], i830.startRotationZ)
  i830.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i831[14], i830.startColor)
  i830.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i831[15], i830.gravityModifier)
  i830.simulationSpace = i831[16]
  request.r(i831[17], i831[18], 0, i830, 'customSimulationSpace')
  i830.simulationSpeed = i831[19]
  i830.useUnscaledTime = !!i831[20]
  i830.scalingMode = i831[21]
  i830.playOnAwake = !!i831[22]
  i830.maxParticles = i831[23]
  i830.emitterVelocityMode = i831[24]
  i830.stopAction = i831[25]
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i832 = root || new pc.MinMaxCurve()
  var i833 = data
  i832.mode = i833[0]
  i832.curveMin = new pc.AnimationCurve( { keys_flow: i833[1] } )
  i832.curveMax = new pc.AnimationCurve( { keys_flow: i833[2] } )
  i832.curveMultiplier = i833[3]
  i832.constantMin = i833[4]
  i832.constantMax = i833[5]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i834 = root || new pc.MinMaxGradient()
  var i835 = data
  i834.mode = i835[0]
  i834.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i835[1], i834.gradientMin)
  i834.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i835[2], i834.gradientMax)
  i834.colorMin = new pc.Color(i835[3], i835[4], i835[5], i835[6])
  i834.colorMax = new pc.Color(i835[7], i835[8], i835[9], i835[10])
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i837 = data
  i836.mode = i837[0]
  var i839 = i837[1]
  var i838 = []
  for(var i = 0; i < i839.length; i += 1) {
    i838.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i839[i + 0]) );
  }
  i836.colorKeys = i838
  var i841 = i837[2]
  var i840 = []
  for(var i = 0; i < i841.length; i += 1) {
    i840.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i841[i + 0]) );
  }
  i836.alphaKeys = i840
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i842 = root || new pc.ParticleSystemColorBySpeed()
  var i843 = data
  i842.enabled = !!i843[0]
  i842.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i843[1], i842.color)
  i842.range = new pc.Vec2( i843[2], i843[3] )
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i847 = data
  i846.color = new pc.Color(i847[0], i847[1], i847[2], i847[3])
  i846.time = i847[4]
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i851 = data
  i850.alpha = i851[0]
  i850.time = i851[1]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i852 = root || new pc.ParticleSystemColorOverLifetime()
  var i853 = data
  i852.enabled = !!i853[0]
  i852.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i853[1], i852.color)
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i854 = root || new pc.ParticleSystemEmitter()
  var i855 = data
  i854.enabled = !!i855[0]
  i854.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[1], i854.rateOverTime)
  i854.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i855[2], i854.rateOverDistance)
  var i857 = i855[3]
  var i856 = []
  for(var i = 0; i < i857.length; i += 1) {
    i856.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i857[i + 0]) );
  }
  i854.bursts = i856
  return i854
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i860 = root || new pc.ParticleSystemBurst()
  var i861 = data
  i860.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[0], i860.count)
  i860.cycleCount = i861[1]
  i860.minCount = i861[2]
  i860.maxCount = i861[3]
  i860.repeatInterval = i861[4]
  i860.time = i861[5]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i862 = root || new pc.ParticleSystemRotationBySpeed()
  var i863 = data
  i862.enabled = !!i863[0]
  i862.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[1], i862.x)
  i862.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[2], i862.y)
  i862.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[3], i862.z)
  i862.separateAxes = !!i863[4]
  i862.range = new pc.Vec2( i863[5], i863[6] )
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i864 = root || new pc.ParticleSystemRotationOverLifetime()
  var i865 = data
  i864.enabled = !!i865[0]
  i864.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[1], i864.x)
  i864.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[2], i864.y)
  i864.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[3], i864.z)
  i864.separateAxes = !!i865[4]
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i866 = root || new pc.ParticleSystemShape()
  var i867 = data
  i866.enabled = !!i867[0]
  i866.shapeType = i867[1]
  i866.randomDirectionAmount = i867[2]
  i866.sphericalDirectionAmount = i867[3]
  i866.randomPositionAmount = i867[4]
  i866.alignToDirection = !!i867[5]
  i866.radius = i867[6]
  i866.radiusMode = i867[7]
  i866.radiusSpread = i867[8]
  i866.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[9], i866.radiusSpeed)
  i866.radiusThickness = i867[10]
  i866.angle = i867[11]
  i866.length = i867[12]
  i866.boxThickness = new pc.Vec3( i867[13], i867[14], i867[15] )
  i866.meshShapeType = i867[16]
  request.r(i867[17], i867[18], 0, i866, 'mesh')
  request.r(i867[19], i867[20], 0, i866, 'meshRenderer')
  request.r(i867[21], i867[22], 0, i866, 'skinnedMeshRenderer')
  i866.useMeshMaterialIndex = !!i867[23]
  i866.meshMaterialIndex = i867[24]
  i866.useMeshColors = !!i867[25]
  i866.normalOffset = i867[26]
  i866.arc = i867[27]
  i866.arcMode = i867[28]
  i866.arcSpread = i867[29]
  i866.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[30], i866.arcSpeed)
  i866.donutRadius = i867[31]
  i866.position = new pc.Vec3( i867[32], i867[33], i867[34] )
  i866.rotation = new pc.Vec3( i867[35], i867[36], i867[37] )
  i866.scale = new pc.Vec3( i867[38], i867[39], i867[40] )
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i868 = root || new pc.ParticleSystemSizeBySpeed()
  var i869 = data
  i868.enabled = !!i869[0]
  i868.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[1], i868.x)
  i868.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[2], i868.y)
  i868.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[3], i868.z)
  i868.separateAxes = !!i869[4]
  i868.range = new pc.Vec2( i869[5], i869[6] )
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i870 = root || new pc.ParticleSystemSizeOverLifetime()
  var i871 = data
  i870.enabled = !!i871[0]
  i870.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[1], i870.x)
  i870.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[2], i870.y)
  i870.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[3], i870.z)
  i870.separateAxes = !!i871[4]
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i872 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i873 = data
  i872.enabled = !!i873[0]
  i872.mode = i873[1]
  i872.animation = i873[2]
  i872.numTilesX = i873[3]
  i872.numTilesY = i873[4]
  i872.useRandomRow = !!i873[5]
  i872.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[6], i872.frameOverTime)
  i872.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i873[7], i872.startFrame)
  i872.cycleCount = i873[8]
  i872.rowIndex = i873[9]
  i872.flipU = i873[10]
  i872.flipV = i873[11]
  i872.spriteCount = i873[12]
  var i875 = i873[13]
  var i874 = []
  for(var i = 0; i < i875.length; i += 2) {
  request.r(i875[i + 0], i875[i + 1], 2, i874, '')
  }
  i872.sprites = i874
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i878 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i879 = data
  i878.enabled = !!i879[0]
  i878.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[1], i878.x)
  i878.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[2], i878.y)
  i878.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[3], i878.z)
  i878.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[4], i878.radial)
  i878.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[5], i878.speedModifier)
  i878.space = i879[6]
  i878.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[7], i878.orbitalX)
  i878.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[8], i878.orbitalY)
  i878.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[9], i878.orbitalZ)
  i878.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[10], i878.orbitalOffsetX)
  i878.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[11], i878.orbitalOffsetY)
  i878.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[12], i878.orbitalOffsetZ)
  return i878
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i880 = root || new pc.ParticleSystemNoise()
  var i881 = data
  i880.enabled = !!i881[0]
  i880.separateAxes = !!i881[1]
  i880.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[2], i880.strengthX)
  i880.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[3], i880.strengthY)
  i880.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[4], i880.strengthZ)
  i880.frequency = i881[5]
  i880.damping = !!i881[6]
  i880.octaveCount = i881[7]
  i880.octaveMultiplier = i881[8]
  i880.octaveScale = i881[9]
  i880.quality = i881[10]
  i880.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[11], i880.scrollSpeed)
  i880.scrollSpeedMultiplier = i881[12]
  i880.remapEnabled = !!i881[13]
  i880.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[14], i880.remapX)
  i880.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[15], i880.remapY)
  i880.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[16], i880.remapZ)
  i880.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[17], i880.positionAmount)
  i880.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[18], i880.rotationAmount)
  i880.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[19], i880.sizeAmount)
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i882 = root || new pc.ParticleSystemInheritVelocity()
  var i883 = data
  i882.enabled = !!i883[0]
  i882.mode = i883[1]
  i882.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[2], i882.curve)
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i884 = root || new pc.ParticleSystemForceOverLifetime()
  var i885 = data
  i884.enabled = !!i885[0]
  i884.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[1], i884.x)
  i884.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[2], i884.y)
  i884.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[3], i884.z)
  i884.space = i885[4]
  i884.randomized = !!i885[5]
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i886 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i887 = data
  i886.enabled = !!i887[0]
  i886.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[1], i886.limit)
  i886.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[2], i886.limitX)
  i886.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[3], i886.limitY)
  i886.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[4], i886.limitZ)
  i886.dampen = i887[5]
  i886.separateAxes = !!i887[6]
  i886.space = i887[7]
  i886.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i887[8], i886.drag)
  i886.multiplyDragByParticleSize = !!i887[9]
  i886.multiplyDragByParticleVelocity = !!i887[10]
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i888 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i889 = data
  request.r(i889[0], i889[1], 0, i888, 'mesh')
  i888.meshCount = i889[2]
  i888.activeVertexStreamsCount = i889[3]
  i888.alignment = i889[4]
  i888.renderMode = i889[5]
  i888.sortMode = i889[6]
  i888.lengthScale = i889[7]
  i888.velocityScale = i889[8]
  i888.cameraVelocityScale = i889[9]
  i888.normalDirection = i889[10]
  i888.sortingFudge = i889[11]
  i888.minParticleSize = i889[12]
  i888.maxParticleSize = i889[13]
  i888.pivot = new pc.Vec3( i889[14], i889[15], i889[16] )
  request.r(i889[17], i889[18], 0, i888, 'trailMaterial')
  i888.applyActiveColorSpace = !!i889[19]
  i888.enabled = !!i889[20]
  request.r(i889[21], i889[22], 0, i888, 'sharedMaterial')
  var i891 = i889[23]
  var i890 = []
  for(var i = 0; i < i891.length; i += 2) {
  request.r(i891[i + 0], i891[i + 1], 2, i890, '')
  }
  i888.sharedMaterials = i890
  i888.receiveShadows = !!i889[24]
  i888.shadowCastingMode = i889[25]
  i888.sortingLayerID = i889[26]
  i888.sortingOrder = i889[27]
  i888.lightmapIndex = i889[28]
  i888.lightmapSceneIndex = i889[29]
  i888.lightmapScaleOffset = new pc.Vec4( i889[30], i889[31], i889[32], i889[33] )
  i888.lightProbeUsage = i889[34]
  i888.reflectionProbeUsage = i889[35]
  return i888
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i892 = root || request.c( 'FindMonsterManager' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'database')
  var i895 = i893[2]
  var i894 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i895.length; i += 2) {
  request.r(i895[i + 0], i895[i + 1], 1, i894, '')
  }
  i892.listRespawn = i894
  request.r(i893[3], i893[4], 0, i892, 'playerTransform')
  request.r(i893[5], i893[6], 0, i892, 'targetTutorial')
  request.r(i893[7], i893[8], 0, i892, 'arrowTut')
  var i897 = i893[9]
  var i896 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i897.length; i += 2) {
  request.r(i897[i + 0], i897[i + 1], 1, i896, '')
  }
  i892.monsters = i896
  i892.playerTouchSize = new pc.Vec3( i893[10], i893[11], i893[12] )
  request.r(i893[13], i893[14], 0, i892, 'hiddenMonsterPanel')
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i903 = data
  i902.textureMode = i903[0]
  i902.alignment = i903[1]
  i902.widthCurve = new pc.AnimationCurve( { keys_flow: i903[2] } )
  i902.colorGradient = i903[3] ? new pc.ColorGradient(i903[3][0], i903[3][1], i903[3][2]) : null
  var i905 = i903[4]
  var i904 = []
  for(var i = 0; i < i905.length; i += 3) {
    i904.push( new pc.Vec3( i905[i + 0], i905[i + 1], i905[i + 2] ) );
  }
  i902.positions = i904
  i902.positionCount = i903[5]
  i902.widthMultiplier = i903[6]
  i902.startWidth = i903[7]
  i902.endWidth = i903[8]
  i902.numCornerVertices = i903[9]
  i902.numCapVertices = i903[10]
  i902.useWorldSpace = !!i903[11]
  i902.loop = !!i903[12]
  i902.startColor = new pc.Color(i903[13], i903[14], i903[15], i903[16])
  i902.endColor = new pc.Color(i903[17], i903[18], i903[19], i903[20])
  i902.generateLightingData = !!i903[21]
  i902.enabled = !!i903[22]
  request.r(i903[23], i903[24], 0, i902, 'sharedMaterial')
  var i907 = i903[25]
  var i906 = []
  for(var i = 0; i < i907.length; i += 2) {
  request.r(i907[i + 0], i907[i + 1], 2, i906, '')
  }
  i902.sharedMaterials = i906
  i902.receiveShadows = !!i903[26]
  i902.shadowCastingMode = i903[27]
  i902.sortingLayerID = i903[28]
  i902.sortingOrder = i903[29]
  i902.lightmapIndex = i903[30]
  i902.lightmapSceneIndex = i903[31]
  i902.lightmapScaleOffset = new pc.Vec4( i903[32], i903[33], i903[34], i903[35] )
  i902.lightProbeUsage = i903[36]
  i902.reflectionProbeUsage = i903[37]
  return i902
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i910 = root || request.c( 'TurtorialArrow' )
  var i911 = data
  request.r(i911[0], i911[1], 0, i910, 'lineRenderer')
  i910.offset = new pc.Vec3( i911[2], i911[3], i911[4] )
  i910.planetSegments = i911[5]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i912 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i913 = data
  request.r(i913[0], i913[1], 0, i912, 'animatorController')
  request.r(i913[2], i913[3], 0, i912, 'avatar')
  i912.updateMode = i913[4]
  i912.hasTransformHierarchy = !!i913[5]
  i912.applyRootMotion = !!i913[6]
  var i915 = i913[7]
  var i914 = []
  for(var i = 0; i < i915.length; i += 2) {
  request.r(i915[i + 0], i915[i + 1], 2, i914, '')
  }
  i912.humanBones = i914
  i912.enabled = !!i913[8]
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i919 = data
  request.r(i919[0], i919[1], 0, i918, 'clip')
  request.r(i919[2], i919[3], 0, i918, 'outputAudioMixerGroup')
  i918.playOnAwake = !!i919[4]
  i918.loop = !!i919[5]
  i918.time = i919[6]
  i918.volume = i919[7]
  i918.pitch = i919[8]
  i918.enabled = !!i919[9]
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i921 = data
  i920.color = new pc.Color(i921[0], i921[1], i921[2], i921[3])
  request.r(i921[4], i921[5], 0, i920, 'sprite')
  i920.flipX = !!i921[6]
  i920.flipY = !!i921[7]
  i920.drawMode = i921[8]
  i920.size = new pc.Vec2( i921[9], i921[10] )
  i920.tileMode = i921[11]
  i920.adaptiveModeThreshold = i921[12]
  i920.maskInteraction = i921[13]
  i920.spriteSortPoint = i921[14]
  i920.enabled = !!i921[15]
  request.r(i921[16], i921[17], 0, i920, 'sharedMaterial')
  var i923 = i921[18]
  var i922 = []
  for(var i = 0; i < i923.length; i += 2) {
  request.r(i923[i + 0], i923[i + 1], 2, i922, '')
  }
  i920.sharedMaterials = i922
  i920.receiveShadows = !!i921[19]
  i920.shadowCastingMode = i921[20]
  i920.sortingLayerID = i921[21]
  i920.sortingOrder = i921[22]
  i920.lightmapIndex = i921[23]
  i920.lightmapSceneIndex = i921[24]
  i920.lightmapScaleOffset = new pc.Vec4( i921[25], i921[26], i921[27], i921[28] )
  i920.lightProbeUsage = i921[29]
  i920.reflectionProbeUsage = i921[30]
  return i920
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i925 = data
  i924.pivot = new pc.Vec2( i925[0], i925[1] )
  i924.anchorMin = new pc.Vec2( i925[2], i925[3] )
  i924.anchorMax = new pc.Vec2( i925[4], i925[5] )
  i924.sizeDelta = new pc.Vec2( i925[6], i925[7] )
  i924.anchoredPosition3D = new pc.Vec3( i925[8], i925[9], i925[10] )
  i924.rotation = new pc.Quat(i925[11], i925[12], i925[13], i925[14])
  i924.scale = new pc.Vec3( i925[15], i925[16], i925[17] )
  return i924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i927 = data
  i926.planeDistance = i927[0]
  i926.referencePixelsPerUnit = i927[1]
  i926.isFallbackOverlay = !!i927[2]
  i926.renderMode = i927[3]
  i926.renderOrder = i927[4]
  i926.sortingLayerName = i927[5]
  i926.sortingOrder = i927[6]
  i926.scaleFactor = i927[7]
  request.r(i927[8], i927[9], 0, i926, 'worldCamera')
  i926.overrideSorting = !!i927[10]
  i926.pixelPerfect = !!i927[11]
  i926.targetDisplay = i927[12]
  i926.overridePixelPerfect = !!i927[13]
  i926.enabled = !!i927[14]
  return i926
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i928 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i929 = data
  i928.m_UiScaleMode = i929[0]
  i928.m_ReferencePixelsPerUnit = i929[1]
  i928.m_ScaleFactor = i929[2]
  i928.m_ReferenceResolution = new pc.Vec2( i929[3], i929[4] )
  i928.m_ScreenMatchMode = i929[5]
  i928.m_MatchWidthOrHeight = i929[6]
  i928.m_PhysicalUnit = i929[7]
  i928.m_FallbackScreenDPI = i929[8]
  i928.m_DefaultSpriteDPI = i929[9]
  i928.m_DynamicPixelsPerUnit = i929[10]
  i928.m_PresetInfoIsWorld = !!i929[11]
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i931 = data
  i930.m_Alpha = i931[0]
  i930.m_Interactable = !!i931[1]
  i930.m_BlocksRaycasts = !!i931[2]
  i930.m_IgnoreParentGroups = !!i931[3]
  i930.enabled = !!i931[4]
  return i930
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i932 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i933 = data
  i932.m_IgnoreReversedGraphics = !!i933[0]
  i932.m_BlockingObjects = i933[1]
  i932.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i933[2] )
  return i932
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i934 = root || request.c( 'HiddenMonsterPanel' )
  var i935 = data
  request.r(i935[0], i935[1], 0, i934, 'icon')
  i934.openSound = request.d('FMAudio', i935[2], i934.openSound)
  request.r(i935[3], i935[4], 0, i934, 'popRoot')
  i934.popDuration = i935[5]
  return i934
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i936 = root || request.c( 'FMAudio' )
  var i937 = data
  request.r(i937[0], i937[1], 0, i936, 'clip')
  i936.channel = i937[2]
  i936.volume = i937[3]
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i939 = data
  i938.cullTransparentMesh = !!i939[0]
  return i938
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.UI.Image' )
  var i941 = data
  request.r(i941[0], i941[1], 0, i940, 'm_Sprite')
  i940.m_Type = i941[2]
  i940.m_PreserveAspect = !!i941[3]
  i940.m_FillCenter = !!i941[4]
  i940.m_FillMethod = i941[5]
  i940.m_FillAmount = i941[6]
  i940.m_FillClockwise = !!i941[7]
  i940.m_FillOrigin = i941[8]
  i940.m_UseSpriteMesh = !!i941[9]
  i940.m_PixelsPerUnitMultiplier = i941[10]
  request.r(i941[11], i941[12], 0, i940, 'm_Material')
  i940.m_Maskable = !!i941[13]
  i940.m_Color = new pc.Color(i941[14], i941[15], i941[16], i941[17])
  i940.m_RaycastTarget = !!i941[18]
  i940.m_RaycastPadding = new pc.Vec4( i941[19], i941[20], i941[21], i941[22] )
  return i940
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i942 = root || request.c( 'ScaleYoyo' )
  var i943 = data
  i942.delay = i943[0]
  i942.duration = i943[1]
  i942.easeType = i943[2]
  i942.loops = i943[3]
  i942.loopType = i943[4]
  i942.animationType = i943[5]
  i942.endValueV3 = new pc.Vec3( i943[6], i943[7], i943[8] )
  i942.isRelative = !!i943[9]
  i942.autoPlay = !!i943[10]
  return i942
}

Deserializers["GameButton"] = function (request, data, root) {
  var i944 = root || request.c( 'GameButton' )
  var i945 = data
  request.r(i945[0], i945[1], 0, i944, 'background')
  request.r(i945[2], i945[3], 0, i944, 'icon')
  request.r(i945[4], i945[5], 0, i944, 'title')
  i944.scale = new pc.Vec3( i945[6], i945[7], i945[8] )
  i944.pressAudio = request.d('FMAudio', i945[9], i944.pressAudio)
  i944.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i945[10], i944.m_OnClick)
  i944.m_Navigation = request.d('UnityEngine.UI.Navigation', i945[11], i944.m_Navigation)
  i944.m_Transition = i945[12]
  i944.m_Colors = request.d('UnityEngine.UI.ColorBlock', i945[13], i944.m_Colors)
  i944.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i945[14], i944.m_SpriteState)
  i944.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i945[15], i944.m_AnimationTriggers)
  i944.m_Interactable = !!i945[16]
  request.r(i945[17], i945[18], 0, i944, 'm_TargetGraphic')
  return i944
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i947 = data
  i946.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i947[0], i946.m_PersistentCalls)
  return i946
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i948 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i949 = data
  var i951 = i949[0]
  var i950 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i951.length; i += 1) {
    i950.add(request.d('UnityEngine.Events.PersistentCall', i951[i + 0]));
  }
  i948.m_Calls = i950
  return i948
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i954 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i955 = data
  request.r(i955[0], i955[1], 0, i954, 'm_Target')
  i954.m_TargetAssemblyTypeName = i955[2]
  i954.m_MethodName = i955[3]
  i954.m_Mode = i955[4]
  i954.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i955[5], i954.m_Arguments)
  i954.m_CallState = i955[6]
  return i954
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i956 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i957 = data
  i956.m_Mode = i957[0]
  i956.m_WrapAround = !!i957[1]
  request.r(i957[2], i957[3], 0, i956, 'm_SelectOnUp')
  request.r(i957[4], i957[5], 0, i956, 'm_SelectOnDown')
  request.r(i957[6], i957[7], 0, i956, 'm_SelectOnLeft')
  request.r(i957[8], i957[9], 0, i956, 'm_SelectOnRight')
  return i956
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i959 = data
  i958.m_NormalColor = new pc.Color(i959[0], i959[1], i959[2], i959[3])
  i958.m_HighlightedColor = new pc.Color(i959[4], i959[5], i959[6], i959[7])
  i958.m_PressedColor = new pc.Color(i959[8], i959[9], i959[10], i959[11])
  i958.m_SelectedColor = new pc.Color(i959[12], i959[13], i959[14], i959[15])
  i958.m_DisabledColor = new pc.Color(i959[16], i959[17], i959[18], i959[19])
  i958.m_ColorMultiplier = i959[20]
  i958.m_FadeDuration = i959[21]
  return i958
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i960 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i961 = data
  request.r(i961[0], i961[1], 0, i960, 'm_HighlightedSprite')
  request.r(i961[2], i961[3], 0, i960, 'm_PressedSprite')
  request.r(i961[4], i961[5], 0, i960, 'm_SelectedSprite')
  request.r(i961[6], i961[7], 0, i960, 'm_DisabledSprite')
  return i960
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i963 = data
  i962.m_NormalTrigger = i963[0]
  i962.m_HighlightedTrigger = i963[1]
  i962.m_PressedTrigger = i963[2]
  i962.m_SelectedTrigger = i963[3]
  i962.m_DisabledTrigger = i963[4]
  return i962
}

Deserializers["HideButton"] = function (request, data, root) {
  var i964 = root || request.c( 'HideButton' )
  var i965 = data
  return i964
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i966 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i967 = data
  request.r(i967[0], i967[1], 0, i966, 'm_ObjectArgument')
  i966.m_ObjectArgumentAssemblyTypeName = i967[2]
  i966.m_IntArgument = i967[3]
  i966.m_FloatArgument = i967[4]
  i966.m_StringArgument = i967[5]
  i966.m_BoolArgument = !!i967[6]
  return i966
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i968 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i969 = data
  i968.m_hasFontAssetChanged = !!i969[0]
  request.r(i969[1], i969[2], 0, i968, 'm_baseMaterial')
  i968.m_maskOffset = new pc.Vec4( i969[3], i969[4], i969[5], i969[6] )
  i968.m_text = i969[7]
  i968.m_isRightToLeft = !!i969[8]
  request.r(i969[9], i969[10], 0, i968, 'm_fontAsset')
  request.r(i969[11], i969[12], 0, i968, 'm_sharedMaterial')
  var i971 = i969[13]
  var i970 = []
  for(var i = 0; i < i971.length; i += 2) {
  request.r(i971[i + 0], i971[i + 1], 2, i970, '')
  }
  i968.m_fontSharedMaterials = i970
  request.r(i969[14], i969[15], 0, i968, 'm_fontMaterial')
  var i973 = i969[16]
  var i972 = []
  for(var i = 0; i < i973.length; i += 2) {
  request.r(i973[i + 0], i973[i + 1], 2, i972, '')
  }
  i968.m_fontMaterials = i972
  i968.m_fontColor32 = UnityEngine.Color32.ConstructColor(i969[17], i969[18], i969[19], i969[20])
  i968.m_fontColor = new pc.Color(i969[21], i969[22], i969[23], i969[24])
  i968.m_enableVertexGradient = !!i969[25]
  i968.m_colorMode = i969[26]
  i968.m_fontColorGradient = request.d('TMPro.VertexGradient', i969[27], i968.m_fontColorGradient)
  request.r(i969[28], i969[29], 0, i968, 'm_fontColorGradientPreset')
  request.r(i969[30], i969[31], 0, i968, 'm_spriteAsset')
  i968.m_tintAllSprites = !!i969[32]
  request.r(i969[33], i969[34], 0, i968, 'm_StyleSheet')
  i968.m_TextStyleHashCode = i969[35]
  i968.m_overrideHtmlColors = !!i969[36]
  i968.m_faceColor = UnityEngine.Color32.ConstructColor(i969[37], i969[38], i969[39], i969[40])
  i968.m_fontSize = i969[41]
  i968.m_fontSizeBase = i969[42]
  i968.m_fontWeight = i969[43]
  i968.m_enableAutoSizing = !!i969[44]
  i968.m_fontSizeMin = i969[45]
  i968.m_fontSizeMax = i969[46]
  i968.m_fontStyle = i969[47]
  i968.m_HorizontalAlignment = i969[48]
  i968.m_VerticalAlignment = i969[49]
  i968.m_textAlignment = i969[50]
  i968.m_characterSpacing = i969[51]
  i968.m_characterHorizontalScale = i969[52]
  i968.m_wordSpacing = i969[53]
  i968.m_lineSpacing = i969[54]
  i968.m_lineSpacingMax = i969[55]
  i968.m_paragraphSpacing = i969[56]
  i968.m_charWidthMaxAdj = i969[57]
  i968.m_TextWrappingMode = i969[58]
  i968.m_wordWrappingRatios = i969[59]
  i968.m_overflowMode = i969[60]
  request.r(i969[61], i969[62], 0, i968, 'm_linkedTextComponent')
  request.r(i969[63], i969[64], 0, i968, 'parentLinkedComponent')
  i968.m_enableKerning = !!i969[65]
  var i975 = i969[66]
  var i974 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i975.length; i += 1) {
    i974.add(i975[i + 0]);
  }
  i968.m_ActiveFontFeatures = i974
  i968.m_enableExtraPadding = !!i969[67]
  i968.checkPaddingRequired = !!i969[68]
  i968.m_isRichText = !!i969[69]
  i968.m_parseCtrlCharacters = !!i969[70]
  i968.m_isOrthographic = !!i969[71]
  i968.m_isCullingEnabled = !!i969[72]
  i968.m_horizontalMapping = i969[73]
  i968.m_verticalMapping = i969[74]
  i968.m_uvLineOffset = i969[75]
  i968.m_geometrySortingOrder = i969[76]
  i968.m_IsTextObjectScaleStatic = !!i969[77]
  i968.m_VertexBufferAutoSizeReduction = !!i969[78]
  i968.m_useMaxVisibleDescender = !!i969[79]
  i968.m_pageToDisplay = i969[80]
  i968.m_margin = new pc.Vec4( i969[81], i969[82], i969[83], i969[84] )
  i968.m_isUsingLegacyAnimationComponent = !!i969[85]
  i968.m_isVolumetricText = !!i969[86]
  request.r(i969[87], i969[88], 0, i968, 'm_Material')
  i968.m_EmojiFallbackSupport = !!i969[89]
  i968.m_Maskable = !!i969[90]
  i968.m_Color = new pc.Color(i969[91], i969[92], i969[93], i969[94])
  i968.m_RaycastTarget = !!i969[95]
  i968.m_RaycastPadding = new pc.Vec4( i969[96], i969[97], i969[98], i969[99] )
  return i968
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i976 = root || request.c( 'TMPro.VertexGradient' )
  var i977 = data
  i976.topLeft = new pc.Color(i977[0], i977[1], i977[2], i977[3])
  i976.topRight = new pc.Color(i977[4], i977[5], i977[6], i977[7])
  i976.bottomLeft = new pc.Color(i977[8], i977[9], i977[10], i977[11])
  i976.bottomRight = new pc.Color(i977[12], i977[13], i977[14], i977[15])
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i981 = data
  i980.name = i981[0]
  i980.index = i981[1]
  i980.startup = !!i981[2]
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i983 = data
  i982.aspect = i983[0]
  i982.orthographic = !!i983[1]
  i982.orthographicSize = i983[2]
  i982.backgroundColor = new pc.Color(i983[3], i983[4], i983[5], i983[6])
  i982.nearClipPlane = i983[7]
  i982.farClipPlane = i983[8]
  i982.fieldOfView = i983[9]
  i982.depth = i983[10]
  i982.clearFlags = i983[11]
  i982.cullingMask = i983[12]
  i982.rect = i983[13]
  request.r(i983[14], i983[15], 0, i982, 'targetTexture')
  i982.usePhysicalProperties = !!i983[16]
  i982.focalLength = i983[17]
  i982.sensorSize = new pc.Vec2( i983[18], i983[19] )
  i982.lensShift = new pc.Vec2( i983[20], i983[21] )
  i982.gateFit = i983[22]
  i982.commandBufferCount = i983[23]
  i982.cameraType = i983[24]
  i982.enabled = !!i983[25]
  return i982
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i984 = root || request.c( 'ScreenDeltaInputSystem' )
  var i985 = data
  return i984
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i986 = root || request.c( 'MonsterProgressBar' )
  var i987 = data
  i986.countSceneMonsters = !!i987[0]
  i986.startFound = i987[1]
  i986.total = i987[2]
  request.r(i987[3], i987[4], 0, i986, 'fill')
  request.r(i987[5], i987[6], 0, i986, 'countText')
  request.r(i987[7], i987[8], 0, i986, 'icon')
  i986.fillSpeed = i987[9]
  return i986
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i988 = root || request.c( 'UnityEngine.UI.Mask' )
  var i989 = data
  i988.m_ShowMaskGraphic = !!i989[0]
  return i988
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i990 = root || request.c( 'StoryTextView' )
  var i991 = data
  request.r(i991[0], i991[1], 0, i990, 'label')
  i990.popDuration = i991[2]
  i990.pulseAmount = i991[3]
  i990.pulseSpeed = i991[4]
  i990.fadeDuration = i991[5]
  return i990
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i992 = root || request.c( 'UnityEngine.UI.Button' )
  var i993 = data
  i992.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i993[0], i992.m_OnClick)
  i992.m_Navigation = request.d('UnityEngine.UI.Navigation', i993[1], i992.m_Navigation)
  i992.m_Transition = i993[2]
  i992.m_Colors = request.d('UnityEngine.UI.ColorBlock', i993[3], i992.m_Colors)
  i992.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i993[4], i992.m_SpriteState)
  i992.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i993[5], i992.m_AnimationTriggers)
  i992.m_Interactable = !!i993[6]
  request.r(i993[7], i993[8], 0, i992, 'm_TargetGraphic')
  return i992
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i994 = root || request.c( 'JumpButton' )
  var i995 = data
  request.r(i995[0], i995[1], 0, i994, 'character')
  return i994
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i996 = root || request.c( 'PlayableJoystick' )
  var i997 = data
  i996.handleRange = i997[0]
  i996.deadZone = i997[1]
  i996.floating = !!i997[2]
  request.r(i997[3], i997[4], 0, i996, 'background')
  request.r(i997[5], i997[6], 0, i996, 'knob')
  return i996
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i998 = root || request.c( 'FMCharacter' )
  var i999 = data
  request.r(i999[0], i999[1], 0, i998, 'planetTransform')
  request.r(i999[2], i999[3], 0, i998, 'animator')
  request.r(i999[4], i999[5], 0, i998, 'joystick')
  i998._rotationRate = i999[6]
  i998._maxWalkSpeed = i999[7]
  i998._maxAcceleration = i999[8]
  i998._brakingDecelerationWalking = i999[9]
  i998._airControl = i999[10]
  i998._jumpImpulse = i999[11]
  i998._gravity = new pc.Vec3( i999[12], i999[13], i999[14] )
  i998._gravityScale = i999[15]
  request.r(i999[16], i999[17], 0, i998, '_camera')
  i998.jumpSound = request.d('FMAudio', i999[18], i998.jumpSound)
  i998.stepHeight = i999[19]
  return i998
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i1000 = root || request.c( 'FM3rdInput' )
  var i1001 = data
  request.r(i1001[0], i1001[1], 0, i1000, 'followTarget')
  i1000.followDistance = i1001[2]
  i1000.followMinDistance = i1001[3]
  i1000.followMaxDistance = i1001[4]
  i1000.maxPitch = i1001[5]
  i1000.minPitch = i1001[6]
  i1000.invertLook = !!i1001[7]
  i1000.lookSensitivity = new pc.Vec2( i1001[8], i1001[9] )
  request.r(i1001[10], i1001[11], 0, i1000, 'planetTransform')
  i1000.cameraDistance = i1001[12]
  i1000.cameraRadius = i1001[13]
  i1000.cameraReturnSpeed = i1001[14]
  request.r(i1001[15], i1001[16], 0, i1000, 'cam')
  request.r(i1001[17], i1001[18], 0, i1000, 'lookArea')
  i1000.extraRoll = i1001[19]
  i1000.autoReturnDelay = i1001[20]
  i1000.autoReturnSpeed = i1001[21]
  i1000.defaultPitch = i1001[22]
  i1000.enableAutoReturn = !!i1001[23]
  i1000.forwardSpeedMultiplier = i1001[24]
  i1000.backwardSpeedMultiplier = i1001[25]
  return i1000
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i1002 = root || request.c( 'FindMonsterPlayerControl' )
  var i1003 = data
  request.r(i1003[0], i1003[1], 0, i1002, 'playerSO')
  request.r(i1003[2], i1003[3], 0, i1002, 'playerBase')
  request.r(i1003[4], i1003[5], 0, i1002, 'morphRoot')
  request.r(i1003[6], i1003[7], 0, i1002, 'poopFx')
  request.r(i1003[8], i1003[9], 0, i1002, 'poopRoot')
  request.r(i1003[10], i1003[11], 0, i1002, 'trailSpeed')
  i1002.popSound = request.d('FMAudio', i1003[12], i1002.popSound)
  i1002.respawnBelowY = i1003[13]
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i1005 = data
  i1004.enabled = !!i1005[0]
  i1004.center = new pc.Vec3( i1005[1], i1005[2], i1005[3] )
  i1004.radius = i1005[4]
  i1004.height = i1005[5]
  i1004.minMoveDistance = i1005[6]
  i1004.skinWidth = i1005[7]
  i1004.enableOverlapRecovery = !!i1005[8]
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1007 = data
  request.r(i1007[0], i1007[1], 0, i1006, 'sharedMesh')
  var i1009 = i1007[2]
  var i1008 = []
  for(var i = 0; i < i1009.length; i += 2) {
  request.r(i1009[i + 0], i1009[i + 1], 2, i1008, '')
  }
  i1006.bones = i1008
  i1006.updateWhenOffscreen = !!i1007[3]
  i1006.localBounds = i1007[4]
  request.r(i1007[5], i1007[6], 0, i1006, 'rootBone')
  var i1011 = i1007[7]
  var i1010 = []
  for(var i = 0; i < i1011.length; i += 1) {
    i1010.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1011[i + 0]) );
  }
  i1006.blendShapesWeights = i1010
  i1006.enabled = !!i1007[8]
  request.r(i1007[9], i1007[10], 0, i1006, 'sharedMaterial')
  var i1013 = i1007[11]
  var i1012 = []
  for(var i = 0; i < i1013.length; i += 2) {
  request.r(i1013[i + 0], i1013[i + 1], 2, i1012, '')
  }
  i1006.sharedMaterials = i1012
  i1006.receiveShadows = !!i1007[12]
  i1006.shadowCastingMode = i1007[13]
  i1006.sortingLayerID = i1007[14]
  i1006.sortingOrder = i1007[15]
  i1006.lightmapIndex = i1007[16]
  i1006.lightmapSceneIndex = i1007[17]
  i1006.lightmapScaleOffset = new pc.Vec4( i1007[18], i1007[19], i1007[20], i1007[21] )
  i1006.lightProbeUsage = i1007[22]
  i1006.reflectionProbeUsage = i1007[23]
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1017 = data
  i1016.weight = i1017[0]
  return i1016
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i1018 = root || request.c( 'CharacterFootstep' )
  var i1019 = data
  request.r(i1019[0], i1019[1], 0, i1018, 'ecmCharacter')
  i1018.audioSource = request.d('FMAudio', i1019[2], i1018.audioSource)
  i1018.speed = i1019[3]
  return i1018
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1020 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'm_FirstSelected')
  i1020.m_sendNavigationEvents = !!i1021[2]
  i1020.m_DragThreshold = i1021[3]
  return i1020
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1023 = data
  i1022.m_HorizontalAxis = i1023[0]
  i1022.m_VerticalAxis = i1023[1]
  i1022.m_SubmitButton = i1023[2]
  i1022.m_CancelButton = i1023[3]
  i1022.m_InputActionsPerSecond = i1023[4]
  i1022.m_RepeatDelay = i1023[5]
  i1022.m_ForceModuleActive = !!i1023[6]
  i1022.m_SendPointerHoverToParent = !!i1023[7]
  return i1022
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i1024 = root || request.c( 'PlayableAudio' )
  var i1025 = data
  request.r(i1025[0], i1025[1], 0, i1024, 'source')
  request.r(i1025[2], i1025[3], 0, i1024, 'buttonClick')
  return i1024
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1026 = root || request.c( 'LunaController' )
  var i1027 = data
  i1026.LimitTimePlay = !!i1027[0]
  i1026.TimePlay = i1027[1]
  i1026.TypeMorph1 = i1027[2]
  i1026.TypeMorph2 = i1027[3]
  i1026.LimitClick = !!i1027[4]
  i1026.MaxClick = i1027[5]
  request.r(i1027[6], i1027[7], 0, i1026, 'BGM')
  request.r(i1027[8], i1027[9], 0, i1026, 'musicSource')
  i1026.musicVolume = i1027[10]
  var i1029 = i1027[11]
  var i1028 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1029.length; i += 2) {
  request.r(i1029[i + 0], i1029[i + 1], 1, i1028, '')
  }
  i1026.CTA = i1028
  request.r(i1027[12], i1027[13], 0, i1026, 'endCard')
  request.r(i1027[14], i1027[15], 0, i1026, 'clickLimitCard')
  return i1026
}

Deserializers["PointerHand"] = function (request, data, root) {
  var i1032 = root || request.c( 'PointerHand' )
  var i1033 = data
  request.r(i1033[0], i1033[1], 0, i1032, 'pivot')
  request.r(i1033[2], i1033[3], 0, i1032, 'visual')
  request.r(i1033[4], i1033[5], 0, i1032, 'ripple')
  i1032.height = i1033[6]
  i1032.fingerDirection = new pc.Vec2( i1033[7], i1033[8] )
  i1032.cycle = i1033[9]
  i1032.pause = i1033[10]
  i1032.liftDistance = i1033[11]
  i1032.rippleScale = i1033[12]
  i1032.appearDuration = i1033[13]
  return i1032
}

Deserializers["ShineBurst"] = function (request, data, root) {
  var i1034 = root || request.c( 'ShineBurst' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'sprite')
  i1034.duration = i1035[2]
  i1034.startScale = i1035[3]
  i1034.endScale = i1035[4]
  return i1034
}

Deserializers["ScreenTransition"] = function (request, data, root) {
  var i1036 = root || request.c( 'ScreenTransition' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'overlay')
  request.r(i1037[2], i1037[3], 0, i1036, 'glow')
  request.r(i1037[4], i1037[5], 0, i1036, 'swirl')
  request.r(i1037[6], i1037[7], 0, i1036, 'swirlInner')
  request.r(i1037[8], i1037[9], 0, i1036, 'flash')
  var i1039 = i1037[10]
  var i1038 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1039.length; i += 2) {
  request.r(i1039[i + 0], i1039[i + 1], 1, i1038, '')
  }
  i1036.sparkles = i1038
  request.r(i1037[11], i1037[12], 0, i1036, 'vortex')
  var i1041 = i1037[13]
  var i1040 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1041.length; i += 2) {
  request.r(i1041[i + 0], i1041[i + 1], 1, i1040, '')
  }
  i1036.vortexArms = i1040
  i1036.coverDuration = i1037[14]
  i1036.holdDuration = i1037[15]
  i1036.revealDuration = i1037[16]
  i1036.swirlSpeed = i1037[17]
  i1036.swirlMaxScale = i1037[18]
  i1036.sparkleRadius = i1037[19]
  i1036.sparkleInnerRadius = i1037[20]
  i1036.overlayPulseColor = new pc.Color(i1037[21], i1037[22], i1037[23], i1037[24])
  i1036.vortexSpeed = i1037[25]
  i1036.sparkleSpin = i1037[26]
  request.r(i1037[27], i1037[28], 0, i1036, 'warpCamera')
  i1036.warpFov = i1037[29]
  request.r(i1037[30], i1037[31], 0, i1036, 'cameraRig')
  i1036.rollDegrees = i1037[32]
  return i1036
}

Deserializers["MorphHuntStory"] = function (request, data, root) {
  var i1044 = root || request.c( 'MorphHuntStory' )
  var i1045 = data
  request.r(i1045[0], i1045[1], 0, i1044, 'player')
  request.r(i1045[2], i1045[3], 0, i1044, 'look')
  var i1047 = i1045[4]
  var i1046 = []
  for(var i = 0; i < i1047.length; i += 2) {
  request.r(i1047[i + 0], i1047[i + 1], 2, i1046, '')
  }
  i1044.morphs = i1046
  request.r(i1045[5], i1045[6], 0, i1044, 'luna')
  var i1049 = i1045[7]
  var i1048 = []
  for(var i = 0; i < i1049.length; i += 2) {
  request.r(i1049[i + 0], i1049[i + 1], 2, i1048, '')
  }
  i1044.morphOptions = i1048
  var i1051 = i1045[8]
  var i1050 = []
  for(var i = 0; i < i1051.length; i += 2) {
  request.r(i1051[i + 0], i1051[i + 1], 2, i1050, '')
  }
  i1044.morphViews = i1050
  var i1053 = i1045[9]
  var i1052 = []
  for(var i = 0; i < i1053.length; i += 2) {
  request.r(i1053[i + 0], i1053[i + 1], 2, i1052, '')
  }
  i1044.finalIcons = i1052
  request.r(i1045[10], i1045[11], 0, i1044, 'startLookAt')
  i1044.startPitch = i1045[12]
  request.r(i1045[13], i1045[14], 0, i1044, 'hand')
  i1044.handOffset = new pc.Vec3( i1045[15], i1045[16], i1045[17] )
  request.r(i1045[18], i1045[19], 0, i1044, 'storyText')
  request.r(i1045[20], i1045[21], 0, i1044, 'unlockText')
  request.r(i1045[22], i1045[23], 0, i1044, 'shine')
  request.r(i1045[24], i1045[25], 0, i1044, 'finalPanel')
  request.r(i1045[26], i1045[27], 0, i1044, 'snow')
  var i1055 = i1045[28]
  var i1054 = []
  for(var i = 0; i < i1055.length; i += 2) {
  request.r(i1055[i + 0], i1055[i + 1], 2, i1054, '')
  }
  i1044.confetti = i1054
  i1044.introText = i1045[29]
  i1044.unlockedFormat = i1045[30]
  i1044.oneMoreText = i1045[31]
  i1044.introDelay = i1045[32]
  i1044.handHideDistance = i1045[33]
  i1044.cameraTurnDuration = i1045[34]
  i1044.finalDuration = i1045[35]
  return i1044
}

Deserializers["PlayableFrame"] = function (request, data, root) {
  var i1064 = root || request.c( 'PlayableFrame' )
  var i1065 = data
  request.r(i1065[0], i1065[1], 0, i1064, 'popRoot')
  i1064.popDuration = i1065[2]
  return i1064
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i1066 = root || request.c( 'ControlsTutorial' )
  var i1067 = data
  request.r(i1067[0], i1067[1], 0, i1066, 'player')
  request.r(i1067[2], i1067[3], 0, i1066, 'look')
  request.r(i1067[4], i1067[5], 0, i1066, 'hand')
  request.r(i1067[6], i1067[7], 0, i1066, 'text')
  request.r(i1067[8], i1067[9], 0, i1066, 'viewFrom')
  request.r(i1067[10], i1067[11], 0, i1066, 'viewTo')
  request.r(i1067[12], i1067[13], 0, i1066, 'joystickRing')
  request.r(i1067[14], i1067[15], 0, i1066, 'jumpButton')
  i1066.viewText = i1067[16]
  i1066.moveText = i1067[17]
  i1066.jumpText = i1067[18]
  i1066.lookDegrees = i1067[19]
  i1066.moveDistance = i1067[20]
  i1066.jumps = i1067[21]
  i1066.jumpStep = !!i1067[22]
  i1066.startDelay = i1067[23]
  i1066.stepGap = i1067[24]
  i1066.swipeDuration = i1067[25]
  i1066.joystickSwipe = i1067[26]
  return i1066
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i1068 = root || request.c( 'HiddenMonster' )
  var i1069 = data
  request.r(i1069[0], i1069[1], 0, i1068, 'checkMark')
  request.r(i1069[2], i1069[3], 0, i1068, 'claimFx')
  return i1068
}

Deserializers["BarrelFailWatcher"] = function (request, data, root) {
  var i1070 = root || request.c( 'BarrelFailWatcher' )
  var i1071 = data
  request.r(i1071[0], i1071[1], 0, i1070, 'player')
  request.r(i1071[2], i1071[3], 0, i1070, 'target')
  i1070.zoneCenter = new pc.Vec3( i1071[4], i1071[5], i1071[6] )
  i1070.zoneSize = new pc.Vec3( i1071[7], i1071[8], i1071[9] )
  i1070.floorY = i1071[10]
  i1070.floorTolerance = i1071[11]
  i1070.minRise = i1071[12]
  i1070.voidY = i1071[13]
  request.r(i1071[14], i1071[15], 0, i1070, 'failText')
  i1070.message = i1071[16]
  i1070.showDuration = i1071[17]
  i1070.failSound = request.d('FMAudio', i1071[18], i1070.failSound)
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1073 = data
  i1072.ambientIntensity = i1073[0]
  i1072.reflectionIntensity = i1073[1]
  i1072.ambientMode = i1073[2]
  i1072.ambientLight = new pc.Color(i1073[3], i1073[4], i1073[5], i1073[6])
  i1072.ambientSkyColor = new pc.Color(i1073[7], i1073[8], i1073[9], i1073[10])
  i1072.ambientGroundColor = new pc.Color(i1073[11], i1073[12], i1073[13], i1073[14])
  i1072.ambientEquatorColor = new pc.Color(i1073[15], i1073[16], i1073[17], i1073[18])
  i1072.fogColor = new pc.Color(i1073[19], i1073[20], i1073[21], i1073[22])
  i1072.fogEndDistance = i1073[23]
  i1072.fogStartDistance = i1073[24]
  i1072.fogDensity = i1073[25]
  i1072.fog = !!i1073[26]
  request.r(i1073[27], i1073[28], 0, i1072, 'skybox')
  i1072.fogMode = i1073[29]
  var i1075 = i1073[30]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 1) {
    i1074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1075[i + 0]) );
  }
  i1072.lightmaps = i1074
  i1072.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1073[31], i1072.lightProbes)
  i1072.lightmapsMode = i1073[32]
  i1072.mixedBakeMode = i1073[33]
  i1072.environmentLightingMode = i1073[34]
  i1072.ambientProbe = new pc.SphericalHarmonicsL2(i1073[35])
  request.r(i1073[36], i1073[37], 0, i1072, 'customReflection')
  request.r(i1073[38], i1073[39], 0, i1072, 'defaultReflection')
  i1072.defaultReflectionMode = i1073[40]
  i1072.defaultReflectionResolution = i1073[41]
  i1072.sunLightObjectId = i1073[42]
  i1072.pixelLightCount = i1073[43]
  i1072.defaultReflectionHDR = !!i1073[44]
  i1072.hasLightDataAsset = !!i1073[45]
  i1072.hasManualGenerate = !!i1073[46]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1079 = data
  request.r(i1079[0], i1079[1], 0, i1078, 'lightmapColor')
  request.r(i1079[2], i1079[3], 0, i1078, 'lightmapDirection')
  request.r(i1079[4], i1079[5], 0, i1078, 'shadowMask')
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1080 = root || new UnityEngine.LightProbes()
  var i1081 = data
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1087 = data
  var i1089 = i1087[0]
  var i1088 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1089[i + 0]));
  }
  i1086.ShaderCompilationErrors = i1088
  i1086.name = i1087[1]
  i1086.guid = i1087[2]
  var i1091 = i1087[3]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( i1091[i + 0] );
  }
  i1086.shaderDefinedKeywords = i1090
  var i1093 = i1087[4]
  var i1092 = []
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1093[i + 0]) );
  }
  i1086.passes = i1092
  var i1095 = i1087[5]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1095[i + 0]) );
  }
  i1086.usePasses = i1094
  var i1097 = i1087[6]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1097[i + 0]) );
  }
  i1086.defaultParameterValues = i1096
  request.r(i1087[7], i1087[8], 0, i1086, 'unityFallbackShader')
  i1086.readDepth = !!i1087[9]
  i1086.hasDepthOnlyPass = !!i1087[10]
  i1086.isCreatedByShaderGraph = !!i1087[11]
  i1086.disableBatching = !!i1087[12]
  i1086.compiled = !!i1087[13]
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1101 = data
  i1100.shaderName = i1101[0]
  i1100.errorMessage = i1101[1]
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1106 = root || new pc.UnityShaderPass()
  var i1107 = data
  i1106.id = i1107[0]
  i1106.subShaderIndex = i1107[1]
  i1106.name = i1107[2]
  i1106.passType = i1107[3]
  i1106.grabPassTextureName = i1107[4]
  i1106.usePass = !!i1107[5]
  i1106.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[6], i1106.zTest)
  i1106.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[7], i1106.zWrite)
  i1106.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[8], i1106.culling)
  i1106.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1107[9], i1106.blending)
  i1106.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1107[10], i1106.alphaBlending)
  i1106.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[11], i1106.colorWriteMask)
  i1106.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[12], i1106.offsetUnits)
  i1106.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[13], i1106.offsetFactor)
  i1106.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[14], i1106.stencilRef)
  i1106.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[15], i1106.stencilReadMask)
  i1106.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1107[16], i1106.stencilWriteMask)
  i1106.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1107[17], i1106.stencilOp)
  i1106.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1107[18], i1106.stencilOpFront)
  i1106.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1107[19], i1106.stencilOpBack)
  var i1109 = i1107[20]
  var i1108 = []
  for(var i = 0; i < i1109.length; i += 1) {
    i1108.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1109[i + 0]) );
  }
  i1106.tags = i1108
  var i1111 = i1107[21]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 1) {
    i1110.push( i1111[i + 0] );
  }
  i1106.passDefinedKeywords = i1110
  var i1113 = i1107[22]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1113[i + 0]) );
  }
  i1106.passDefinedKeywordGroups = i1112
  var i1115 = i1107[23]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1115[i + 0]) );
  }
  i1106.variants = i1114
  var i1117 = i1107[24]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1117[i + 0]) );
  }
  i1106.excludedVariants = i1116
  i1106.hasDepthReader = !!i1107[25]
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1119 = data
  i1118.val = i1119[0]
  i1118.name = i1119[1]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1121 = data
  i1120.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1121[0], i1120.src)
  i1120.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1121[1], i1120.dst)
  i1120.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1121[2], i1120.op)
  return i1120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1123 = data
  i1122.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1123[0], i1122.pass)
  i1122.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1123[1], i1122.fail)
  i1122.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1123[2], i1122.zFail)
  i1122.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1123[3], i1122.comp)
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1127 = data
  i1126.name = i1127[0]
  i1126.value = i1127[1]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1131 = data
  var i1133 = i1131[0]
  var i1132 = []
  for(var i = 0; i < i1133.length; i += 1) {
    i1132.push( i1133[i + 0] );
  }
  i1130.keywords = i1132
  i1130.hasDiscard = !!i1131[1]
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1137 = data
  i1136.passId = i1137[0]
  i1136.subShaderIndex = i1137[1]
  var i1139 = i1137[2]
  var i1138 = []
  for(var i = 0; i < i1139.length; i += 1) {
    i1138.push( i1139[i + 0] );
  }
  i1136.keywords = i1138
  i1136.vertexProgram = i1137[3]
  i1136.fragmentProgram = i1137[4]
  i1136.exportedForWebGl2 = !!i1137[5]
  i1136.readDepth = !!i1137[6]
  return i1136
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1142 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1143 = data
  request.r(i1143[0], i1143[1], 0, i1142, 'shader')
  i1142.pass = i1143[2]
  return i1142
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1147 = data
  i1146.name = i1147[0]
  i1146.type = i1147[1]
  i1146.value = new pc.Vec4( i1147[2], i1147[3], i1147[4], i1147[5] )
  i1146.textureValue = i1147[6]
  i1146.shaderPropertyFlag = i1147[7]
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1149 = data
  i1148.name = i1149[0]
  request.r(i1149[1], i1149[2], 0, i1148, 'texture')
  i1148.aabb = i1149[3]
  i1148.vertices = i1149[4]
  i1148.triangles = i1149[5]
  i1148.textureRect = UnityEngine.Rect.MinMaxRect(i1149[6], i1149[7], i1149[8], i1149[9])
  i1148.packedRect = UnityEngine.Rect.MinMaxRect(i1149[10], i1149[11], i1149[12], i1149[13])
  i1148.border = new pc.Vec4( i1149[14], i1149[15], i1149[16], i1149[17] )
  i1148.transparency = i1149[18]
  i1148.bounds = i1149[19]
  i1148.pixelsPerUnit = i1149[20]
  i1148.textureWidth = i1149[21]
  i1148.textureHeight = i1149[22]
  i1148.nativeSize = new pc.Vec2( i1149[23], i1149[24] )
  i1148.pivot = new pc.Vec2( i1149[25], i1149[26] )
  i1148.textureRectOffset = new pc.Vec2( i1149[27], i1149[28] )
  return i1148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1151 = data
  i1150.name = i1151[0]
  return i1150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1153 = data
  i1152.name = i1153[0]
  i1152.wrapMode = i1153[1]
  i1152.isLooping = !!i1153[2]
  i1152.length = i1153[3]
  var i1155 = i1153[4]
  var i1154 = []
  for(var i = 0; i < i1155.length; i += 1) {
    i1154.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1155[i + 0]) );
  }
  i1152.curves = i1154
  var i1157 = i1153[5]
  var i1156 = []
  for(var i = 0; i < i1157.length; i += 1) {
    i1156.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1157[i + 0]) );
  }
  i1152.events = i1156
  i1152.halfPrecision = !!i1153[6]
  i1152._frameRate = i1153[7]
  i1152.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1153[8], i1152.localBounds)
  i1152.hasMuscleCurves = !!i1153[9]
  var i1159 = i1153[10]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.push( i1159[i + 0] );
  }
  i1152.clipMuscleConstant = i1158
  i1152.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1153[11], i1152.clipBindingConstant)
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1163 = data
  i1162.path = i1163[0]
  i1162.hash = i1163[1]
  i1162.componentType = i1163[2]
  i1162.property = i1163[3]
  i1162.keys = i1163[4]
  var i1165 = i1163[5]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1165[i + 0]) );
  }
  i1162.objectReferenceKeys = i1164
  return i1162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1169 = data
  i1168.time = i1169[0]
  request.r(i1169[1], i1169[2], 0, i1168, 'value')
  return i1168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1173 = data
  i1172.functionName = i1173[0]
  i1172.floatParameter = i1173[1]
  i1172.intParameter = i1173[2]
  i1172.stringParameter = i1173[3]
  request.r(i1173[4], i1173[5], 0, i1172, 'objectReferenceParameter')
  i1172.time = i1173[6]
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1174 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1175 = data
  i1174.center = new pc.Vec3( i1175[0], i1175[1], i1175[2] )
  i1174.extends = new pc.Vec3( i1175[3], i1175[4], i1175[5] )
  return i1174
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1179 = data
  var i1181 = i1179[0]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.push( i1181[i + 0] );
  }
  i1178.genericBindings = i1180
  var i1183 = i1179[1]
  var i1182 = []
  for(var i = 0; i < i1183.length; i += 1) {
    i1182.push( i1183[i + 0] );
  }
  i1178.pptrCurveMapping = i1182
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1185 = data
  i1184.name = i1185[0]
  var i1187 = i1185[1]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 1) {
    i1186.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1187[i + 0]) );
  }
  i1184.layers = i1186
  var i1189 = i1185[2]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1189[i + 0]) );
  }
  i1184.parameters = i1188
  i1184.animationClips = i1185[3]
  i1184.avatarUnsupported = i1185[4]
  return i1184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1193 = data
  i1192.name = i1193[0]
  i1192.defaultWeight = i1193[1]
  i1192.blendingMode = i1193[2]
  i1192.avatarMask = i1193[3]
  i1192.syncedLayerIndex = i1193[4]
  i1192.syncedLayerAffectsTiming = !!i1193[5]
  i1192.syncedLayers = i1193[6]
  i1192.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1193[7], i1192.stateMachine)
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1195 = data
  i1194.id = i1195[0]
  i1194.name = i1195[1]
  i1194.path = i1195[2]
  var i1197 = i1195[3]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1197[i + 0]) );
  }
  i1194.states = i1196
  var i1199 = i1195[4]
  var i1198 = []
  for(var i = 0; i < i1199.length; i += 1) {
    i1198.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1199[i + 0]) );
  }
  i1194.machines = i1198
  var i1201 = i1195[5]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1201[i + 0]) );
  }
  i1194.entryStateTransitions = i1200
  var i1203 = i1195[6]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1203[i + 0]) );
  }
  i1194.exitStateTransitions = i1202
  var i1205 = i1195[7]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1205[i + 0]) );
  }
  i1194.anyStateTransitions = i1204
  i1194.defaultStateId = i1195[8]
  return i1194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1209 = data
  i1208.id = i1209[0]
  i1208.name = i1209[1]
  i1208.cycleOffset = i1209[2]
  i1208.cycleOffsetParameter = i1209[3]
  i1208.cycleOffsetParameterActive = !!i1209[4]
  i1208.mirror = !!i1209[5]
  i1208.mirrorParameter = i1209[6]
  i1208.mirrorParameterActive = !!i1209[7]
  i1208.motionId = i1209[8]
  i1208.nameHash = i1209[9]
  i1208.fullPathHash = i1209[10]
  i1208.speed = i1209[11]
  i1208.speedParameter = i1209[12]
  i1208.speedParameterActive = !!i1209[13]
  i1208.tag = i1209[14]
  i1208.tagHash = i1209[15]
  i1208.writeDefaultValues = !!i1209[16]
  var i1211 = i1209[17]
  var i1210 = []
  for(var i = 0; i < i1211.length; i += 2) {
  request.r(i1211[i + 0], i1211[i + 1], 2, i1210, '')
  }
  i1208.behaviours = i1210
  var i1213 = i1209[18]
  var i1212 = []
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1213[i + 0]) );
  }
  i1208.transitions = i1212
  return i1208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1219 = data
  i1218.fullPath = i1219[0]
  i1218.canTransitionToSelf = !!i1219[1]
  i1218.duration = i1219[2]
  i1218.exitTime = i1219[3]
  i1218.hasExitTime = !!i1219[4]
  i1218.hasFixedDuration = !!i1219[5]
  i1218.interruptionSource = i1219[6]
  i1218.offset = i1219[7]
  i1218.orderedInterruption = !!i1219[8]
  i1218.destinationStateId = i1219[9]
  i1218.isExit = !!i1219[10]
  i1218.mute = !!i1219[11]
  i1218.solo = !!i1219[12]
  var i1221 = i1219[13]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1221[i + 0]) );
  }
  i1218.conditions = i1220
  return i1218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1225 = data
  i1224.mode = i1225[0]
  i1224.parameter = i1225[1]
  i1224.threshold = i1225[2]
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1231 = data
  i1230.destinationStateId = i1231[0]
  i1230.isExit = !!i1231[1]
  i1230.mute = !!i1231[2]
  i1230.solo = !!i1231[3]
  var i1233 = i1231[4]
  var i1232 = []
  for(var i = 0; i < i1233.length; i += 1) {
    i1232.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1233[i + 0]) );
  }
  i1230.conditions = i1232
  return i1230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1237 = data
  i1236.defaultBool = !!i1237[0]
  i1236.defaultFloat = i1237[1]
  i1236.defaultInt = i1237[2]
  i1236.name = i1237[3]
  i1236.nameHash = i1237[4]
  i1236.type = i1237[5]
  return i1236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1239 = data
  i1238.name = i1239[0]
  i1238.bytes64 = i1239[1]
  i1238.data = i1239[2]
  return i1238
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1240 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1241 = data
  i1240.normalStyle = i1241[0]
  i1240.normalSpacingOffset = i1241[1]
  i1240.boldStyle = i1241[2]
  i1240.boldSpacing = i1241[3]
  i1240.italicStyle = i1241[4]
  i1240.tabSize = i1241[5]
  request.r(i1241[6], i1241[7], 0, i1240, 'atlas')
  i1240.m_SourceFontFileGUID = i1241[8]
  i1240.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1241[9], i1240.m_CreationSettings)
  request.r(i1241[10], i1241[11], 0, i1240, 'm_SourceFontFile')
  i1240.m_SourceFontFilePath = i1241[12]
  i1240.m_AtlasPopulationMode = i1241[13]
  i1240.InternalDynamicOS = !!i1241[14]
  var i1243 = i1241[15]
  var i1242 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1243.length; i += 1) {
    i1242.add(request.d('UnityEngine.TextCore.Glyph', i1243[i + 0]));
  }
  i1240.m_GlyphTable = i1242
  var i1245 = i1241[16]
  var i1244 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1245.length; i += 1) {
    i1244.add(request.d('TMPro.TMP_Character', i1245[i + 0]));
  }
  i1240.m_CharacterTable = i1244
  var i1247 = i1241[17]
  var i1246 = []
  for(var i = 0; i < i1247.length; i += 2) {
  request.r(i1247[i + 0], i1247[i + 1], 2, i1246, '')
  }
  i1240.m_AtlasTextures = i1246
  i1240.m_AtlasTextureIndex = i1241[18]
  i1240.m_IsMultiAtlasTexturesEnabled = !!i1241[19]
  i1240.m_GetFontFeatures = !!i1241[20]
  i1240.m_ClearDynamicDataOnBuild = !!i1241[21]
  i1240.m_AtlasWidth = i1241[22]
  i1240.m_AtlasHeight = i1241[23]
  i1240.m_AtlasPadding = i1241[24]
  i1240.m_AtlasRenderMode = i1241[25]
  var i1249 = i1241[26]
  var i1248 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1249.length; i += 1) {
    i1248.add(request.d('UnityEngine.TextCore.GlyphRect', i1249[i + 0]));
  }
  i1240.m_UsedGlyphRects = i1248
  var i1251 = i1241[27]
  var i1250 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1251.length; i += 1) {
    i1250.add(request.d('UnityEngine.TextCore.GlyphRect', i1251[i + 0]));
  }
  i1240.m_FreeGlyphRects = i1250
  i1240.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1241[28], i1240.m_FontFeatureTable)
  i1240.m_ShouldReimportFontFeatures = !!i1241[29]
  var i1253 = i1241[30]
  var i1252 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1253.length; i += 2) {
  request.r(i1253[i + 0], i1253[i + 1], 1, i1252, '')
  }
  i1240.m_FallbackFontAssetTable = i1252
  var i1255 = i1241[31]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( request.d('TMPro.TMP_FontWeightPair', i1255[i + 0]) );
  }
  i1240.m_FontWeightTable = i1254
  var i1257 = i1241[32]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( request.d('TMPro.TMP_FontWeightPair', i1257[i + 0]) );
  }
  i1240.fontWeights = i1256
  i1240.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1241[33], i1240.m_fontInfo)
  var i1259 = i1241[34]
  var i1258 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.add(request.d('TMPro.TMP_Glyph', i1259[i + 0]));
  }
  i1240.m_glyphInfoList = i1258
  i1240.m_KerningTable = request.d('TMPro.KerningTable', i1241[35], i1240.m_KerningTable)
  var i1261 = i1241[36]
  var i1260 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1261.length; i += 2) {
  request.r(i1261[i + 0], i1261[i + 1], 1, i1260, '')
  }
  i1240.fallbackFontAssets = i1260
  i1240.m_Version = i1241[37]
  i1240.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1241[38], i1240.m_FaceInfo)
  request.r(i1241[39], i1241[40], 0, i1240, 'm_Material')
  return i1240
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1262 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1263 = data
  i1262.sourceFontFileName = i1263[0]
  i1262.sourceFontFileGUID = i1263[1]
  i1262.faceIndex = i1263[2]
  i1262.pointSizeSamplingMode = i1263[3]
  i1262.pointSize = i1263[4]
  i1262.padding = i1263[5]
  i1262.paddingMode = i1263[6]
  i1262.packingMode = i1263[7]
  i1262.atlasWidth = i1263[8]
  i1262.atlasHeight = i1263[9]
  i1262.characterSetSelectionMode = i1263[10]
  i1262.characterSequence = i1263[11]
  i1262.referencedFontAssetGUID = i1263[12]
  i1262.referencedTextAssetGUID = i1263[13]
  i1262.fontStyle = i1263[14]
  i1262.fontStyleModifier = i1263[15]
  i1262.renderMode = i1263[16]
  i1262.includeFontFeatures = !!i1263[17]
  return i1262
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1266 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1267 = data
  i1266.m_Index = i1267[0]
  i1266.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1267[1], i1266.m_Metrics)
  i1266.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1267[2], i1266.m_GlyphRect)
  i1266.m_Scale = i1267[3]
  i1266.m_AtlasIndex = i1267[4]
  i1266.m_ClassDefinitionType = i1267[5]
  return i1266
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1268 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1269 = data
  i1268.m_Width = i1269[0]
  i1268.m_Height = i1269[1]
  i1268.m_HorizontalBearingX = i1269[2]
  i1268.m_HorizontalBearingY = i1269[3]
  i1268.m_HorizontalAdvance = i1269[4]
  return i1268
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1270 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1271 = data
  i1270.m_X = i1271[0]
  i1270.m_Y = i1271[1]
  i1270.m_Width = i1271[2]
  i1270.m_Height = i1271[3]
  return i1270
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1274 = root || request.c( 'TMPro.TMP_Character' )
  var i1275 = data
  i1274.m_ElementType = i1275[0]
  i1274.m_Unicode = i1275[1]
  i1274.m_GlyphIndex = i1275[2]
  i1274.m_Scale = i1275[3]
  return i1274
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1280 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1281 = data
  var i1283 = i1281[0]
  var i1282 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.add(request.d('TMPro.MultipleSubstitutionRecord', i1283[i + 0]));
  }
  i1280.m_MultipleSubstitutionRecords = i1282
  var i1285 = i1281[1]
  var i1284 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1285.length; i += 1) {
    i1284.add(request.d('TMPro.LigatureSubstitutionRecord', i1285[i + 0]));
  }
  i1280.m_LigatureSubstitutionRecords = i1284
  var i1287 = i1281[2]
  var i1286 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1287[i + 0]));
  }
  i1280.m_GlyphPairAdjustmentRecords = i1286
  var i1289 = i1281[3]
  var i1288 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1289.length; i += 1) {
    i1288.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1289[i + 0]));
  }
  i1280.m_MarkToBaseAdjustmentRecords = i1288
  var i1291 = i1281[4]
  var i1290 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1291.length; i += 1) {
    i1290.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1291[i + 0]));
  }
  i1280.m_MarkToMarkAdjustmentRecords = i1290
  return i1280
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1294 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1295 = data
  i1294.m_TargetGlyphID = i1295[0]
  i1294.m_SubstituteGlyphIDs = i1295[1]
  return i1294
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1298 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1299 = data
  i1298.m_ComponentGlyphIDs = i1299[0]
  i1298.m_LigatureGlyphID = i1299[1]
  return i1298
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1302 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1303 = data
  i1302.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1303[0], i1302.m_FirstAdjustmentRecord)
  i1302.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1303[1], i1302.m_SecondAdjustmentRecord)
  i1302.m_FeatureLookupFlags = i1303[2]
  return i1302
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1304 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1305 = data
  i1304.m_GlyphIndex = i1305[0]
  i1304.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1305[1], i1304.m_GlyphValueRecord)
  return i1304
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1306 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1307 = data
  i1306.m_XPlacement = i1307[0]
  i1306.m_YPlacement = i1307[1]
  i1306.m_XAdvance = i1307[2]
  i1306.m_YAdvance = i1307[3]
  return i1306
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1310 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1311 = data
  i1310.m_BaseGlyphID = i1311[0]
  i1310.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1311[1], i1310.m_BaseGlyphAnchorPoint)
  i1310.m_MarkGlyphID = i1311[2]
  i1310.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1311[3], i1310.m_MarkPositionAdjustment)
  return i1310
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1312 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1313 = data
  i1312.m_XCoordinate = i1313[0]
  i1312.m_YCoordinate = i1313[1]
  return i1312
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1315 = data
  i1314.m_XPositionAdjustment = i1315[0]
  i1314.m_YPositionAdjustment = i1315[1]
  return i1314
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1319 = data
  i1318.m_BaseMarkGlyphID = i1319[0]
  i1318.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1319[1], i1318.m_BaseMarkGlyphAnchorPoint)
  i1318.m_CombiningMarkGlyphID = i1319[2]
  i1318.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1319[3], i1318.m_CombiningMarkPositionAdjustment)
  return i1318
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1324 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1325 = data
  request.r(i1325[0], i1325[1], 0, i1324, 'regularTypeface')
  request.r(i1325[2], i1325[3], 0, i1324, 'italicTypeface')
  return i1324
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1326 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1327 = data
  i1326.Name = i1327[0]
  i1326.PointSize = i1327[1]
  i1326.Scale = i1327[2]
  i1326.CharacterCount = i1327[3]
  i1326.LineHeight = i1327[4]
  i1326.Baseline = i1327[5]
  i1326.Ascender = i1327[6]
  i1326.CapHeight = i1327[7]
  i1326.Descender = i1327[8]
  i1326.CenterLine = i1327[9]
  i1326.SuperscriptOffset = i1327[10]
  i1326.SubscriptOffset = i1327[11]
  i1326.SubSize = i1327[12]
  i1326.Underline = i1327[13]
  i1326.UnderlineThickness = i1327[14]
  i1326.strikethrough = i1327[15]
  i1326.strikethroughThickness = i1327[16]
  i1326.TabWidth = i1327[17]
  i1326.Padding = i1327[18]
  i1326.AtlasWidth = i1327[19]
  i1326.AtlasHeight = i1327[20]
  return i1326
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1330 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1331 = data
  i1330.id = i1331[0]
  i1330.x = i1331[1]
  i1330.y = i1331[2]
  i1330.width = i1331[3]
  i1330.height = i1331[4]
  i1330.xOffset = i1331[5]
  i1330.yOffset = i1331[6]
  i1330.xAdvance = i1331[7]
  i1330.scale = i1331[8]
  return i1330
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1332 = root || request.c( 'TMPro.KerningTable' )
  var i1333 = data
  var i1335 = i1333[0]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(request.d('TMPro.KerningPair', i1335[i + 0]));
  }
  i1332.kerningPairs = i1334
  return i1332
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1338 = root || request.c( 'TMPro.KerningPair' )
  var i1339 = data
  i1338.xOffset = i1339[0]
  i1338.m_FirstGlyph = i1339[1]
  i1338.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1339[2], i1338.m_FirstGlyphAdjustments)
  i1338.m_SecondGlyph = i1339[3]
  i1338.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1339[4], i1338.m_SecondGlyphAdjustments)
  i1338.m_IgnoreSpacingAdjustments = !!i1339[5]
  return i1338
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1340 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1341 = data
  i1340.m_FaceIndex = i1341[0]
  i1340.m_FamilyName = i1341[1]
  i1340.m_StyleName = i1341[2]
  i1340.m_PointSize = i1341[3]
  i1340.m_Scale = i1341[4]
  i1340.m_UnitsPerEM = i1341[5]
  i1340.m_LineHeight = i1341[6]
  i1340.m_AscentLine = i1341[7]
  i1340.m_CapLine = i1341[8]
  i1340.m_MeanLine = i1341[9]
  i1340.m_Baseline = i1341[10]
  i1340.m_DescentLine = i1341[11]
  i1340.m_SuperscriptOffset = i1341[12]
  i1340.m_SuperscriptSize = i1341[13]
  i1340.m_SubscriptOffset = i1341[14]
  i1340.m_SubscriptSize = i1341[15]
  i1340.m_UnderlineOffset = i1341[16]
  i1340.m_UnderlineThickness = i1341[17]
  i1340.m_StrikethroughOffset = i1341[18]
  i1340.m_StrikethroughThickness = i1341[19]
  i1340.m_TabWidth = i1341[20]
  return i1340
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i1342 = root || request.c( 'PlayerSO' )
  var i1343 = data
  i1342.maxSpeed = i1343[0]
  i1342.jumpImpulse = i1343[1]
  return i1342
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i1344 = root || request.c( 'FindMonsterDatabase' )
  var i1345 = data
  var i1347 = i1345[0]
  var i1346 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i1347.length; i += 2) {
  request.r(i1347[i + 0], i1347[i + 1], 1, i1346, '')
  }
  i1344.database = i1346
  return i1344
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i1350 = root || request.c( 'MonsterSO' )
  var i1351 = data
  i1350.id = i1351[0]
  i1350.displayName = i1351[1]
  request.r(i1351[2], i1351[3], 0, i1350, 'icon')
  request.r(i1351[4], i1351[5], 0, i1350, 'prefab')
  return i1350
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1352 = root || request.c( 'TMPro.TMP_Settings' )
  var i1353 = data
  i1352.assetVersion = i1353[0]
  i1352.m_TextWrappingMode = i1353[1]
  i1352.m_enableKerning = !!i1353[2]
  var i1355 = i1353[3]
  var i1354 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1355.length; i += 1) {
    i1354.add(i1355[i + 0]);
  }
  i1352.m_ActiveFontFeatures = i1354
  i1352.m_enableExtraPadding = !!i1353[4]
  i1352.m_enableTintAllSprites = !!i1353[5]
  i1352.m_enableParseEscapeCharacters = !!i1353[6]
  i1352.m_EnableRaycastTarget = !!i1353[7]
  i1352.m_GetFontFeaturesAtRuntime = !!i1353[8]
  i1352.m_missingGlyphCharacter = i1353[9]
  i1352.m_ClearDynamicDataOnBuild = !!i1353[10]
  i1352.m_warningsDisabled = !!i1353[11]
  request.r(i1353[12], i1353[13], 0, i1352, 'm_defaultFontAsset')
  i1352.m_defaultFontAssetPath = i1353[14]
  i1352.m_defaultFontSize = i1353[15]
  i1352.m_defaultAutoSizeMinRatio = i1353[16]
  i1352.m_defaultAutoSizeMaxRatio = i1353[17]
  i1352.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1353[18], i1353[19] )
  i1352.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1353[20], i1353[21] )
  i1352.m_autoSizeTextContainer = !!i1353[22]
  i1352.m_IsTextObjectScaleStatic = !!i1353[23]
  var i1357 = i1353[24]
  var i1356 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1357.length; i += 2) {
  request.r(i1357[i + 0], i1357[i + 1], 1, i1356, '')
  }
  i1352.m_fallbackFontAssets = i1356
  i1352.m_matchMaterialPreset = !!i1353[25]
  i1352.m_HideSubTextObjects = !!i1353[26]
  request.r(i1353[27], i1353[28], 0, i1352, 'm_defaultSpriteAsset')
  i1352.m_defaultSpriteAssetPath = i1353[29]
  i1352.m_enableEmojiSupport = !!i1353[30]
  i1352.m_MissingCharacterSpriteUnicode = i1353[31]
  var i1359 = i1353[32]
  var i1358 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1359.length; i += 2) {
  request.r(i1359[i + 0], i1359[i + 1], 1, i1358, '')
  }
  i1352.m_EmojiFallbackTextAssets = i1358
  i1352.m_defaultColorGradientPresetsPath = i1353[33]
  request.r(i1353[34], i1353[35], 0, i1352, 'm_defaultStyleSheet')
  i1352.m_StyleSheetsResourcePath = i1353[36]
  request.r(i1353[37], i1353[38], 0, i1352, 'm_leadingCharacters')
  request.r(i1353[39], i1353[40], 0, i1352, 'm_followingCharacters')
  i1352.m_UseModernHangulLineBreakingRules = !!i1353[41]
  return i1352
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1362 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1363 = data
  request.r(i1363[0], i1363[1], 0, i1362, 'spriteSheet')
  var i1365 = i1363[2]
  var i1364 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1365.length; i += 1) {
    i1364.add(request.d('TMPro.TMP_Sprite', i1365[i + 0]));
  }
  i1362.spriteInfoList = i1364
  var i1367 = i1363[3]
  var i1366 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1367.length; i += 2) {
  request.r(i1367[i + 0], i1367[i + 1], 1, i1366, '')
  }
  i1362.fallbackSpriteAssets = i1366
  var i1369 = i1363[4]
  var i1368 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1369.length; i += 1) {
    i1368.add(request.d('TMPro.TMP_SpriteCharacter', i1369[i + 0]));
  }
  i1362.m_SpriteCharacterTable = i1368
  var i1371 = i1363[5]
  var i1370 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1371.length; i += 1) {
    i1370.add(request.d('TMPro.TMP_SpriteGlyph', i1371[i + 0]));
  }
  i1362.m_GlyphTable = i1370
  i1362.m_Version = i1363[6]
  i1362.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1363[7], i1362.m_FaceInfo)
  request.r(i1363[8], i1363[9], 0, i1362, 'm_Material')
  return i1362
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1374 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1375 = data
  i1374.name = i1375[0]
  i1374.hashCode = i1375[1]
  i1374.unicode = i1375[2]
  i1374.pivot = new pc.Vec2( i1375[3], i1375[4] )
  request.r(i1375[5], i1375[6], 0, i1374, 'sprite')
  i1374.id = i1375[7]
  i1374.x = i1375[8]
  i1374.y = i1375[9]
  i1374.width = i1375[10]
  i1374.height = i1375[11]
  i1374.xOffset = i1375[12]
  i1374.yOffset = i1375[13]
  i1374.xAdvance = i1375[14]
  i1374.scale = i1375[15]
  return i1374
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1380 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1381 = data
  i1380.m_Name = i1381[0]
  i1380.m_ElementType = i1381[1]
  i1380.m_Unicode = i1381[2]
  i1380.m_GlyphIndex = i1381[3]
  i1380.m_Scale = i1381[4]
  return i1380
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1384 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1385 = data
  request.r(i1385[0], i1385[1], 0, i1384, 'sprite')
  i1384.m_Index = i1385[2]
  i1384.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1385[3], i1384.m_Metrics)
  i1384.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1385[4], i1384.m_GlyphRect)
  i1384.m_Scale = i1385[5]
  i1384.m_AtlasIndex = i1385[6]
  i1384.m_ClassDefinitionType = i1385[7]
  return i1384
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1386 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1387 = data
  var i1389 = i1387[0]
  var i1388 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.add(request.d('TMPro.TMP_Style', i1389[i + 0]));
  }
  i1386.m_StyleList = i1388
  return i1386
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1392 = root || request.c( 'TMPro.TMP_Style' )
  var i1393 = data
  i1392.m_Name = i1393[0]
  i1392.m_HashCode = i1393[1]
  i1392.m_OpeningDefinition = i1393[2]
  i1392.m_ClosingDefinition = i1393[3]
  i1392.m_OpeningTagArray = i1393[4]
  i1392.m_ClosingTagArray = i1393[5]
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1395 = data
  var i1397 = i1395[0]
  var i1396 = []
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1397[i + 0]) );
  }
  i1394.files = i1396
  i1394.componentToPrefabIds = i1395[1]
  return i1394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1401 = data
  i1400.path = i1401[0]
  request.r(i1401[1], i1401[2], 0, i1400, 'unityObject')
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1402 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1403 = data
  var i1405 = i1403[0]
  var i1404 = []
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1405[i + 0]) );
  }
  i1402.scriptsExecutionOrder = i1404
  var i1407 = i1403[1]
  var i1406 = []
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1407[i + 0]) );
  }
  i1402.sortingLayers = i1406
  var i1409 = i1403[2]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1409[i + 0]) );
  }
  i1402.cullingLayers = i1408
  i1402.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1403[3], i1402.timeSettings)
  i1402.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1403[4], i1402.physicsSettings)
  i1402.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1403[5], i1402.physics2DSettings)
  i1402.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1403[6], i1402.qualitySettings)
  i1402.enableRealtimeShadows = !!i1403[7]
  i1402.enableAutoInstancing = !!i1403[8]
  i1402.enableStaticBatching = !!i1403[9]
  i1402.enableDynamicBatching = !!i1403[10]
  i1402.usePreservativeDynamicBatching = !!i1403[11]
  i1402.lightmapEncodingQuality = i1403[12]
  i1402.desiredColorSpace = i1403[13]
  var i1411 = i1403[14]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( i1411[i + 0] );
  }
  i1402.allTags = i1410
  return i1402
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1415 = data
  i1414.name = i1415[0]
  i1414.value = i1415[1]
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1419 = data
  i1418.id = i1419[0]
  i1418.name = i1419[1]
  i1418.value = i1419[2]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1423 = data
  i1422.id = i1423[0]
  i1422.name = i1423[1]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1425 = data
  i1424.fixedDeltaTime = i1425[0]
  i1424.maximumDeltaTime = i1425[1]
  i1424.timeScale = i1425[2]
  i1424.maximumParticleTimestep = i1425[3]
  return i1424
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1427 = data
  i1426.gravity = new pc.Vec3( i1427[0], i1427[1], i1427[2] )
  i1426.defaultSolverIterations = i1427[3]
  i1426.bounceThreshold = i1427[4]
  i1426.autoSyncTransforms = !!i1427[5]
  i1426.autoSimulation = !!i1427[6]
  var i1429 = i1427[7]
  var i1428 = []
  for(var i = 0; i < i1429.length; i += 1) {
    i1428.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1429[i + 0]) );
  }
  i1426.collisionMatrix = i1428
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1433 = data
  i1432.enabled = !!i1433[0]
  i1432.layerId = i1433[1]
  i1432.otherLayerId = i1433[2]
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1435 = data
  request.r(i1435[0], i1435[1], 0, i1434, 'material')
  i1434.gravity = new pc.Vec2( i1435[2], i1435[3] )
  i1434.positionIterations = i1435[4]
  i1434.velocityIterations = i1435[5]
  i1434.velocityThreshold = i1435[6]
  i1434.maxLinearCorrection = i1435[7]
  i1434.maxAngularCorrection = i1435[8]
  i1434.maxTranslationSpeed = i1435[9]
  i1434.maxRotationSpeed = i1435[10]
  i1434.baumgarteScale = i1435[11]
  i1434.baumgarteTOIScale = i1435[12]
  i1434.timeToSleep = i1435[13]
  i1434.linearSleepTolerance = i1435[14]
  i1434.angularSleepTolerance = i1435[15]
  i1434.defaultContactOffset = i1435[16]
  i1434.autoSimulation = !!i1435[17]
  i1434.queriesHitTriggers = !!i1435[18]
  i1434.queriesStartInColliders = !!i1435[19]
  i1434.callbacksOnDisable = !!i1435[20]
  i1434.reuseCollisionCallbacks = !!i1435[21]
  i1434.autoSyncTransforms = !!i1435[22]
  var i1437 = i1435[23]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1437[i + 0]) );
  }
  i1434.collisionMatrix = i1436
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1441 = data
  i1440.enabled = !!i1441[0]
  i1440.layerId = i1441[1]
  i1440.otherLayerId = i1441[2]
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1443 = data
  var i1445 = i1443[0]
  var i1444 = []
  for(var i = 0; i < i1445.length; i += 1) {
    i1444.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1445[i + 0]) );
  }
  i1442.qualityLevels = i1444
  var i1447 = i1443[1]
  var i1446 = []
  for(var i = 0; i < i1447.length; i += 1) {
    i1446.push( i1447[i + 0] );
  }
  i1442.names = i1446
  i1442.shadows = i1443[2]
  i1442.anisotropicFiltering = i1443[3]
  i1442.antiAliasing = i1443[4]
  i1442.lodBias = i1443[5]
  i1442.shadowCascades = i1443[6]
  i1442.shadowDistance = i1443[7]
  i1442.shadowmaskMode = i1443[8]
  i1442.shadowProjection = i1443[9]
  i1442.shadowResolution = i1443[10]
  i1442.softParticles = !!i1443[11]
  i1442.softVegetation = !!i1443[12]
  i1442.activeColorSpace = i1443[13]
  i1442.desiredColorSpace = i1443[14]
  i1442.masterTextureLimit = i1443[15]
  i1442.maxQueuedFrames = i1443[16]
  i1442.particleRaycastBudget = i1443[17]
  i1442.pixelLightCount = i1443[18]
  i1442.realtimeReflectionProbes = !!i1443[19]
  i1442.shadowCascade2Split = i1443[20]
  i1442.shadowCascade4Split = new pc.Vec3( i1443[21], i1443[22], i1443[23] )
  i1442.streamingMipmapsActive = !!i1443[24]
  i1442.vSyncCount = i1443[25]
  i1442.asyncUploadBufferSize = i1443[26]
  i1442.asyncUploadTimeSlice = i1443[27]
  i1442.billboardsFaceCameraPosition = !!i1443[28]
  i1442.shadowNearPlaneOffset = i1443[29]
  i1442.streamingMipmapsMemoryBudget = i1443[30]
  i1442.maximumLODLevel = i1443[31]
  i1442.streamingMipmapsAddAllCameras = !!i1443[32]
  i1442.streamingMipmapsMaxLevelReduction = i1443[33]
  i1442.streamingMipmapsRenderersPerFrame = i1443[34]
  i1442.resolutionScalingFixedDPIFactor = i1443[35]
  i1442.streamingMipmapsMaxFileIORequests = i1443[36]
  i1442.currentQualityLevel = i1443[37]
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1453 = data
  i1452.weight = i1453[0]
  i1452.vertices = i1453[1]
  i1452.normals = i1453[2]
  i1452.tangents = i1453[3]
  return i1452
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1454 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1455 = data
  i1454.xPlacement = i1455[0]
  i1454.yPlacement = i1455[1]
  i1454.xAdvance = i1455[2]
  i1454.yAdvance = i1455[3]
  return i1454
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

Deserializers.buildID = "d90a73a9-65cb-4fa2-bda2-2ac94526b249";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

