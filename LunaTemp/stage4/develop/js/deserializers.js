var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i730 = root || request.c( 'UnityEngine.JointSpring' )
  var i731 = data
  i730.spring = i731[0]
  i730.damper = i731[1]
  i730.targetPosition = i731[2]
  return i730
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i732 = root || request.c( 'UnityEngine.JointMotor' )
  var i733 = data
  i732.m_TargetVelocity = i733[0]
  i732.m_Force = i733[1]
  i732.m_FreeSpin = i733[2]
  return i732
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i734 = root || request.c( 'UnityEngine.JointLimits' )
  var i735 = data
  i734.m_Min = i735[0]
  i734.m_Max = i735[1]
  i734.m_Bounciness = i735[2]
  i734.m_BounceMinVelocity = i735[3]
  i734.m_ContactDistance = i735[4]
  i734.minBounce = i735[5]
  i734.maxBounce = i735[6]
  return i734
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i736 = root || request.c( 'UnityEngine.JointDrive' )
  var i737 = data
  i736.m_PositionSpring = i737[0]
  i736.m_PositionDamper = i737[1]
  i736.m_MaximumForce = i737[2]
  i736.m_UseAcceleration = i737[3]
  return i736
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i738 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i739 = data
  i738.m_Spring = i739[0]
  i738.m_Damper = i739[1]
  return i738
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i740 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i741 = data
  i740.m_Limit = i741[0]
  i740.m_Bounciness = i741[1]
  i740.m_ContactDistance = i741[2]
  return i740
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i742 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i743 = data
  i742.m_ExtremumSlip = i743[0]
  i742.m_ExtremumValue = i743[1]
  i742.m_AsymptoteSlip = i743[2]
  i742.m_AsymptoteValue = i743[3]
  i742.m_Stiffness = i743[4]
  return i742
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i745 = data
  i744.m_LowerAngle = i745[0]
  i744.m_UpperAngle = i745[1]
  return i744
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i747 = data
  i746.m_MotorSpeed = i747[0]
  i746.m_MaximumMotorTorque = i747[1]
  return i746
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i749 = data
  i748.m_DampingRatio = i749[0]
  i748.m_Frequency = i749[1]
  i748.m_Angle = i749[2]
  return i748
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i751 = data
  i750.m_LowerTranslation = i751[0]
  i750.m_UpperTranslation = i751[1]
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i753 = data
  i752.position = new pc.Vec3( i753[0], i753[1], i753[2] )
  i752.scale = new pc.Vec3( i753[3], i753[4], i753[5] )
  i752.rotation = new pc.Quat(i753[6], i753[7], i753[8], i753[9])
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i754 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i755 = data
  request.r(i755[0], i755[1], 0, i754, 'additionalVertexStreams')
  i754.enabled = !!i755[2]
  request.r(i755[3], i755[4], 0, i754, 'sharedMaterial')
  var i757 = i755[5]
  var i756 = []
  for(var i = 0; i < i757.length; i += 2) {
  request.r(i757[i + 0], i757[i + 1], 2, i756, '')
  }
  i754.sharedMaterials = i756
  i754.receiveShadows = !!i755[6]
  i754.shadowCastingMode = i755[7]
  i754.sortingLayerID = i755[8]
  i754.sortingOrder = i755[9]
  i754.lightmapIndex = i755[10]
  i754.lightmapSceneIndex = i755[11]
  i754.lightmapScaleOffset = new pc.Vec4( i755[12], i755[13], i755[14], i755[15] )
  i754.lightProbeUsage = i755[16]
  i754.reflectionProbeUsage = i755[17]
  return i754
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i761 = data
  request.r(i761[0], i761[1], 0, i760, 'sharedMesh')
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i762 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i763 = data
  request.r(i763[0], i763[1], 0, i762, 'sharedMesh')
  i762.convex = !!i763[2]
  i762.enabled = !!i763[3]
  i762.isTrigger = !!i763[4]
  request.r(i763[5], i763[6], 0, i762, 'material')
  return i762
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i764 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i765 = data
  i764.name = i765[0]
  i764.tagId = i765[1]
  i764.enabled = !!i765[2]
  i764.isStatic = !!i765[3]
  i764.layer = i765[4]
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i767 = data
  i766.center = new pc.Vec3( i767[0], i767[1], i767[2] )
  i766.size = new pc.Vec3( i767[3], i767[4], i767[5] )
  i766.enabled = !!i767[6]
  i766.isTrigger = !!i767[7]
  request.r(i767[8], i767[9], 0, i766, 'material')
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i768 = root || new pc.UnityMaterial()
  var i769 = data
  i768.name = i769[0]
  request.r(i769[1], i769[2], 0, i768, 'shader')
  i768.renderQueue = i769[3]
  i768.enableInstancing = !!i769[4]
  var i771 = i769[5]
  var i770 = []
  for(var i = 0; i < i771.length; i += 1) {
    i770.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i771[i + 0]) );
  }
  i768.floatParameters = i770
  var i773 = i769[6]
  var i772 = []
  for(var i = 0; i < i773.length; i += 1) {
    i772.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i773[i + 0]) );
  }
  i768.colorParameters = i772
  var i775 = i769[7]
  var i774 = []
  for(var i = 0; i < i775.length; i += 1) {
    i774.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i775[i + 0]) );
  }
  i768.vectorParameters = i774
  var i777 = i769[8]
  var i776 = []
  for(var i = 0; i < i777.length; i += 1) {
    i776.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i777[i + 0]) );
  }
  i768.textureParameters = i776
  var i779 = i769[9]
  var i778 = []
  for(var i = 0; i < i779.length; i += 1) {
    i778.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i779[i + 0]) );
  }
  i768.materialFlags = i778
  return i768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i783 = data
  i782.name = i783[0]
  i782.value = i783[1]
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i787 = data
  i786.name = i787[0]
  i786.value = new pc.Color(i787[1], i787[2], i787[3], i787[4])
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i791 = data
  i790.name = i791[0]
  i790.value = new pc.Vec4( i791[1], i791[2], i791[3], i791[4] )
  return i790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i795 = data
  i794.name = i795[0]
  request.r(i795[1], i795[2], 0, i794, 'value')
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i799 = data
  i798.name = i799[0]
  i798.enabled = !!i799[1]
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i801 = data
  i800.name = i801[0]
  i800.width = i801[1]
  i800.height = i801[2]
  i800.mipmapCount = i801[3]
  i800.anisoLevel = i801[4]
  i800.filterMode = i801[5]
  i800.hdr = !!i801[6]
  i800.format = i801[7]
  i800.wrapMode = i801[8]
  i800.alphaIsTransparency = !!i801[9]
  i800.alphaSource = i801[10]
  i800.graphicsFormat = i801[11]
  i800.sRGBTexture = !!i801[12]
  i800.desiredColorSpace = i801[13]
  i800.wrapU = i801[14]
  i800.wrapV = i801[15]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i803 = data
  i802.name = i803[0]
  i802.halfPrecision = !!i803[1]
  i802.useSimplification = !!i803[2]
  i802.useUInt32IndexFormat = !!i803[3]
  i802.vertexCount = i803[4]
  i802.aabb = i803[5]
  var i805 = i803[6]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( !!i805[i + 0] );
  }
  i802.streams = i804
  i802.vertices = i803[7]
  var i807 = i803[8]
  var i806 = []
  for(var i = 0; i < i807.length; i += 1) {
    i806.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i807[i + 0]) );
  }
  i802.subMeshes = i806
  var i809 = i803[9]
  var i808 = []
  for(var i = 0; i < i809.length; i += 16) {
    i808.push( new pc.Mat4().setData(i809[i + 0], i809[i + 1], i809[i + 2], i809[i + 3],  i809[i + 4], i809[i + 5], i809[i + 6], i809[i + 7],  i809[i + 8], i809[i + 9], i809[i + 10], i809[i + 11],  i809[i + 12], i809[i + 13], i809[i + 14], i809[i + 15]) );
  }
  i802.bindposes = i808
  var i811 = i803[10]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i811[i + 0]) );
  }
  i802.blendShapes = i810
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i817 = data
  i816.triangles = i817[0]
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i823 = data
  i822.name = i823[0]
  var i825 = i823[1]
  var i824 = []
  for(var i = 0; i < i825.length; i += 1) {
    i824.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i825[i + 0]) );
  }
  i822.frames = i824
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i827 = data
  i826.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i827[0], i826.main)
  i826.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i827[1], i826.colorBySpeed)
  i826.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i827[2], i826.colorOverLifetime)
  i826.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i827[3], i826.emission)
  i826.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i827[4], i826.rotationBySpeed)
  i826.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i827[5], i826.rotationOverLifetime)
  i826.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i827[6], i826.shape)
  i826.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i827[7], i826.sizeBySpeed)
  i826.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i827[8], i826.sizeOverLifetime)
  i826.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i827[9], i826.textureSheetAnimation)
  i826.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i827[10], i826.velocityOverLifetime)
  i826.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i827[11], i826.noise)
  i826.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i827[12], i826.inheritVelocity)
  i826.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i827[13], i826.forceOverLifetime)
  i826.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i827[14], i826.limitVelocityOverLifetime)
  i826.useAutoRandomSeed = !!i827[15]
  i826.randomSeed = i827[16]
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i828 = root || new pc.ParticleSystemMain()
  var i829 = data
  i828.duration = i829[0]
  i828.loop = !!i829[1]
  i828.prewarm = !!i829[2]
  i828.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[3], i828.startDelay)
  i828.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[4], i828.startLifetime)
  i828.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[5], i828.startSpeed)
  i828.startSize3D = !!i829[6]
  i828.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[7], i828.startSizeX)
  i828.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[8], i828.startSizeY)
  i828.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[9], i828.startSizeZ)
  i828.startRotation3D = !!i829[10]
  i828.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[11], i828.startRotationX)
  i828.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[12], i828.startRotationY)
  i828.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[13], i828.startRotationZ)
  i828.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i829[14], i828.startColor)
  i828.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i829[15], i828.gravityModifier)
  i828.simulationSpace = i829[16]
  request.r(i829[17], i829[18], 0, i828, 'customSimulationSpace')
  i828.simulationSpeed = i829[19]
  i828.useUnscaledTime = !!i829[20]
  i828.scalingMode = i829[21]
  i828.playOnAwake = !!i829[22]
  i828.maxParticles = i829[23]
  i828.emitterVelocityMode = i829[24]
  i828.stopAction = i829[25]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i830 = root || new pc.MinMaxCurve()
  var i831 = data
  i830.mode = i831[0]
  i830.curveMin = new pc.AnimationCurve( { keys_flow: i831[1] } )
  i830.curveMax = new pc.AnimationCurve( { keys_flow: i831[2] } )
  i830.curveMultiplier = i831[3]
  i830.constantMin = i831[4]
  i830.constantMax = i831[5]
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i832 = root || new pc.MinMaxGradient()
  var i833 = data
  i832.mode = i833[0]
  i832.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i833[1], i832.gradientMin)
  i832.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i833[2], i832.gradientMax)
  i832.colorMin = new pc.Color(i833[3], i833[4], i833[5], i833[6])
  i832.colorMax = new pc.Color(i833[7], i833[8], i833[9], i833[10])
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i835 = data
  i834.mode = i835[0]
  var i837 = i835[1]
  var i836 = []
  for(var i = 0; i < i837.length; i += 1) {
    i836.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i837[i + 0]) );
  }
  i834.colorKeys = i836
  var i839 = i835[2]
  var i838 = []
  for(var i = 0; i < i839.length; i += 1) {
    i838.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i839[i + 0]) );
  }
  i834.alphaKeys = i838
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i840 = root || new pc.ParticleSystemColorBySpeed()
  var i841 = data
  i840.enabled = !!i841[0]
  i840.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i841[1], i840.color)
  i840.range = new pc.Vec2( i841[2], i841[3] )
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i844 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i845 = data
  i844.color = new pc.Color(i845[0], i845[1], i845[2], i845[3])
  i844.time = i845[4]
  return i844
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i849 = data
  i848.alpha = i849[0]
  i848.time = i849[1]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i850 = root || new pc.ParticleSystemColorOverLifetime()
  var i851 = data
  i850.enabled = !!i851[0]
  i850.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i851[1], i850.color)
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i852 = root || new pc.ParticleSystemEmitter()
  var i853 = data
  i852.enabled = !!i853[0]
  i852.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[1], i852.rateOverTime)
  i852.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i853[2], i852.rateOverDistance)
  var i855 = i853[3]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i855[i + 0]) );
  }
  i852.bursts = i854
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i858 = root || new pc.ParticleSystemBurst()
  var i859 = data
  i858.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i859[0], i858.count)
  i858.cycleCount = i859[1]
  i858.minCount = i859[2]
  i858.maxCount = i859[3]
  i858.repeatInterval = i859[4]
  i858.time = i859[5]
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i860 = root || new pc.ParticleSystemRotationBySpeed()
  var i861 = data
  i860.enabled = !!i861[0]
  i860.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[1], i860.x)
  i860.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[2], i860.y)
  i860.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i861[3], i860.z)
  i860.separateAxes = !!i861[4]
  i860.range = new pc.Vec2( i861[5], i861[6] )
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i862 = root || new pc.ParticleSystemRotationOverLifetime()
  var i863 = data
  i862.enabled = !!i863[0]
  i862.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[1], i862.x)
  i862.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[2], i862.y)
  i862.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i863[3], i862.z)
  i862.separateAxes = !!i863[4]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i864 = root || new pc.ParticleSystemShape()
  var i865 = data
  i864.enabled = !!i865[0]
  i864.shapeType = i865[1]
  i864.randomDirectionAmount = i865[2]
  i864.sphericalDirectionAmount = i865[3]
  i864.randomPositionAmount = i865[4]
  i864.alignToDirection = !!i865[5]
  i864.radius = i865[6]
  i864.radiusMode = i865[7]
  i864.radiusSpread = i865[8]
  i864.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[9], i864.radiusSpeed)
  i864.radiusThickness = i865[10]
  i864.angle = i865[11]
  i864.length = i865[12]
  i864.boxThickness = new pc.Vec3( i865[13], i865[14], i865[15] )
  i864.meshShapeType = i865[16]
  request.r(i865[17], i865[18], 0, i864, 'mesh')
  request.r(i865[19], i865[20], 0, i864, 'meshRenderer')
  request.r(i865[21], i865[22], 0, i864, 'skinnedMeshRenderer')
  i864.useMeshMaterialIndex = !!i865[23]
  i864.meshMaterialIndex = i865[24]
  i864.useMeshColors = !!i865[25]
  i864.normalOffset = i865[26]
  i864.arc = i865[27]
  i864.arcMode = i865[28]
  i864.arcSpread = i865[29]
  i864.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i865[30], i864.arcSpeed)
  i864.donutRadius = i865[31]
  i864.position = new pc.Vec3( i865[32], i865[33], i865[34] )
  i864.rotation = new pc.Vec3( i865[35], i865[36], i865[37] )
  i864.scale = new pc.Vec3( i865[38], i865[39], i865[40] )
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i866 = root || new pc.ParticleSystemSizeBySpeed()
  var i867 = data
  i866.enabled = !!i867[0]
  i866.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[1], i866.x)
  i866.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[2], i866.y)
  i866.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i867[3], i866.z)
  i866.separateAxes = !!i867[4]
  i866.range = new pc.Vec2( i867[5], i867[6] )
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i868 = root || new pc.ParticleSystemSizeOverLifetime()
  var i869 = data
  i868.enabled = !!i869[0]
  i868.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[1], i868.x)
  i868.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[2], i868.y)
  i868.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i869[3], i868.z)
  i868.separateAxes = !!i869[4]
  return i868
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i870 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i871 = data
  i870.enabled = !!i871[0]
  i870.mode = i871[1]
  i870.animation = i871[2]
  i870.numTilesX = i871[3]
  i870.numTilesY = i871[4]
  i870.useRandomRow = !!i871[5]
  i870.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[6], i870.frameOverTime)
  i870.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i871[7], i870.startFrame)
  i870.cycleCount = i871[8]
  i870.rowIndex = i871[9]
  i870.flipU = i871[10]
  i870.flipV = i871[11]
  i870.spriteCount = i871[12]
  var i873 = i871[13]
  var i872 = []
  for(var i = 0; i < i873.length; i += 2) {
  request.r(i873[i + 0], i873[i + 1], 2, i872, '')
  }
  i870.sprites = i872
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i876 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i877 = data
  i876.enabled = !!i877[0]
  i876.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[1], i876.x)
  i876.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[2], i876.y)
  i876.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[3], i876.z)
  i876.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[4], i876.radial)
  i876.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[5], i876.speedModifier)
  i876.space = i877[6]
  i876.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[7], i876.orbitalX)
  i876.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[8], i876.orbitalY)
  i876.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[9], i876.orbitalZ)
  i876.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[10], i876.orbitalOffsetX)
  i876.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[11], i876.orbitalOffsetY)
  i876.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i877[12], i876.orbitalOffsetZ)
  return i876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i878 = root || new pc.ParticleSystemNoise()
  var i879 = data
  i878.enabled = !!i879[0]
  i878.separateAxes = !!i879[1]
  i878.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[2], i878.strengthX)
  i878.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[3], i878.strengthY)
  i878.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[4], i878.strengthZ)
  i878.frequency = i879[5]
  i878.damping = !!i879[6]
  i878.octaveCount = i879[7]
  i878.octaveMultiplier = i879[8]
  i878.octaveScale = i879[9]
  i878.quality = i879[10]
  i878.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[11], i878.scrollSpeed)
  i878.scrollSpeedMultiplier = i879[12]
  i878.remapEnabled = !!i879[13]
  i878.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[14], i878.remapX)
  i878.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[15], i878.remapY)
  i878.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[16], i878.remapZ)
  i878.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[17], i878.positionAmount)
  i878.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[18], i878.rotationAmount)
  i878.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i879[19], i878.sizeAmount)
  return i878
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i880 = root || new pc.ParticleSystemInheritVelocity()
  var i881 = data
  i880.enabled = !!i881[0]
  i880.mode = i881[1]
  i880.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i881[2], i880.curve)
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i882 = root || new pc.ParticleSystemForceOverLifetime()
  var i883 = data
  i882.enabled = !!i883[0]
  i882.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[1], i882.x)
  i882.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[2], i882.y)
  i882.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i883[3], i882.z)
  i882.space = i883[4]
  i882.randomized = !!i883[5]
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i884 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i885 = data
  i884.enabled = !!i885[0]
  i884.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[1], i884.limit)
  i884.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[2], i884.limitX)
  i884.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[3], i884.limitY)
  i884.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[4], i884.limitZ)
  i884.dampen = i885[5]
  i884.separateAxes = !!i885[6]
  i884.space = i885[7]
  i884.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i885[8], i884.drag)
  i884.multiplyDragByParticleSize = !!i885[9]
  i884.multiplyDragByParticleVelocity = !!i885[10]
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i887 = data
  request.r(i887[0], i887[1], 0, i886, 'mesh')
  i886.meshCount = i887[2]
  i886.activeVertexStreamsCount = i887[3]
  i886.alignment = i887[4]
  i886.renderMode = i887[5]
  i886.sortMode = i887[6]
  i886.lengthScale = i887[7]
  i886.velocityScale = i887[8]
  i886.cameraVelocityScale = i887[9]
  i886.normalDirection = i887[10]
  i886.sortingFudge = i887[11]
  i886.minParticleSize = i887[12]
  i886.maxParticleSize = i887[13]
  i886.pivot = new pc.Vec3( i887[14], i887[15], i887[16] )
  request.r(i887[17], i887[18], 0, i886, 'trailMaterial')
  i886.applyActiveColorSpace = !!i887[19]
  i886.enabled = !!i887[20]
  request.r(i887[21], i887[22], 0, i886, 'sharedMaterial')
  var i889 = i887[23]
  var i888 = []
  for(var i = 0; i < i889.length; i += 2) {
  request.r(i889[i + 0], i889[i + 1], 2, i888, '')
  }
  i886.sharedMaterials = i888
  i886.receiveShadows = !!i887[24]
  i886.shadowCastingMode = i887[25]
  i886.sortingLayerID = i887[26]
  i886.sortingOrder = i887[27]
  i886.lightmapIndex = i887[28]
  i886.lightmapSceneIndex = i887[29]
  i886.lightmapScaleOffset = new pc.Vec4( i887[30], i887[31], i887[32], i887[33] )
  i886.lightProbeUsage = i887[34]
  i886.reflectionProbeUsage = i887[35]
  return i886
}

Deserializers["FindMonsterManager"] = function (request, data, root) {
  var i890 = root || request.c( 'FindMonsterManager' )
  var i891 = data
  request.r(i891[0], i891[1], 0, i890, 'database')
  var i893 = i891[2]
  var i892 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i893.length; i += 2) {
  request.r(i893[i + 0], i893[i + 1], 1, i892, '')
  }
  i890.listRespawn = i892
  request.r(i891[3], i891[4], 0, i890, 'playerTransform')
  request.r(i891[5], i891[6], 0, i890, 'targetTutorial')
  request.r(i891[7], i891[8], 0, i890, 'arrowTut')
  i890.guideToNext = !!i891[9]
  var i895 = i891[10]
  var i894 = new (System.Collections.Generic.List$1(Bridge.ns('HiddenMonster')))
  for(var i = 0; i < i895.length; i += 2) {
  request.r(i895[i + 0], i895[i + 1], 1, i894, '')
  }
  i890.monsters = i894
  i890.playerTouchSize = new pc.Vec3( i891[11], i891[12], i891[13] )
  request.r(i891[14], i891[15], 0, i890, 'hiddenMonsterPanel')
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i901 = data
  i900.textureMode = i901[0]
  i900.alignment = i901[1]
  i900.widthCurve = new pc.AnimationCurve( { keys_flow: i901[2] } )
  i900.colorGradient = i901[3] ? new pc.ColorGradient(i901[3][0], i901[3][1], i901[3][2]) : null
  var i903 = i901[4]
  var i902 = []
  for(var i = 0; i < i903.length; i += 3) {
    i902.push( new pc.Vec3( i903[i + 0], i903[i + 1], i903[i + 2] ) );
  }
  i900.positions = i902
  i900.positionCount = i901[5]
  i900.widthMultiplier = i901[6]
  i900.startWidth = i901[7]
  i900.endWidth = i901[8]
  i900.numCornerVertices = i901[9]
  i900.numCapVertices = i901[10]
  i900.useWorldSpace = !!i901[11]
  i900.loop = !!i901[12]
  i900.startColor = new pc.Color(i901[13], i901[14], i901[15], i901[16])
  i900.endColor = new pc.Color(i901[17], i901[18], i901[19], i901[20])
  i900.generateLightingData = !!i901[21]
  i900.enabled = !!i901[22]
  request.r(i901[23], i901[24], 0, i900, 'sharedMaterial')
  var i905 = i901[25]
  var i904 = []
  for(var i = 0; i < i905.length; i += 2) {
  request.r(i905[i + 0], i905[i + 1], 2, i904, '')
  }
  i900.sharedMaterials = i904
  i900.receiveShadows = !!i901[26]
  i900.shadowCastingMode = i901[27]
  i900.sortingLayerID = i901[28]
  i900.sortingOrder = i901[29]
  i900.lightmapIndex = i901[30]
  i900.lightmapSceneIndex = i901[31]
  i900.lightmapScaleOffset = new pc.Vec4( i901[32], i901[33], i901[34], i901[35] )
  i900.lightProbeUsage = i901[36]
  i900.reflectionProbeUsage = i901[37]
  return i900
}

Deserializers["TurtorialArrow"] = function (request, data, root) {
  var i908 = root || request.c( 'TurtorialArrow' )
  var i909 = data
  request.r(i909[0], i909[1], 0, i908, 'lineRenderer')
  i908.offset = new pc.Vec3( i909[2], i909[3], i909[4] )
  i908.planetSegments = i909[5]
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i911 = data
  request.r(i911[0], i911[1], 0, i910, 'animatorController')
  request.r(i911[2], i911[3], 0, i910, 'avatar')
  i910.updateMode = i911[4]
  i910.hasTransformHierarchy = !!i911[5]
  i910.applyRootMotion = !!i911[6]
  var i913 = i911[7]
  var i912 = []
  for(var i = 0; i < i913.length; i += 2) {
  request.r(i913[i + 0], i913[i + 1], 2, i912, '')
  }
  i910.humanBones = i912
  i910.enabled = !!i911[8]
  return i910
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i917 = data
  request.r(i917[0], i917[1], 0, i916, 'clip')
  request.r(i917[2], i917[3], 0, i916, 'outputAudioMixerGroup')
  i916.playOnAwake = !!i917[4]
  i916.loop = !!i917[5]
  i916.time = i917[6]
  i916.volume = i917[7]
  i916.pitch = i917[8]
  i916.enabled = !!i917[9]
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i919 = data
  i918.pivot = new pc.Vec2( i919[0], i919[1] )
  i918.anchorMin = new pc.Vec2( i919[2], i919[3] )
  i918.anchorMax = new pc.Vec2( i919[4], i919[5] )
  i918.sizeDelta = new pc.Vec2( i919[6], i919[7] )
  i918.anchoredPosition3D = new pc.Vec3( i919[8], i919[9], i919[10] )
  i918.rotation = new pc.Quat(i919[11], i919[12], i919[13], i919[14])
  i918.scale = new pc.Vec3( i919[15], i919[16], i919[17] )
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i920 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i921 = data
  i920.planeDistance = i921[0]
  i920.referencePixelsPerUnit = i921[1]
  i920.isFallbackOverlay = !!i921[2]
  i920.renderMode = i921[3]
  i920.renderOrder = i921[4]
  i920.sortingLayerName = i921[5]
  i920.sortingOrder = i921[6]
  i920.scaleFactor = i921[7]
  request.r(i921[8], i921[9], 0, i920, 'worldCamera')
  i920.overrideSorting = !!i921[10]
  i920.pixelPerfect = !!i921[11]
  i920.targetDisplay = i921[12]
  i920.overridePixelPerfect = !!i921[13]
  i920.enabled = !!i921[14]
  return i920
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i922 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i923 = data
  i922.m_UiScaleMode = i923[0]
  i922.m_ReferencePixelsPerUnit = i923[1]
  i922.m_ScaleFactor = i923[2]
  i922.m_ReferenceResolution = new pc.Vec2( i923[3], i923[4] )
  i922.m_ScreenMatchMode = i923[5]
  i922.m_MatchWidthOrHeight = i923[6]
  i922.m_PhysicalUnit = i923[7]
  i922.m_FallbackScreenDPI = i923[8]
  i922.m_DefaultSpriteDPI = i923[9]
  i922.m_DynamicPixelsPerUnit = i923[10]
  i922.m_PresetInfoIsWorld = !!i923[11]
  return i922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i925 = data
  i924.m_Alpha = i925[0]
  i924.m_Interactable = !!i925[1]
  i924.m_BlocksRaycasts = !!i925[2]
  i924.m_IgnoreParentGroups = !!i925[3]
  i924.enabled = !!i925[4]
  return i924
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i926 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i927 = data
  i926.m_IgnoreReversedGraphics = !!i927[0]
  i926.m_BlockingObjects = i927[1]
  i926.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i927[2] )
  return i926
}

Deserializers["HiddenMonsterPanel"] = function (request, data, root) {
  var i928 = root || request.c( 'HiddenMonsterPanel' )
  var i929 = data
  request.r(i929[0], i929[1], 0, i928, 'icon')
  request.r(i929[2], i929[3], 0, i928, 'nameText')
  request.r(i929[4], i929[5], 0, i928, 'rarityText')
  request.r(i929[6], i929[7], 0, i928, 'card')
  i928.openSound = request.d('FMAudio', i929[8], i928.openSound)
  i928.autoHide = i929[9]
  request.r(i929[10], i929[11], 0, i928, 'tutorFinger')
  request.r(i929[12], i929[13], 0, i928, 'popRoot')
  i928.popDuration = i929[14]
  return i928
}

Deserializers["FMAudio"] = function (request, data, root) {
  var i930 = root || request.c( 'FMAudio' )
  var i931 = data
  request.r(i931[0], i931[1], 0, i930, 'clip')
  i930.channel = i931[2]
  i930.volume = i931[3]
  return i930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i933 = data
  i932.cullTransparentMesh = !!i933[0]
  return i932
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i934 = root || request.c( 'UnityEngine.UI.Image' )
  var i935 = data
  request.r(i935[0], i935[1], 0, i934, 'm_Sprite')
  i934.m_Type = i935[2]
  i934.m_PreserveAspect = !!i935[3]
  i934.m_FillCenter = !!i935[4]
  i934.m_FillMethod = i935[5]
  i934.m_FillAmount = i935[6]
  i934.m_FillClockwise = !!i935[7]
  i934.m_FillOrigin = i935[8]
  i934.m_UseSpriteMesh = !!i935[9]
  i934.m_PixelsPerUnitMultiplier = i935[10]
  request.r(i935[11], i935[12], 0, i934, 'm_Material')
  i934.m_Maskable = !!i935[13]
  i934.m_Color = new pc.Color(i935[14], i935[15], i935[16], i935[17])
  i934.m_RaycastTarget = !!i935[18]
  i934.m_RaycastPadding = new pc.Vec4( i935[19], i935[20], i935[21], i935[22] )
  return i934
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i936 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i937 = data
  i936.m_hasFontAssetChanged = !!i937[0]
  request.r(i937[1], i937[2], 0, i936, 'm_baseMaterial')
  i936.m_maskOffset = new pc.Vec4( i937[3], i937[4], i937[5], i937[6] )
  i936.m_text = i937[7]
  i936.m_isRightToLeft = !!i937[8]
  request.r(i937[9], i937[10], 0, i936, 'm_fontAsset')
  request.r(i937[11], i937[12], 0, i936, 'm_sharedMaterial')
  var i939 = i937[13]
  var i938 = []
  for(var i = 0; i < i939.length; i += 2) {
  request.r(i939[i + 0], i939[i + 1], 2, i938, '')
  }
  i936.m_fontSharedMaterials = i938
  request.r(i937[14], i937[15], 0, i936, 'm_fontMaterial')
  var i941 = i937[16]
  var i940 = []
  for(var i = 0; i < i941.length; i += 2) {
  request.r(i941[i + 0], i941[i + 1], 2, i940, '')
  }
  i936.m_fontMaterials = i940
  i936.m_fontColor32 = UnityEngine.Color32.ConstructColor(i937[17], i937[18], i937[19], i937[20])
  i936.m_fontColor = new pc.Color(i937[21], i937[22], i937[23], i937[24])
  i936.m_enableVertexGradient = !!i937[25]
  i936.m_colorMode = i937[26]
  i936.m_fontColorGradient = request.d('TMPro.VertexGradient', i937[27], i936.m_fontColorGradient)
  request.r(i937[28], i937[29], 0, i936, 'm_fontColorGradientPreset')
  request.r(i937[30], i937[31], 0, i936, 'm_spriteAsset')
  i936.m_tintAllSprites = !!i937[32]
  request.r(i937[33], i937[34], 0, i936, 'm_StyleSheet')
  i936.m_TextStyleHashCode = i937[35]
  i936.m_overrideHtmlColors = !!i937[36]
  i936.m_faceColor = UnityEngine.Color32.ConstructColor(i937[37], i937[38], i937[39], i937[40])
  i936.m_fontSize = i937[41]
  i936.m_fontSizeBase = i937[42]
  i936.m_fontWeight = i937[43]
  i936.m_enableAutoSizing = !!i937[44]
  i936.m_fontSizeMin = i937[45]
  i936.m_fontSizeMax = i937[46]
  i936.m_fontStyle = i937[47]
  i936.m_HorizontalAlignment = i937[48]
  i936.m_VerticalAlignment = i937[49]
  i936.m_textAlignment = i937[50]
  i936.m_characterSpacing = i937[51]
  i936.m_characterHorizontalScale = i937[52]
  i936.m_wordSpacing = i937[53]
  i936.m_lineSpacing = i937[54]
  i936.m_lineSpacingMax = i937[55]
  i936.m_paragraphSpacing = i937[56]
  i936.m_charWidthMaxAdj = i937[57]
  i936.m_TextWrappingMode = i937[58]
  i936.m_wordWrappingRatios = i937[59]
  i936.m_overflowMode = i937[60]
  request.r(i937[61], i937[62], 0, i936, 'm_linkedTextComponent')
  request.r(i937[63], i937[64], 0, i936, 'parentLinkedComponent')
  i936.m_enableKerning = !!i937[65]
  var i943 = i937[66]
  var i942 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i943.length; i += 1) {
    i942.add(i943[i + 0]);
  }
  i936.m_ActiveFontFeatures = i942
  i936.m_enableExtraPadding = !!i937[67]
  i936.checkPaddingRequired = !!i937[68]
  i936.m_isRichText = !!i937[69]
  i936.m_parseCtrlCharacters = !!i937[70]
  i936.m_isOrthographic = !!i937[71]
  i936.m_isCullingEnabled = !!i937[72]
  i936.m_horizontalMapping = i937[73]
  i936.m_verticalMapping = i937[74]
  i936.m_uvLineOffset = i937[75]
  i936.m_geometrySortingOrder = i937[76]
  i936.m_IsTextObjectScaleStatic = !!i937[77]
  i936.m_VertexBufferAutoSizeReduction = !!i937[78]
  i936.m_useMaxVisibleDescender = !!i937[79]
  i936.m_pageToDisplay = i937[80]
  i936.m_margin = new pc.Vec4( i937[81], i937[82], i937[83], i937[84] )
  i936.m_isUsingLegacyAnimationComponent = !!i937[85]
  i936.m_isVolumetricText = !!i937[86]
  request.r(i937[87], i937[88], 0, i936, 'm_Material')
  i936.m_EmojiFallbackSupport = !!i937[89]
  i936.m_Maskable = !!i937[90]
  i936.m_Color = new pc.Color(i937[91], i937[92], i937[93], i937[94])
  i936.m_RaycastTarget = !!i937[95]
  i936.m_RaycastPadding = new pc.Vec4( i937[96], i937[97], i937[98], i937[99] )
  return i936
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i944 = root || request.c( 'TMPro.VertexGradient' )
  var i945 = data
  i944.topLeft = new pc.Color(i945[0], i945[1], i945[2], i945[3])
  i944.topRight = new pc.Color(i945[4], i945[5], i945[6], i945[7])
  i944.bottomLeft = new pc.Color(i945[8], i945[9], i945[10], i945[11])
  i944.bottomRight = new pc.Color(i945[12], i945[13], i945[14], i945[15])
  return i944
}

Deserializers["UIRays"] = function (request, data, root) {
  var i948 = root || request.c( 'UIRays' )
  var i949 = data
  var i951 = i949[0]
  var i950 = []
  for(var i = 0; i < i951.length; i += 2) {
  request.r(i951[i + 0], i951[i + 1], 2, i950, '')
  }
  i948.rays = i950
  i948.lifetime = i949[1]
  i948.rate = i949[2]
  i948.startScale = i949[3]
  i948.maxAlpha = i949[4]
  return i948
}

Deserializers["GameButton"] = function (request, data, root) {
  var i954 = root || request.c( 'GameButton' )
  var i955 = data
  request.r(i955[0], i955[1], 0, i954, 'background')
  request.r(i955[2], i955[3], 0, i954, 'icon')
  request.r(i955[4], i955[5], 0, i954, 'title')
  i954.scale = new pc.Vec3( i955[6], i955[7], i955[8] )
  i954.pressAudio = request.d('FMAudio', i955[9], i954.pressAudio)
  i954.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i955[10], i954.m_OnClick)
  i954.m_Navigation = request.d('UnityEngine.UI.Navigation', i955[11], i954.m_Navigation)
  i954.m_Transition = i955[12]
  i954.m_Colors = request.d('UnityEngine.UI.ColorBlock', i955[13], i954.m_Colors)
  i954.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i955[14], i954.m_SpriteState)
  i954.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i955[15], i954.m_AnimationTriggers)
  i954.m_Interactable = !!i955[16]
  request.r(i955[17], i955[18], 0, i954, 'm_TargetGraphic')
  return i954
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i956 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i957 = data
  i956.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i957[0], i956.m_PersistentCalls)
  return i956
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i959 = data
  var i961 = i959[0]
  var i960 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i961.length; i += 1) {
    i960.add(request.d('UnityEngine.Events.PersistentCall', i961[i + 0]));
  }
  i958.m_Calls = i960
  return i958
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i964 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i965 = data
  request.r(i965[0], i965[1], 0, i964, 'm_Target')
  i964.m_TargetAssemblyTypeName = i965[2]
  i964.m_MethodName = i965[3]
  i964.m_Mode = i965[4]
  i964.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i965[5], i964.m_Arguments)
  i964.m_CallState = i965[6]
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

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i969 = data
  i968.m_Mode = i969[0]
  i968.m_WrapAround = !!i969[1]
  request.r(i969[2], i969[3], 0, i968, 'm_SelectOnUp')
  request.r(i969[4], i969[5], 0, i968, 'm_SelectOnDown')
  request.r(i969[6], i969[7], 0, i968, 'm_SelectOnLeft')
  request.r(i969[8], i969[9], 0, i968, 'm_SelectOnRight')
  return i968
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i970 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i971 = data
  i970.m_NormalColor = new pc.Color(i971[0], i971[1], i971[2], i971[3])
  i970.m_HighlightedColor = new pc.Color(i971[4], i971[5], i971[6], i971[7])
  i970.m_PressedColor = new pc.Color(i971[8], i971[9], i971[10], i971[11])
  i970.m_SelectedColor = new pc.Color(i971[12], i971[13], i971[14], i971[15])
  i970.m_DisabledColor = new pc.Color(i971[16], i971[17], i971[18], i971[19])
  i970.m_ColorMultiplier = i971[20]
  i970.m_FadeDuration = i971[21]
  return i970
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i972 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i973 = data
  request.r(i973[0], i973[1], 0, i972, 'm_HighlightedSprite')
  request.r(i973[2], i973[3], 0, i972, 'm_PressedSprite')
  request.r(i973[4], i973[5], 0, i972, 'm_SelectedSprite')
  request.r(i973[6], i973[7], 0, i972, 'm_DisabledSprite')
  return i972
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i975 = data
  i974.m_NormalTrigger = i975[0]
  i974.m_HighlightedTrigger = i975[1]
  i974.m_PressedTrigger = i975[2]
  i974.m_SelectedTrigger = i975[3]
  i974.m_DisabledTrigger = i975[4]
  return i974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i976 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i977 = data
  i976.name = i977[0]
  i976.atlasId = i977[1]
  i976.mipmapCount = i977[2]
  i976.hdr = !!i977[3]
  i976.size = i977[4]
  i976.anisoLevel = i977[5]
  i976.filterMode = i977[6]
  var i979 = i977[7]
  var i978 = []
  for(var i = 0; i < i979.length; i += 4) {
    i978.push( UnityEngine.Rect.MinMaxRect(i979[i + 0], i979[i + 1], i979[i + 2], i979[i + 3]) );
  }
  i976.rects = i978
  i976.wrapU = i977[8]
  i976.wrapV = i977[9]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i983 = data
  i982.name = i983[0]
  i982.index = i983[1]
  i982.startup = !!i983[2]
  return i982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i985 = data
  i984.type = i985[0]
  i984.color = new pc.Color(i985[1], i985[2], i985[3], i985[4])
  i984.cullingMask = i985[5]
  i984.intensity = i985[6]
  i984.range = i985[7]
  i984.spotAngle = i985[8]
  i984.shadows = i985[9]
  i984.shadowNormalBias = i985[10]
  i984.shadowBias = i985[11]
  i984.shadowStrength = i985[12]
  i984.shadowResolution = i985[13]
  i984.lightmapBakeType = i985[14]
  i984.renderMode = i985[15]
  request.r(i985[16], i985[17], 0, i984, 'cookie')
  i984.cookieSize = i985[18]
  i984.shadowNearPlane = i985[19]
  i984.occlusionMaskChannel = i985[20]
  i984.isBaked = !!i985[21]
  i984.mixedLightingMode = i985[22]
  i984.enabled = !!i985[23]
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i987 = data
  i986.aspect = i987[0]
  i986.orthographic = !!i987[1]
  i986.orthographicSize = i987[2]
  i986.backgroundColor = new pc.Color(i987[3], i987[4], i987[5], i987[6])
  i986.nearClipPlane = i987[7]
  i986.farClipPlane = i987[8]
  i986.fieldOfView = i987[9]
  i986.depth = i987[10]
  i986.clearFlags = i987[11]
  i986.cullingMask = i987[12]
  i986.rect = i987[13]
  request.r(i987[14], i987[15], 0, i986, 'targetTexture')
  i986.usePhysicalProperties = !!i987[16]
  i986.focalLength = i987[17]
  i986.sensorSize = new pc.Vec2( i987[18], i987[19] )
  i986.lensShift = new pc.Vec2( i987[20], i987[21] )
  i986.gateFit = i987[22]
  i986.commandBufferCount = i987[23]
  i986.cameraType = i987[24]
  i986.enabled = !!i987[25]
  return i986
}

Deserializers["ScreenDeltaInputSystem"] = function (request, data, root) {
  var i988 = root || request.c( 'ScreenDeltaInputSystem' )
  var i989 = data
  return i988
}

Deserializers["MonsterProgressBar"] = function (request, data, root) {
  var i990 = root || request.c( 'MonsterProgressBar' )
  var i991 = data
  i990.countSceneMonsters = !!i991[0]
  i990.startFound = i991[1]
  i990.total = i991[2]
  request.r(i991[3], i991[4], 0, i990, 'fill')
  request.r(i991[5], i991[6], 0, i990, 'countText')
  request.r(i991[7], i991[8], 0, i990, 'icon')
  i990.fillSpeed = i991[9]
  return i990
}

Deserializers["StoryTextView"] = function (request, data, root) {
  var i992 = root || request.c( 'StoryTextView' )
  var i993 = data
  request.r(i993[0], i993[1], 0, i992, 'label')
  i992.popDuration = i993[2]
  i992.pulseAmount = i993[3]
  i992.pulseSpeed = i993[4]
  i992.fadeDuration = i993[5]
  return i992
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i994 = root || request.c( 'UnityEngine.UI.Button' )
  var i995 = data
  i994.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i995[0], i994.m_OnClick)
  i994.m_Navigation = request.d('UnityEngine.UI.Navigation', i995[1], i994.m_Navigation)
  i994.m_Transition = i995[2]
  i994.m_Colors = request.d('UnityEngine.UI.ColorBlock', i995[3], i994.m_Colors)
  i994.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i995[4], i994.m_SpriteState)
  i994.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i995[5], i994.m_AnimationTriggers)
  i994.m_Interactable = !!i995[6]
  request.r(i995[7], i995[8], 0, i994, 'm_TargetGraphic')
  return i994
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i996 = root || request.c( 'JumpButton' )
  var i997 = data
  request.r(i997[0], i997[1], 0, i996, 'character')
  return i996
}

Deserializers["PlayableJoystick"] = function (request, data, root) {
  var i998 = root || request.c( 'PlayableJoystick' )
  var i999 = data
  i998.handleRange = i999[0]
  i998.deadZone = i999[1]
  i998.floating = !!i999[2]
  request.r(i999[3], i999[4], 0, i998, 'background')
  request.r(i999[5], i999[6], 0, i998, 'knob')
  return i998
}

Deserializers["FMCharacter"] = function (request, data, root) {
  var i1000 = root || request.c( 'FMCharacter' )
  var i1001 = data
  request.r(i1001[0], i1001[1], 0, i1000, 'planetTransform')
  request.r(i1001[2], i1001[3], 0, i1000, 'animator')
  request.r(i1001[4], i1001[5], 0, i1000, 'joystick')
  i1000._rotationRate = i1001[6]
  i1000._maxWalkSpeed = i1001[7]
  i1000._maxAcceleration = i1001[8]
  i1000._brakingDecelerationWalking = i1001[9]
  i1000._airControl = i1001[10]
  i1000._jumpImpulse = i1001[11]
  i1000._gravity = new pc.Vec3( i1001[12], i1001[13], i1001[14] )
  i1000._gravityScale = i1001[15]
  request.r(i1001[16], i1001[17], 0, i1000, '_camera')
  i1000.jumpSound = request.d('FMAudio', i1001[18], i1000.jumpSound)
  i1000.stepHeight = i1001[19]
  i1000.wallNormalY = i1001[20]
  return i1000
}

Deserializers["FM3rdInput"] = function (request, data, root) {
  var i1002 = root || request.c( 'FM3rdInput' )
  var i1003 = data
  request.r(i1003[0], i1003[1], 0, i1002, 'followTarget')
  i1002.followDistance = i1003[2]
  i1002.followMinDistance = i1003[3]
  i1002.followMaxDistance = i1003[4]
  i1002.maxPitch = i1003[5]
  i1002.minPitch = i1003[6]
  i1002.invertLook = !!i1003[7]
  i1002.lookSensitivity = new pc.Vec2( i1003[8], i1003[9] )
  request.r(i1003[10], i1003[11], 0, i1002, 'planetTransform')
  i1002.cameraDistance = i1003[12]
  i1002.cameraRadius = i1003[13]
  i1002.cameraReturnSpeed = i1003[14]
  request.r(i1003[15], i1003[16], 0, i1002, 'cam')
  request.r(i1003[17], i1003[18], 0, i1002, 'lookArea')
  i1002.extraRoll = i1003[19]
  i1002.autoReturnDelay = i1003[20]
  i1002.autoReturnSpeed = i1003[21]
  i1002.defaultPitch = i1003[22]
  i1002.enableAutoReturn = !!i1003[23]
  i1002.forwardSpeedMultiplier = i1003[24]
  i1002.backwardSpeedMultiplier = i1003[25]
  return i1002
}

Deserializers["FindMonsterPlayerControl"] = function (request, data, root) {
  var i1004 = root || request.c( 'FindMonsterPlayerControl' )
  var i1005 = data
  request.r(i1005[0], i1005[1], 0, i1004, 'playerSO')
  request.r(i1005[2], i1005[3], 0, i1004, 'playerBase')
  request.r(i1005[4], i1005[5], 0, i1004, 'morphRoot')
  request.r(i1005[6], i1005[7], 0, i1004, 'poopFx')
  request.r(i1005[8], i1005[9], 0, i1004, 'poopRoot')
  request.r(i1005[10], i1005[11], 0, i1004, 'trailSpeed')
  request.r(i1005[12], i1005[13], 0, i1004, 'baseAnimator')
  i1004.popSound = request.d('FMAudio', i1005[14], i1004.popSound)
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CharacterController"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CharacterController' )
  var i1007 = data
  i1006.enabled = !!i1007[0]
  i1006.center = new pc.Vec3( i1007[1], i1007[2], i1007[3] )
  i1006.radius = i1007[4]
  i1006.height = i1007[5]
  i1006.minMoveDistance = i1007[6]
  i1006.skinWidth = i1007[7]
  i1006.enableOverlapRecovery = !!i1007[8]
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1009 = data
  request.r(i1009[0], i1009[1], 0, i1008, 'sharedMesh')
  var i1011 = i1009[2]
  var i1010 = []
  for(var i = 0; i < i1011.length; i += 2) {
  request.r(i1011[i + 0], i1011[i + 1], 2, i1010, '')
  }
  i1008.bones = i1010
  i1008.updateWhenOffscreen = !!i1009[3]
  i1008.localBounds = i1009[4]
  request.r(i1009[5], i1009[6], 0, i1008, 'rootBone')
  var i1013 = i1009[7]
  var i1012 = []
  for(var i = 0; i < i1013.length; i += 1) {
    i1012.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1013[i + 0]) );
  }
  i1008.blendShapesWeights = i1012
  i1008.enabled = !!i1009[8]
  request.r(i1009[9], i1009[10], 0, i1008, 'sharedMaterial')
  var i1015 = i1009[11]
  var i1014 = []
  for(var i = 0; i < i1015.length; i += 2) {
  request.r(i1015[i + 0], i1015[i + 1], 2, i1014, '')
  }
  i1008.sharedMaterials = i1014
  i1008.receiveShadows = !!i1009[12]
  i1008.shadowCastingMode = i1009[13]
  i1008.sortingLayerID = i1009[14]
  i1008.sortingOrder = i1009[15]
  i1008.lightmapIndex = i1009[16]
  i1008.lightmapSceneIndex = i1009[17]
  i1008.lightmapScaleOffset = new pc.Vec4( i1009[18], i1009[19], i1009[20], i1009[21] )
  i1008.lightProbeUsage = i1009[22]
  i1008.reflectionProbeUsage = i1009[23]
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1019 = data
  i1018.weight = i1019[0]
  return i1018
}

Deserializers["CharacterFootstep"] = function (request, data, root) {
  var i1020 = root || request.c( 'CharacterFootstep' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'ecmCharacter')
  i1020.audioSource = request.d('FMAudio', i1021[2], i1020.audioSource)
  i1020.speed = i1021[3]
  return i1020
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1023 = data
  request.r(i1023[0], i1023[1], 0, i1022, 'm_FirstSelected')
  i1022.m_sendNavigationEvents = !!i1023[2]
  i1022.m_DragThreshold = i1023[3]
  return i1022
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1024 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1025 = data
  i1024.m_HorizontalAxis = i1025[0]
  i1024.m_VerticalAxis = i1025[1]
  i1024.m_SubmitButton = i1025[2]
  i1024.m_CancelButton = i1025[3]
  i1024.m_InputActionsPerSecond = i1025[4]
  i1024.m_RepeatDelay = i1025[5]
  i1024.m_ForceModuleActive = !!i1025[6]
  i1024.m_SendPointerHoverToParent = !!i1025[7]
  return i1024
}

Deserializers["PlayableAudio"] = function (request, data, root) {
  var i1026 = root || request.c( 'PlayableAudio' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'source')
  request.r(i1027[2], i1027[3], 0, i1026, 'buttonClick')
  return i1026
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1028 = root || request.c( 'LunaController' )
  var i1029 = data
  i1028.LimitTimePlay = !!i1029[0]
  i1028.TimePlay = i1029[1]
  i1028.TypeMorph1 = i1029[2]
  i1028.TypeMorph2 = i1029[3]
  i1028.TypeMorph3 = i1029[4]
  i1028.LimitClick = !!i1029[5]
  i1028.MaxClick = i1029[6]
  request.r(i1029[7], i1029[8], 0, i1028, 'BGM')
  request.r(i1029[9], i1029[10], 0, i1028, 'musicSource')
  i1028.musicVolume = i1029[11]
  var i1031 = i1029[12]
  var i1030 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Button')))
  for(var i = 0; i < i1031.length; i += 2) {
  request.r(i1031[i + 0], i1031[i + 1], 1, i1030, '')
  }
  i1028.CTA = i1030
  request.r(i1029[13], i1029[14], 0, i1028, 'endUI')
  request.r(i1029[15], i1029[16], 0, i1028, 'endCard')
  return i1028
}

Deserializers["ControlsTutorial"] = function (request, data, root) {
  var i1034 = root || request.c( 'ControlsTutorial' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'player')
  request.r(i1035[2], i1035[3], 0, i1034, 'look')
  request.r(i1035[4], i1035[5], 0, i1034, 'hand')
  request.r(i1035[6], i1035[7], 0, i1034, 'text')
  request.r(i1035[8], i1035[9], 0, i1034, 'viewFrom')
  request.r(i1035[10], i1035[11], 0, i1034, 'viewTo')
  request.r(i1035[12], i1035[13], 0, i1034, 'joystickRing')
  request.r(i1035[14], i1035[15], 0, i1034, 'jumpButton')
  i1034.viewText = i1035[16]
  i1034.moveText = i1035[17]
  i1034.jumpText = i1035[18]
  i1034.lookDegrees = i1035[19]
  i1034.moveDistance = i1035[20]
  i1034.jumps = i1035[21]
  i1034.jumpStep = !!i1035[22]
  i1034.startDelay = i1035[23]
  i1034.stepGap = i1035[24]
  i1034.swipeDuration = i1035[25]
  i1034.joystickSwipe = i1035[26]
  return i1034
}

Deserializers["HiddenMonster"] = function (request, data, root) {
  var i1036 = root || request.c( 'HiddenMonster' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'checkMark')
  request.r(i1037[2], i1037[3], 0, i1036, 'claimFx')
  i1036.collectOnTouch = !!i1037[4]
  return i1036
}

Deserializers["Billboard"] = function (request, data, root) {
  var i1038 = root || request.c( 'Billboard' )
  var i1039 = data
  i1038.distanceToBillborad = i1039[0]
  return i1038
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1041 = data
  i1040.color = new pc.Color(i1041[0], i1041[1], i1041[2], i1041[3])
  request.r(i1041[4], i1041[5], 0, i1040, 'sprite')
  i1040.flipX = !!i1041[6]
  i1040.flipY = !!i1041[7]
  i1040.drawMode = i1041[8]
  i1040.size = new pc.Vec2( i1041[9], i1041[10] )
  i1040.tileMode = i1041[11]
  i1040.adaptiveModeThreshold = i1041[12]
  i1040.maskInteraction = i1041[13]
  i1040.spriteSortPoint = i1041[14]
  i1040.enabled = !!i1041[15]
  request.r(i1041[16], i1041[17], 0, i1040, 'sharedMaterial')
  var i1043 = i1041[18]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 2) {
  request.r(i1043[i + 0], i1043[i + 1], 2, i1042, '')
  }
  i1040.sharedMaterials = i1042
  i1040.receiveShadows = !!i1041[19]
  i1040.shadowCastingMode = i1041[20]
  i1040.sortingLayerID = i1041[21]
  i1040.sortingOrder = i1041[22]
  i1040.lightmapIndex = i1041[23]
  i1040.lightmapSceneIndex = i1041[24]
  i1040.lightmapScaleOffset = new pc.Vec4( i1041[25], i1041[26], i1041[27], i1041[28] )
  i1040.lightProbeUsage = i1041[29]
  i1040.reflectionProbeUsage = i1041[30]
  return i1040
}

Deserializers["MorphUnlockedPanel"] = function (request, data, root) {
  var i1044 = root || request.c( 'MorphUnlockedPanel' )
  var i1045 = data
  var i1047 = i1045[0]
  var i1046 = []
  for(var i = 0; i < i1047.length; i += 1) {
    i1046.push( request.d('MorphUnlockedPanel+Card', i1047[i + 0]) );
  }
  i1044.cards = i1046
  request.r(i1045[1], i1045[2], 0, i1044, 'popRoot')
  i1044.popDuration = i1045[3]
  return i1044
}

Deserializers["MorphUnlockedPanel+Card"] = function (request, data, root) {
  var i1050 = root || request.c( 'MorphUnlockedPanel+Card' )
  var i1051 = data
  request.r(i1051[0], i1051[1], 0, i1050, 'background')
  request.r(i1051[2], i1051[3], 0, i1050, 'icon')
  request.r(i1051[4], i1051[5], 0, i1050, 'nameText')
  request.r(i1051[6], i1051[7], 0, i1050, 'rarityText')
  return i1050
}

Deserializers["MorphTapStory"] = function (request, data, root) {
  var i1052 = root || request.c( 'MorphTapStory' )
  var i1053 = data
  request.r(i1053[0], i1053[1], 0, i1052, 'player')
  request.r(i1053[2], i1053[3], 0, i1052, 'look')
  var i1055 = i1053[4]
  var i1054 = []
  for(var i = 0; i < i1055.length; i += 2) {
  request.r(i1055[i + 0], i1055[i + 1], 2, i1054, '')
  }
  i1052.morphs = i1054
  var i1057 = i1053[5]
  var i1056 = []
  for(var i = 0; i < i1057.length; i += 2) {
  request.r(i1057[i + 0], i1057[i + 1], 2, i1056, '')
  }
  i1052.morphOptions = i1056
  request.r(i1053[6], i1053[7], 0, i1052, 'progress')
  request.r(i1053[8], i1053[9], 0, i1052, 'startLookAt')
  i1052.startPitch = i1053[10]
  request.r(i1053[11], i1053[12], 0, i1052, 'storyText')
  request.r(i1053[13], i1053[14], 0, i1052, 'tapPrompt')
  request.r(i1053[15], i1053[16], 0, i1052, 'tapButton')
  request.r(i1053[17], i1053[18], 0, i1052, 'shine')
  i1052.unlockSound = request.d('FMAudio', i1053[19], i1052.unlockSound)
  i1052.showMorphCard = !!i1053[20]
  request.r(i1053[21], i1053[22], 0, i1052, 'finalPanel')
  request.r(i1053[23], i1053[24], 0, i1052, 'finalTitle')
  request.r(i1053[25], i1053[26], 0, i1052, 'confetti')
  i1052.finalSound = request.d('FMAudio', i1053[27], i1052.finalSound)
  i1052.introText = i1053[28]
  i1052.moreText = i1053[29]
  i1052.oneMoreText = i1053[30]
  i1052.finalText = i1053[31]
  i1052.introDelay = i1053[32]
  i1052.tapDistance = i1053[33]
  i1052.tapHeight = i1053[34]
  i1052.shrinkDuration = i1053[35]
  i1052.finalDuration = i1053[36]
  return i1052
}

Deserializers["ScaleYoyo"] = function (request, data, root) {
  var i1062 = root || request.c( 'ScaleYoyo' )
  var i1063 = data
  i1062.delay = i1063[0]
  i1062.duration = i1063[1]
  i1062.easeType = i1063[2]
  i1062.loops = i1063[3]
  i1062.loopType = i1063[4]
  i1062.animationType = i1063[5]
  i1062.endValueV3 = new pc.Vec3( i1063[6], i1063[7], i1063[8] )
  i1062.isRelative = !!i1063[9]
  i1062.autoPlay = !!i1063[10]
  return i1062
}

Deserializers["ConfettiBurst"] = function (request, data, root) {
  var i1064 = root || request.c( 'ConfettiBurst' )
  var i1065 = data
  request.r(i1065[0], i1065[1], 0, i1064, 'area')
  var i1067 = i1065[2]
  var i1066 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1067.length; i += 2) {
  request.r(i1067[i + 0], i1067[i + 1], 1, i1066, '')
  }
  i1064.pieces = i1066
  var i1069 = i1065[3]
  var i1068 = []
  for(var i = 0; i < i1069.length; i += 4) {
    i1068.push( new pc.Color(i1069[i + 0], i1069[i + 1], i1069[i + 2], i1069[i + 3]) );
  }
  i1064.pastel = i1068
  var i1071 = i1065[4]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 4) {
    i1070.push( new pc.Color(i1071[i + 0], i1071[i + 1], i1071[i + 2], i1071[i + 3]) );
  }
  i1064.vivid = i1070
  i1064.vividChance = i1065[5]
  i1064.speed = new pc.Vec2( i1065[6], i1065[7] )
  i1064.angle = new pc.Vec2( i1065[8], i1065[9] )
  i1064.startHeight = new pc.Vec2( i1065[10], i1065[11] )
  i1064.gravity = i1065[12]
  i1064.drag = i1065[13]
  i1064.lifetime = new pc.Vec2( i1065[14], i1065[15] )
  i1064.fadeTime = i1065[16]
  i1064.spinSpeed = new pc.Vec2( i1065[17], i1065[18] )
  i1064.flipSpeed = new pc.Vec2( i1065[19], i1065[20] )
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1076 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1077 = data
  i1076.ambientIntensity = i1077[0]
  i1076.reflectionIntensity = i1077[1]
  i1076.ambientMode = i1077[2]
  i1076.ambientLight = new pc.Color(i1077[3], i1077[4], i1077[5], i1077[6])
  i1076.ambientSkyColor = new pc.Color(i1077[7], i1077[8], i1077[9], i1077[10])
  i1076.ambientGroundColor = new pc.Color(i1077[11], i1077[12], i1077[13], i1077[14])
  i1076.ambientEquatorColor = new pc.Color(i1077[15], i1077[16], i1077[17], i1077[18])
  i1076.fogColor = new pc.Color(i1077[19], i1077[20], i1077[21], i1077[22])
  i1076.fogEndDistance = i1077[23]
  i1076.fogStartDistance = i1077[24]
  i1076.fogDensity = i1077[25]
  i1076.fog = !!i1077[26]
  request.r(i1077[27], i1077[28], 0, i1076, 'skybox')
  i1076.fogMode = i1077[29]
  var i1079 = i1077[30]
  var i1078 = []
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1079[i + 0]) );
  }
  i1076.lightmaps = i1078
  i1076.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1077[31], i1076.lightProbes)
  i1076.lightmapsMode = i1077[32]
  i1076.mixedBakeMode = i1077[33]
  i1076.environmentLightingMode = i1077[34]
  i1076.ambientProbe = new pc.SphericalHarmonicsL2(i1077[35])
  request.r(i1077[36], i1077[37], 0, i1076, 'customReflection')
  request.r(i1077[38], i1077[39], 0, i1076, 'defaultReflection')
  i1076.defaultReflectionMode = i1077[40]
  i1076.defaultReflectionResolution = i1077[41]
  i1076.sunLightObjectId = i1077[42]
  i1076.pixelLightCount = i1077[43]
  i1076.defaultReflectionHDR = !!i1077[44]
  i1076.hasLightDataAsset = !!i1077[45]
  i1076.hasManualGenerate = !!i1077[46]
  return i1076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1083 = data
  request.r(i1083[0], i1083[1], 0, i1082, 'lightmapColor')
  request.r(i1083[2], i1083[3], 0, i1082, 'lightmapDirection')
  request.r(i1083[4], i1083[5], 0, i1082, 'shadowMask')
  return i1082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1084 = root || new UnityEngine.LightProbes()
  var i1085 = data
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1090 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1091 = data
  var i1093 = i1091[0]
  var i1092 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1093[i + 0]));
  }
  i1090.ShaderCompilationErrors = i1092
  i1090.name = i1091[1]
  i1090.guid = i1091[2]
  var i1095 = i1091[3]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( i1095[i + 0] );
  }
  i1090.shaderDefinedKeywords = i1094
  var i1097 = i1091[4]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1097[i + 0]) );
  }
  i1090.passes = i1096
  var i1099 = i1091[5]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 1) {
    i1098.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1099[i + 0]) );
  }
  i1090.usePasses = i1098
  var i1101 = i1091[6]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 1) {
    i1100.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1101[i + 0]) );
  }
  i1090.defaultParameterValues = i1100
  request.r(i1091[7], i1091[8], 0, i1090, 'unityFallbackShader')
  i1090.readDepth = !!i1091[9]
  i1090.hasDepthOnlyPass = !!i1091[10]
  i1090.isCreatedByShaderGraph = !!i1091[11]
  i1090.disableBatching = !!i1091[12]
  i1090.compiled = !!i1091[13]
  return i1090
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1104 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1105 = data
  i1104.shaderName = i1105[0]
  i1104.errorMessage = i1105[1]
  return i1104
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1110 = root || new pc.UnityShaderPass()
  var i1111 = data
  i1110.id = i1111[0]
  i1110.subShaderIndex = i1111[1]
  i1110.name = i1111[2]
  i1110.passType = i1111[3]
  i1110.grabPassTextureName = i1111[4]
  i1110.usePass = !!i1111[5]
  i1110.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[6], i1110.zTest)
  i1110.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[7], i1110.zWrite)
  i1110.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[8], i1110.culling)
  i1110.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1111[9], i1110.blending)
  i1110.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1111[10], i1110.alphaBlending)
  i1110.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[11], i1110.colorWriteMask)
  i1110.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[12], i1110.offsetUnits)
  i1110.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[13], i1110.offsetFactor)
  i1110.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[14], i1110.stencilRef)
  i1110.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[15], i1110.stencilReadMask)
  i1110.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1111[16], i1110.stencilWriteMask)
  i1110.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1111[17], i1110.stencilOp)
  i1110.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1111[18], i1110.stencilOpFront)
  i1110.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1111[19], i1110.stencilOpBack)
  var i1113 = i1111[20]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1113[i + 0]) );
  }
  i1110.tags = i1112
  var i1115 = i1111[21]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( i1115[i + 0] );
  }
  i1110.passDefinedKeywords = i1114
  var i1117 = i1111[22]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1117[i + 0]) );
  }
  i1110.passDefinedKeywordGroups = i1116
  var i1119 = i1111[23]
  var i1118 = []
  for(var i = 0; i < i1119.length; i += 1) {
    i1118.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1119[i + 0]) );
  }
  i1110.variants = i1118
  var i1121 = i1111[24]
  var i1120 = []
  for(var i = 0; i < i1121.length; i += 1) {
    i1120.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1121[i + 0]) );
  }
  i1110.excludedVariants = i1120
  i1110.hasDepthReader = !!i1111[25]
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1123 = data
  i1122.val = i1123[0]
  i1122.name = i1123[1]
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1124 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1125 = data
  i1124.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1125[0], i1124.src)
  i1124.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1125[1], i1124.dst)
  i1124.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1125[2], i1124.op)
  return i1124
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1127 = data
  i1126.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[0], i1126.pass)
  i1126.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[1], i1126.fail)
  i1126.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[2], i1126.zFail)
  i1126.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1127[3], i1126.comp)
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1131 = data
  i1130.name = i1131[0]
  i1130.value = i1131[1]
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1135 = data
  var i1137 = i1135[0]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 1) {
    i1136.push( i1137[i + 0] );
  }
  i1134.keywords = i1136
  i1134.hasDiscard = !!i1135[1]
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1141 = data
  i1140.passId = i1141[0]
  i1140.subShaderIndex = i1141[1]
  var i1143 = i1141[2]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 1) {
    i1142.push( i1143[i + 0] );
  }
  i1140.keywords = i1142
  i1140.vertexProgram = i1141[3]
  i1140.fragmentProgram = i1141[4]
  i1140.exportedForWebGl2 = !!i1141[5]
  i1140.readDepth = !!i1141[6]
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1147 = data
  request.r(i1147[0], i1147[1], 0, i1146, 'shader')
  i1146.pass = i1147[2]
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1151 = data
  i1150.name = i1151[0]
  i1150.type = i1151[1]
  i1150.value = new pc.Vec4( i1151[2], i1151[3], i1151[4], i1151[5] )
  i1150.textureValue = i1151[6]
  i1150.shaderPropertyFlag = i1151[7]
  return i1150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1153 = data
  i1152.name = i1153[0]
  request.r(i1153[1], i1153[2], 0, i1152, 'texture')
  i1152.aabb = i1153[3]
  i1152.vertices = i1153[4]
  i1152.triangles = i1153[5]
  i1152.textureRect = UnityEngine.Rect.MinMaxRect(i1153[6], i1153[7], i1153[8], i1153[9])
  i1152.packedRect = UnityEngine.Rect.MinMaxRect(i1153[10], i1153[11], i1153[12], i1153[13])
  i1152.border = new pc.Vec4( i1153[14], i1153[15], i1153[16], i1153[17] )
  i1152.transparency = i1153[18]
  i1152.bounds = i1153[19]
  i1152.pixelsPerUnit = i1153[20]
  i1152.textureWidth = i1153[21]
  i1152.textureHeight = i1153[22]
  i1152.nativeSize = new pc.Vec2( i1153[23], i1153[24] )
  i1152.pivot = new pc.Vec2( i1153[25], i1153[26] )
  i1152.textureRectOffset = new pc.Vec2( i1153[27], i1153[28] )
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1155 = data
  i1154.name = i1155[0]
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1157 = data
  i1156.name = i1157[0]
  i1156.wrapMode = i1157[1]
  i1156.isLooping = !!i1157[2]
  i1156.length = i1157[3]
  var i1159 = i1157[4]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1159[i + 0]) );
  }
  i1156.curves = i1158
  var i1161 = i1157[5]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1161[i + 0]) );
  }
  i1156.events = i1160
  i1156.halfPrecision = !!i1157[6]
  i1156._frameRate = i1157[7]
  i1156.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1157[8], i1156.localBounds)
  i1156.hasMuscleCurves = !!i1157[9]
  var i1163 = i1157[10]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( i1163[i + 0] );
  }
  i1156.clipMuscleConstant = i1162
  i1156.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1157[11], i1156.clipBindingConstant)
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1166 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1167 = data
  i1166.path = i1167[0]
  i1166.hash = i1167[1]
  i1166.componentType = i1167[2]
  i1166.property = i1167[3]
  i1166.keys = i1167[4]
  var i1169 = i1167[5]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 1) {
    i1168.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1169[i + 0]) );
  }
  i1166.objectReferenceKeys = i1168
  return i1166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1173 = data
  i1172.time = i1173[0]
  request.r(i1173[1], i1173[2], 0, i1172, 'value')
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1177 = data
  i1176.functionName = i1177[0]
  i1176.floatParameter = i1177[1]
  i1176.intParameter = i1177[2]
  i1176.stringParameter = i1177[3]
  request.r(i1177[4], i1177[5], 0, i1176, 'objectReferenceParameter')
  i1176.time = i1177[6]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1179 = data
  i1178.center = new pc.Vec3( i1179[0], i1179[1], i1179[2] )
  i1178.extends = new pc.Vec3( i1179[3], i1179[4], i1179[5] )
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1183 = data
  var i1185 = i1183[0]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.push( i1185[i + 0] );
  }
  i1182.genericBindings = i1184
  var i1187 = i1183[1]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 1) {
    i1186.push( i1187[i + 0] );
  }
  i1182.pptrCurveMapping = i1186
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1189 = data
  i1188.name = i1189[0]
  var i1191 = i1189[1]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1191[i + 0]) );
  }
  i1188.layers = i1190
  var i1193 = i1189[2]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 1) {
    i1192.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1193[i + 0]) );
  }
  i1188.parameters = i1192
  i1188.animationClips = i1189[3]
  i1188.avatarUnsupported = i1189[4]
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1197 = data
  i1196.name = i1197[0]
  i1196.defaultWeight = i1197[1]
  i1196.blendingMode = i1197[2]
  i1196.avatarMask = i1197[3]
  i1196.syncedLayerIndex = i1197[4]
  i1196.syncedLayerAffectsTiming = !!i1197[5]
  i1196.syncedLayers = i1197[6]
  i1196.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1197[7], i1196.stateMachine)
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1199 = data
  i1198.id = i1199[0]
  i1198.name = i1199[1]
  i1198.path = i1199[2]
  var i1201 = i1199[3]
  var i1200 = []
  for(var i = 0; i < i1201.length; i += 1) {
    i1200.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1201[i + 0]) );
  }
  i1198.states = i1200
  var i1203 = i1199[4]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1203[i + 0]) );
  }
  i1198.machines = i1202
  var i1205 = i1199[5]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1205[i + 0]) );
  }
  i1198.entryStateTransitions = i1204
  var i1207 = i1199[6]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1207[i + 0]) );
  }
  i1198.exitStateTransitions = i1206
  var i1209 = i1199[7]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1209[i + 0]) );
  }
  i1198.anyStateTransitions = i1208
  i1198.defaultStateId = i1199[8]
  return i1198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1213 = data
  i1212.id = i1213[0]
  i1212.name = i1213[1]
  i1212.cycleOffset = i1213[2]
  i1212.cycleOffsetParameter = i1213[3]
  i1212.cycleOffsetParameterActive = !!i1213[4]
  i1212.mirror = !!i1213[5]
  i1212.mirrorParameter = i1213[6]
  i1212.mirrorParameterActive = !!i1213[7]
  i1212.motionId = i1213[8]
  i1212.nameHash = i1213[9]
  i1212.fullPathHash = i1213[10]
  i1212.speed = i1213[11]
  i1212.speedParameter = i1213[12]
  i1212.speedParameterActive = !!i1213[13]
  i1212.tag = i1213[14]
  i1212.tagHash = i1213[15]
  i1212.writeDefaultValues = !!i1213[16]
  var i1215 = i1213[17]
  var i1214 = []
  for(var i = 0; i < i1215.length; i += 2) {
  request.r(i1215[i + 0], i1215[i + 1], 2, i1214, '')
  }
  i1212.behaviours = i1214
  var i1217 = i1213[18]
  var i1216 = []
  for(var i = 0; i < i1217.length; i += 1) {
    i1216.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1217[i + 0]) );
  }
  i1212.transitions = i1216
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1222 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1223 = data
  i1222.fullPath = i1223[0]
  i1222.canTransitionToSelf = !!i1223[1]
  i1222.duration = i1223[2]
  i1222.exitTime = i1223[3]
  i1222.hasExitTime = !!i1223[4]
  i1222.hasFixedDuration = !!i1223[5]
  i1222.interruptionSource = i1223[6]
  i1222.offset = i1223[7]
  i1222.orderedInterruption = !!i1223[8]
  i1222.destinationStateId = i1223[9]
  i1222.isExit = !!i1223[10]
  i1222.mute = !!i1223[11]
  i1222.solo = !!i1223[12]
  var i1225 = i1223[13]
  var i1224 = []
  for(var i = 0; i < i1225.length; i += 1) {
    i1224.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1225[i + 0]) );
  }
  i1222.conditions = i1224
  return i1222
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1228 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1229 = data
  i1228.mode = i1229[0]
  i1228.parameter = i1229[1]
  i1228.threshold = i1229[2]
  return i1228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1235 = data
  i1234.destinationStateId = i1235[0]
  i1234.isExit = !!i1235[1]
  i1234.mute = !!i1235[2]
  i1234.solo = !!i1235[3]
  var i1237 = i1235[4]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1237[i + 0]) );
  }
  i1234.conditions = i1236
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1241 = data
  i1240.defaultBool = !!i1241[0]
  i1240.defaultFloat = i1241[1]
  i1240.defaultInt = i1241[2]
  i1240.name = i1241[3]
  i1240.nameHash = i1241[4]
  i1240.type = i1241[5]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1243 = data
  i1242.name = i1243[0]
  i1242.bytes64 = i1243[1]
  i1242.data = i1243[2]
  return i1242
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1244 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1245 = data
  i1244.normalStyle = i1245[0]
  i1244.normalSpacingOffset = i1245[1]
  i1244.boldStyle = i1245[2]
  i1244.boldSpacing = i1245[3]
  i1244.italicStyle = i1245[4]
  i1244.tabSize = i1245[5]
  request.r(i1245[6], i1245[7], 0, i1244, 'atlas')
  i1244.m_SourceFontFileGUID = i1245[8]
  i1244.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1245[9], i1244.m_CreationSettings)
  request.r(i1245[10], i1245[11], 0, i1244, 'm_SourceFontFile')
  i1244.m_SourceFontFilePath = i1245[12]
  i1244.m_AtlasPopulationMode = i1245[13]
  i1244.InternalDynamicOS = !!i1245[14]
  var i1247 = i1245[15]
  var i1246 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1247.length; i += 1) {
    i1246.add(request.d('UnityEngine.TextCore.Glyph', i1247[i + 0]));
  }
  i1244.m_GlyphTable = i1246
  var i1249 = i1245[16]
  var i1248 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1249.length; i += 1) {
    i1248.add(request.d('TMPro.TMP_Character', i1249[i + 0]));
  }
  i1244.m_CharacterTable = i1248
  var i1251 = i1245[17]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 2) {
  request.r(i1251[i + 0], i1251[i + 1], 2, i1250, '')
  }
  i1244.m_AtlasTextures = i1250
  i1244.m_AtlasTextureIndex = i1245[18]
  i1244.m_IsMultiAtlasTexturesEnabled = !!i1245[19]
  i1244.m_GetFontFeatures = !!i1245[20]
  i1244.m_ClearDynamicDataOnBuild = !!i1245[21]
  i1244.m_AtlasWidth = i1245[22]
  i1244.m_AtlasHeight = i1245[23]
  i1244.m_AtlasPadding = i1245[24]
  i1244.m_AtlasRenderMode = i1245[25]
  var i1253 = i1245[26]
  var i1252 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1253.length; i += 1) {
    i1252.add(request.d('UnityEngine.TextCore.GlyphRect', i1253[i + 0]));
  }
  i1244.m_UsedGlyphRects = i1252
  var i1255 = i1245[27]
  var i1254 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.add(request.d('UnityEngine.TextCore.GlyphRect', i1255[i + 0]));
  }
  i1244.m_FreeGlyphRects = i1254
  i1244.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1245[28], i1244.m_FontFeatureTable)
  i1244.m_ShouldReimportFontFeatures = !!i1245[29]
  var i1257 = i1245[30]
  var i1256 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1257.length; i += 2) {
  request.r(i1257[i + 0], i1257[i + 1], 1, i1256, '')
  }
  i1244.m_FallbackFontAssetTable = i1256
  var i1259 = i1245[31]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('TMPro.TMP_FontWeightPair', i1259[i + 0]) );
  }
  i1244.m_FontWeightTable = i1258
  var i1261 = i1245[32]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( request.d('TMPro.TMP_FontWeightPair', i1261[i + 0]) );
  }
  i1244.fontWeights = i1260
  i1244.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1245[33], i1244.m_fontInfo)
  var i1263 = i1245[34]
  var i1262 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.add(request.d('TMPro.TMP_Glyph', i1263[i + 0]));
  }
  i1244.m_glyphInfoList = i1262
  i1244.m_KerningTable = request.d('TMPro.KerningTable', i1245[35], i1244.m_KerningTable)
  var i1265 = i1245[36]
  var i1264 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1265.length; i += 2) {
  request.r(i1265[i + 0], i1265[i + 1], 1, i1264, '')
  }
  i1244.fallbackFontAssets = i1264
  i1244.m_Version = i1245[37]
  i1244.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1245[38], i1244.m_FaceInfo)
  request.r(i1245[39], i1245[40], 0, i1244, 'm_Material')
  return i1244
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1266 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1267 = data
  i1266.sourceFontFileName = i1267[0]
  i1266.sourceFontFileGUID = i1267[1]
  i1266.faceIndex = i1267[2]
  i1266.pointSizeSamplingMode = i1267[3]
  i1266.pointSize = i1267[4]
  i1266.padding = i1267[5]
  i1266.paddingMode = i1267[6]
  i1266.packingMode = i1267[7]
  i1266.atlasWidth = i1267[8]
  i1266.atlasHeight = i1267[9]
  i1266.characterSetSelectionMode = i1267[10]
  i1266.characterSequence = i1267[11]
  i1266.referencedFontAssetGUID = i1267[12]
  i1266.referencedTextAssetGUID = i1267[13]
  i1266.fontStyle = i1267[14]
  i1266.fontStyleModifier = i1267[15]
  i1266.renderMode = i1267[16]
  i1266.includeFontFeatures = !!i1267[17]
  return i1266
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1270 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1271 = data
  i1270.m_Index = i1271[0]
  i1270.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1271[1], i1270.m_Metrics)
  i1270.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1271[2], i1270.m_GlyphRect)
  i1270.m_Scale = i1271[3]
  i1270.m_AtlasIndex = i1271[4]
  i1270.m_ClassDefinitionType = i1271[5]
  return i1270
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1272 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1273 = data
  i1272.m_Width = i1273[0]
  i1272.m_Height = i1273[1]
  i1272.m_HorizontalBearingX = i1273[2]
  i1272.m_HorizontalBearingY = i1273[3]
  i1272.m_HorizontalAdvance = i1273[4]
  return i1272
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1274 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1275 = data
  i1274.m_X = i1275[0]
  i1274.m_Y = i1275[1]
  i1274.m_Width = i1275[2]
  i1274.m_Height = i1275[3]
  return i1274
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1278 = root || request.c( 'TMPro.TMP_Character' )
  var i1279 = data
  i1278.m_ElementType = i1279[0]
  i1278.m_Unicode = i1279[1]
  i1278.m_GlyphIndex = i1279[2]
  i1278.m_Scale = i1279[3]
  return i1278
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1284 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1285 = data
  var i1287 = i1285[0]
  var i1286 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.add(request.d('TMPro.MultipleSubstitutionRecord', i1287[i + 0]));
  }
  i1284.m_MultipleSubstitutionRecords = i1286
  var i1289 = i1285[1]
  var i1288 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1289.length; i += 1) {
    i1288.add(request.d('TMPro.LigatureSubstitutionRecord', i1289[i + 0]));
  }
  i1284.m_LigatureSubstitutionRecords = i1288
  var i1291 = i1285[2]
  var i1290 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1291.length; i += 1) {
    i1290.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1291[i + 0]));
  }
  i1284.m_GlyphPairAdjustmentRecords = i1290
  var i1293 = i1285[3]
  var i1292 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1293.length; i += 1) {
    i1292.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1293[i + 0]));
  }
  i1284.m_MarkToBaseAdjustmentRecords = i1292
  var i1295 = i1285[4]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1295[i + 0]));
  }
  i1284.m_MarkToMarkAdjustmentRecords = i1294
  return i1284
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1298 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1299 = data
  i1298.m_TargetGlyphID = i1299[0]
  i1298.m_SubstituteGlyphIDs = i1299[1]
  return i1298
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1302 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1303 = data
  i1302.m_ComponentGlyphIDs = i1303[0]
  i1302.m_LigatureGlyphID = i1303[1]
  return i1302
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1306 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1307 = data
  i1306.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1307[0], i1306.m_FirstAdjustmentRecord)
  i1306.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1307[1], i1306.m_SecondAdjustmentRecord)
  i1306.m_FeatureLookupFlags = i1307[2]
  return i1306
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1308 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1309 = data
  i1308.m_GlyphIndex = i1309[0]
  i1308.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1309[1], i1308.m_GlyphValueRecord)
  return i1308
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1310 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1311 = data
  i1310.m_XPlacement = i1311[0]
  i1310.m_YPlacement = i1311[1]
  i1310.m_XAdvance = i1311[2]
  i1310.m_YAdvance = i1311[3]
  return i1310
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1315 = data
  i1314.m_BaseGlyphID = i1315[0]
  i1314.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1315[1], i1314.m_BaseGlyphAnchorPoint)
  i1314.m_MarkGlyphID = i1315[2]
  i1314.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1315[3], i1314.m_MarkPositionAdjustment)
  return i1314
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1316 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1317 = data
  i1316.m_XCoordinate = i1317[0]
  i1316.m_YCoordinate = i1317[1]
  return i1316
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1319 = data
  i1318.m_XPositionAdjustment = i1319[0]
  i1318.m_YPositionAdjustment = i1319[1]
  return i1318
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1322 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1323 = data
  i1322.m_BaseMarkGlyphID = i1323[0]
  i1322.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1323[1], i1322.m_BaseMarkGlyphAnchorPoint)
  i1322.m_CombiningMarkGlyphID = i1323[2]
  i1322.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1323[3], i1322.m_CombiningMarkPositionAdjustment)
  return i1322
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1328 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1329 = data
  request.r(i1329[0], i1329[1], 0, i1328, 'regularTypeface')
  request.r(i1329[2], i1329[3], 0, i1328, 'italicTypeface')
  return i1328
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1330 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1331 = data
  i1330.Name = i1331[0]
  i1330.PointSize = i1331[1]
  i1330.Scale = i1331[2]
  i1330.CharacterCount = i1331[3]
  i1330.LineHeight = i1331[4]
  i1330.Baseline = i1331[5]
  i1330.Ascender = i1331[6]
  i1330.CapHeight = i1331[7]
  i1330.Descender = i1331[8]
  i1330.CenterLine = i1331[9]
  i1330.SuperscriptOffset = i1331[10]
  i1330.SubscriptOffset = i1331[11]
  i1330.SubSize = i1331[12]
  i1330.Underline = i1331[13]
  i1330.UnderlineThickness = i1331[14]
  i1330.strikethrough = i1331[15]
  i1330.strikethroughThickness = i1331[16]
  i1330.TabWidth = i1331[17]
  i1330.Padding = i1331[18]
  i1330.AtlasWidth = i1331[19]
  i1330.AtlasHeight = i1331[20]
  return i1330
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1334 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1335 = data
  i1334.id = i1335[0]
  i1334.x = i1335[1]
  i1334.y = i1335[2]
  i1334.width = i1335[3]
  i1334.height = i1335[4]
  i1334.xOffset = i1335[5]
  i1334.yOffset = i1335[6]
  i1334.xAdvance = i1335[7]
  i1334.scale = i1335[8]
  return i1334
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1336 = root || request.c( 'TMPro.KerningTable' )
  var i1337 = data
  var i1339 = i1337[0]
  var i1338 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.add(request.d('TMPro.KerningPair', i1339[i + 0]));
  }
  i1336.kerningPairs = i1338
  return i1336
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1342 = root || request.c( 'TMPro.KerningPair' )
  var i1343 = data
  i1342.xOffset = i1343[0]
  i1342.m_FirstGlyph = i1343[1]
  i1342.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1343[2], i1342.m_FirstGlyphAdjustments)
  i1342.m_SecondGlyph = i1343[3]
  i1342.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1343[4], i1342.m_SecondGlyphAdjustments)
  i1342.m_IgnoreSpacingAdjustments = !!i1343[5]
  return i1342
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1344 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1345 = data
  i1344.m_FaceIndex = i1345[0]
  i1344.m_FamilyName = i1345[1]
  i1344.m_StyleName = i1345[2]
  i1344.m_PointSize = i1345[3]
  i1344.m_Scale = i1345[4]
  i1344.m_UnitsPerEM = i1345[5]
  i1344.m_LineHeight = i1345[6]
  i1344.m_AscentLine = i1345[7]
  i1344.m_CapLine = i1345[8]
  i1344.m_MeanLine = i1345[9]
  i1344.m_Baseline = i1345[10]
  i1344.m_DescentLine = i1345[11]
  i1344.m_SuperscriptOffset = i1345[12]
  i1344.m_SuperscriptSize = i1345[13]
  i1344.m_SubscriptOffset = i1345[14]
  i1344.m_SubscriptSize = i1345[15]
  i1344.m_UnderlineOffset = i1345[16]
  i1344.m_UnderlineThickness = i1345[17]
  i1344.m_StrikethroughOffset = i1345[18]
  i1344.m_StrikethroughThickness = i1345[19]
  i1344.m_TabWidth = i1345[20]
  return i1344
}

Deserializers["PlayerSO"] = function (request, data, root) {
  var i1346 = root || request.c( 'PlayerSO' )
  var i1347 = data
  i1346.maxSpeed = i1347[0]
  i1346.jumpImpulse = i1347[1]
  return i1346
}

Deserializers["FindMonsterDatabase"] = function (request, data, root) {
  var i1348 = root || request.c( 'FindMonsterDatabase' )
  var i1349 = data
  var i1351 = i1349[0]
  var i1350 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSO')))
  for(var i = 0; i < i1351.length; i += 2) {
  request.r(i1351[i + 0], i1351[i + 1], 1, i1350, '')
  }
  i1348.database = i1350
  return i1348
}

Deserializers["MonsterSO"] = function (request, data, root) {
  var i1354 = root || request.c( 'MonsterSO' )
  var i1355 = data
  i1354.id = i1355[0]
  i1354.displayName = i1355[1]
  request.r(i1355[2], i1355[3], 0, i1354, 'icon')
  request.r(i1355[4], i1355[5], 0, i1354, 'prefab')
  i1354.rarity = i1355[6]
  i1354.rarityColor = new pc.Color(i1355[7], i1355[8], i1355[9], i1355[10])
  return i1354
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1356 = root || request.c( 'TMPro.TMP_Settings' )
  var i1357 = data
  i1356.assetVersion = i1357[0]
  i1356.m_TextWrappingMode = i1357[1]
  i1356.m_enableKerning = !!i1357[2]
  var i1359 = i1357[3]
  var i1358 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.add(i1359[i + 0]);
  }
  i1356.m_ActiveFontFeatures = i1358
  i1356.m_enableExtraPadding = !!i1357[4]
  i1356.m_enableTintAllSprites = !!i1357[5]
  i1356.m_enableParseEscapeCharacters = !!i1357[6]
  i1356.m_EnableRaycastTarget = !!i1357[7]
  i1356.m_GetFontFeaturesAtRuntime = !!i1357[8]
  i1356.m_missingGlyphCharacter = i1357[9]
  i1356.m_ClearDynamicDataOnBuild = !!i1357[10]
  i1356.m_warningsDisabled = !!i1357[11]
  request.r(i1357[12], i1357[13], 0, i1356, 'm_defaultFontAsset')
  i1356.m_defaultFontAssetPath = i1357[14]
  i1356.m_defaultFontSize = i1357[15]
  i1356.m_defaultAutoSizeMinRatio = i1357[16]
  i1356.m_defaultAutoSizeMaxRatio = i1357[17]
  i1356.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1357[18], i1357[19] )
  i1356.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1357[20], i1357[21] )
  i1356.m_autoSizeTextContainer = !!i1357[22]
  i1356.m_IsTextObjectScaleStatic = !!i1357[23]
  var i1361 = i1357[24]
  var i1360 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1361.length; i += 2) {
  request.r(i1361[i + 0], i1361[i + 1], 1, i1360, '')
  }
  i1356.m_fallbackFontAssets = i1360
  i1356.m_matchMaterialPreset = !!i1357[25]
  i1356.m_HideSubTextObjects = !!i1357[26]
  request.r(i1357[27], i1357[28], 0, i1356, 'm_defaultSpriteAsset')
  i1356.m_defaultSpriteAssetPath = i1357[29]
  i1356.m_enableEmojiSupport = !!i1357[30]
  i1356.m_MissingCharacterSpriteUnicode = i1357[31]
  var i1363 = i1357[32]
  var i1362 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1363.length; i += 2) {
  request.r(i1363[i + 0], i1363[i + 1], 1, i1362, '')
  }
  i1356.m_EmojiFallbackTextAssets = i1362
  i1356.m_defaultColorGradientPresetsPath = i1357[33]
  request.r(i1357[34], i1357[35], 0, i1356, 'm_defaultStyleSheet')
  i1356.m_StyleSheetsResourcePath = i1357[36]
  request.r(i1357[37], i1357[38], 0, i1356, 'm_leadingCharacters')
  request.r(i1357[39], i1357[40], 0, i1356, 'm_followingCharacters')
  i1356.m_UseModernHangulLineBreakingRules = !!i1357[41]
  return i1356
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1366 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1367 = data
  request.r(i1367[0], i1367[1], 0, i1366, 'spriteSheet')
  var i1369 = i1367[2]
  var i1368 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1369.length; i += 1) {
    i1368.add(request.d('TMPro.TMP_Sprite', i1369[i + 0]));
  }
  i1366.spriteInfoList = i1368
  var i1371 = i1367[3]
  var i1370 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1371.length; i += 2) {
  request.r(i1371[i + 0], i1371[i + 1], 1, i1370, '')
  }
  i1366.fallbackSpriteAssets = i1370
  var i1373 = i1367[4]
  var i1372 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.add(request.d('TMPro.TMP_SpriteCharacter', i1373[i + 0]));
  }
  i1366.m_SpriteCharacterTable = i1372
  var i1375 = i1367[5]
  var i1374 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1375.length; i += 1) {
    i1374.add(request.d('TMPro.TMP_SpriteGlyph', i1375[i + 0]));
  }
  i1366.m_GlyphTable = i1374
  i1366.m_Version = i1367[6]
  i1366.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1367[7], i1366.m_FaceInfo)
  request.r(i1367[8], i1367[9], 0, i1366, 'm_Material')
  return i1366
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1378 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1379 = data
  i1378.name = i1379[0]
  i1378.hashCode = i1379[1]
  i1378.unicode = i1379[2]
  i1378.pivot = new pc.Vec2( i1379[3], i1379[4] )
  request.r(i1379[5], i1379[6], 0, i1378, 'sprite')
  i1378.id = i1379[7]
  i1378.x = i1379[8]
  i1378.y = i1379[9]
  i1378.width = i1379[10]
  i1378.height = i1379[11]
  i1378.xOffset = i1379[12]
  i1378.yOffset = i1379[13]
  i1378.xAdvance = i1379[14]
  i1378.scale = i1379[15]
  return i1378
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1384 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1385 = data
  i1384.m_Name = i1385[0]
  i1384.m_ElementType = i1385[1]
  i1384.m_Unicode = i1385[2]
  i1384.m_GlyphIndex = i1385[3]
  i1384.m_Scale = i1385[4]
  return i1384
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1388 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1389 = data
  request.r(i1389[0], i1389[1], 0, i1388, 'sprite')
  i1388.m_Index = i1389[2]
  i1388.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1389[3], i1388.m_Metrics)
  i1388.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1389[4], i1388.m_GlyphRect)
  i1388.m_Scale = i1389[5]
  i1388.m_AtlasIndex = i1389[6]
  i1388.m_ClassDefinitionType = i1389[7]
  return i1388
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1390 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1391 = data
  var i1393 = i1391[0]
  var i1392 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1393.length; i += 1) {
    i1392.add(request.d('TMPro.TMP_Style', i1393[i + 0]));
  }
  i1390.m_StyleList = i1392
  return i1390
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.TMP_Style' )
  var i1397 = data
  i1396.m_Name = i1397[0]
  i1396.m_HashCode = i1397[1]
  i1396.m_OpeningDefinition = i1397[2]
  i1396.m_ClosingDefinition = i1397[3]
  i1396.m_OpeningTagArray = i1397[4]
  i1396.m_ClosingTagArray = i1397[5]
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1399 = data
  var i1401 = i1399[0]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1401[i + 0]) );
  }
  i1398.files = i1400
  i1398.componentToPrefabIds = i1399[1]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1405 = data
  i1404.path = i1405[0]
  request.r(i1405[1], i1405[2], 0, i1404, 'unityObject')
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1407 = data
  var i1409 = i1407[0]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1409[i + 0]) );
  }
  i1406.scriptsExecutionOrder = i1408
  var i1411 = i1407[1]
  var i1410 = []
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1411[i + 0]) );
  }
  i1406.sortingLayers = i1410
  var i1413 = i1407[2]
  var i1412 = []
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1413[i + 0]) );
  }
  i1406.cullingLayers = i1412
  i1406.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1407[3], i1406.timeSettings)
  i1406.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1407[4], i1406.physicsSettings)
  i1406.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1407[5], i1406.physics2DSettings)
  i1406.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1407[6], i1406.qualitySettings)
  i1406.enableRealtimeShadows = !!i1407[7]
  i1406.enableAutoInstancing = !!i1407[8]
  i1406.enableStaticBatching = !!i1407[9]
  i1406.enableDynamicBatching = !!i1407[10]
  i1406.usePreservativeDynamicBatching = !!i1407[11]
  i1406.lightmapEncodingQuality = i1407[12]
  i1406.desiredColorSpace = i1407[13]
  var i1415 = i1407[14]
  var i1414 = []
  for(var i = 0; i < i1415.length; i += 1) {
    i1414.push( i1415[i + 0] );
  }
  i1406.allTags = i1414
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1418 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1419 = data
  i1418.name = i1419[0]
  i1418.value = i1419[1]
  return i1418
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1422 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1423 = data
  i1422.id = i1423[0]
  i1422.name = i1423[1]
  i1422.value = i1423[2]
  return i1422
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1427 = data
  i1426.id = i1427[0]
  i1426.name = i1427[1]
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1428 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1429 = data
  i1428.fixedDeltaTime = i1429[0]
  i1428.maximumDeltaTime = i1429[1]
  i1428.timeScale = i1429[2]
  i1428.maximumParticleTimestep = i1429[3]
  return i1428
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1431 = data
  i1430.gravity = new pc.Vec3( i1431[0], i1431[1], i1431[2] )
  i1430.defaultSolverIterations = i1431[3]
  i1430.bounceThreshold = i1431[4]
  i1430.autoSyncTransforms = !!i1431[5]
  i1430.autoSimulation = !!i1431[6]
  var i1433 = i1431[7]
  var i1432 = []
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1433[i + 0]) );
  }
  i1430.collisionMatrix = i1432
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1437 = data
  i1436.enabled = !!i1437[0]
  i1436.layerId = i1437[1]
  i1436.otherLayerId = i1437[2]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1439 = data
  request.r(i1439[0], i1439[1], 0, i1438, 'material')
  i1438.gravity = new pc.Vec2( i1439[2], i1439[3] )
  i1438.positionIterations = i1439[4]
  i1438.velocityIterations = i1439[5]
  i1438.velocityThreshold = i1439[6]
  i1438.maxLinearCorrection = i1439[7]
  i1438.maxAngularCorrection = i1439[8]
  i1438.maxTranslationSpeed = i1439[9]
  i1438.maxRotationSpeed = i1439[10]
  i1438.baumgarteScale = i1439[11]
  i1438.baumgarteTOIScale = i1439[12]
  i1438.timeToSleep = i1439[13]
  i1438.linearSleepTolerance = i1439[14]
  i1438.angularSleepTolerance = i1439[15]
  i1438.defaultContactOffset = i1439[16]
  i1438.autoSimulation = !!i1439[17]
  i1438.queriesHitTriggers = !!i1439[18]
  i1438.queriesStartInColliders = !!i1439[19]
  i1438.callbacksOnDisable = !!i1439[20]
  i1438.reuseCollisionCallbacks = !!i1439[21]
  i1438.autoSyncTransforms = !!i1439[22]
  var i1441 = i1439[23]
  var i1440 = []
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1441[i + 0]) );
  }
  i1438.collisionMatrix = i1440
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1445 = data
  i1444.enabled = !!i1445[0]
  i1444.layerId = i1445[1]
  i1444.otherLayerId = i1445[2]
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1447 = data
  var i1449 = i1447[0]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1449[i + 0]) );
  }
  i1446.qualityLevels = i1448
  var i1451 = i1447[1]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( i1451[i + 0] );
  }
  i1446.names = i1450
  i1446.shadows = i1447[2]
  i1446.anisotropicFiltering = i1447[3]
  i1446.antiAliasing = i1447[4]
  i1446.lodBias = i1447[5]
  i1446.shadowCascades = i1447[6]
  i1446.shadowDistance = i1447[7]
  i1446.shadowmaskMode = i1447[8]
  i1446.shadowProjection = i1447[9]
  i1446.shadowResolution = i1447[10]
  i1446.softParticles = !!i1447[11]
  i1446.softVegetation = !!i1447[12]
  i1446.activeColorSpace = i1447[13]
  i1446.desiredColorSpace = i1447[14]
  i1446.masterTextureLimit = i1447[15]
  i1446.maxQueuedFrames = i1447[16]
  i1446.particleRaycastBudget = i1447[17]
  i1446.pixelLightCount = i1447[18]
  i1446.realtimeReflectionProbes = !!i1447[19]
  i1446.shadowCascade2Split = i1447[20]
  i1446.shadowCascade4Split = new pc.Vec3( i1447[21], i1447[22], i1447[23] )
  i1446.streamingMipmapsActive = !!i1447[24]
  i1446.vSyncCount = i1447[25]
  i1446.asyncUploadBufferSize = i1447[26]
  i1446.asyncUploadTimeSlice = i1447[27]
  i1446.billboardsFaceCameraPosition = !!i1447[28]
  i1446.shadowNearPlaneOffset = i1447[29]
  i1446.streamingMipmapsMemoryBudget = i1447[30]
  i1446.maximumLODLevel = i1447[31]
  i1446.streamingMipmapsAddAllCameras = !!i1447[32]
  i1446.streamingMipmapsMaxLevelReduction = i1447[33]
  i1446.streamingMipmapsRenderersPerFrame = i1447[34]
  i1446.resolutionScalingFixedDPIFactor = i1447[35]
  i1446.streamingMipmapsMaxFileIORequests = i1447[36]
  i1446.currentQualityLevel = i1447[37]
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1456 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1457 = data
  i1456.weight = i1457[0]
  i1456.vertices = i1457[1]
  i1456.normals = i1457[2]
  i1456.tangents = i1457[3]
  return i1456
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1458 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1459 = data
  i1458.xPlacement = i1459[0]
  i1458.yPlacement = i1459[1]
  i1458.xAdvance = i1459[2]
  i1458.yAdvance = i1459[3]
  return i1458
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

Deserializers.runtimeAnalysisExcludedMethodsCount = "4229";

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

Deserializers.buildID = "11039363-8e2b-4c64-9e94-8b80fc538f36";

Deserializers.runtimeInitializeOnLoadInfos = [[["Unity","PerformanceTesting","PerformanceTest","ResetStaticsOnLoad"],["UnityEngine","U2D","Animation","GpuDeformationSystem","CreateFallbackBuffer"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"],["Unity","PerformanceTesting","Data","RunSettings","ResetStaticsOnLoad"],["Unity","PerformanceTesting","PlayerCallbacks","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

