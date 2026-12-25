var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i804 = root || request.c( 'UnityEngine.JointSpring' )
  var i805 = data
  i804.spring = i805[0]
  i804.damper = i805[1]
  i804.targetPosition = i805[2]
  return i804
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i806 = root || request.c( 'UnityEngine.JointMotor' )
  var i807 = data
  i806.m_TargetVelocity = i807[0]
  i806.m_Force = i807[1]
  i806.m_FreeSpin = i807[2]
  return i806
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i808 = root || request.c( 'UnityEngine.JointLimits' )
  var i809 = data
  i808.m_Min = i809[0]
  i808.m_Max = i809[1]
  i808.m_Bounciness = i809[2]
  i808.m_BounceMinVelocity = i809[3]
  i808.m_ContactDistance = i809[4]
  i808.minBounce = i809[5]
  i808.maxBounce = i809[6]
  return i808
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i810 = root || request.c( 'UnityEngine.JointDrive' )
  var i811 = data
  i810.m_PositionSpring = i811[0]
  i810.m_PositionDamper = i811[1]
  i810.m_MaximumForce = i811[2]
  i810.m_UseAcceleration = i811[3]
  return i810
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i812 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i813 = data
  i812.m_Spring = i813[0]
  i812.m_Damper = i813[1]
  return i812
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i814 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i815 = data
  i814.m_Limit = i815[0]
  i814.m_Bounciness = i815[1]
  i814.m_ContactDistance = i815[2]
  return i814
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i816 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i817 = data
  i816.m_ExtremumSlip = i817[0]
  i816.m_ExtremumValue = i817[1]
  i816.m_AsymptoteSlip = i817[2]
  i816.m_AsymptoteValue = i817[3]
  i816.m_Stiffness = i817[4]
  return i816
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i818 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i819 = data
  i818.m_LowerAngle = i819[0]
  i818.m_UpperAngle = i819[1]
  return i818
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i820 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i821 = data
  i820.m_MotorSpeed = i821[0]
  i820.m_MaximumMotorTorque = i821[1]
  return i820
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i822 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i823 = data
  i822.m_DampingRatio = i823[0]
  i822.m_Frequency = i823[1]
  i822.m_Angle = i823[2]
  return i822
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i824 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i825 = data
  i824.m_LowerTranslation = i825[0]
  i824.m_UpperTranslation = i825[1]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i827 = data
  i826.name = i827[0]
  i826.halfPrecision = !!i827[1]
  i826.useSimplification = !!i827[2]
  i826.useUInt32IndexFormat = !!i827[3]
  i826.vertexCount = i827[4]
  i826.aabb = i827[5]
  var i829 = i827[6]
  var i828 = []
  for(var i = 0; i < i829.length; i += 1) {
    i828.push( !!i829[i + 0] );
  }
  i826.streams = i828
  i826.vertices = i827[7]
  var i831 = i827[8]
  var i830 = []
  for(var i = 0; i < i831.length; i += 1) {
    i830.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i831[i + 0]) );
  }
  i826.subMeshes = i830
  var i833 = i827[9]
  var i832 = []
  for(var i = 0; i < i833.length; i += 16) {
    i832.push( new pc.Mat4().setData(i833[i + 0], i833[i + 1], i833[i + 2], i833[i + 3],  i833[i + 4], i833[i + 5], i833[i + 6], i833[i + 7],  i833[i + 8], i833[i + 9], i833[i + 10], i833[i + 11],  i833[i + 12], i833[i + 13], i833[i + 14], i833[i + 15]) );
  }
  i826.bindposes = i832
  var i835 = i827[10]
  var i834 = []
  for(var i = 0; i < i835.length; i += 1) {
    i834.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i835[i + 0]) );
  }
  i826.blendShapes = i834
  return i826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i841 = data
  i840.triangles = i841[0]
  return i840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i847 = data
  i846.name = i847[0]
  var i849 = i847[1]
  var i848 = []
  for(var i = 0; i < i849.length; i += 1) {
    i848.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i849[i + 0]) );
  }
  i846.frames = i848
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i851 = data
  i850.name = i851[0]
  i850.width = i851[1]
  i850.height = i851[2]
  i850.mipmapCount = i851[3]
  i850.anisoLevel = i851[4]
  i850.filterMode = i851[5]
  i850.hdr = !!i851[6]
  i850.format = i851[7]
  i850.wrapMode = i851[8]
  i850.alphaIsTransparency = !!i851[9]
  i850.alphaSource = i851[10]
  i850.graphicsFormat = i851[11]
  i850.sRGBTexture = !!i851[12]
  i850.desiredColorSpace = i851[13]
  i850.wrapU = i851[14]
  i850.wrapV = i851[15]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i852 = root || new pc.UnityMaterial()
  var i853 = data
  i852.name = i853[0]
  request.r(i853[1], i853[2], 0, i852, 'shader')
  i852.renderQueue = i853[3]
  i852.enableInstancing = !!i853[4]
  var i855 = i853[5]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i855[i + 0]) );
  }
  i852.floatParameters = i854
  var i857 = i853[6]
  var i856 = []
  for(var i = 0; i < i857.length; i += 1) {
    i856.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i857[i + 0]) );
  }
  i852.colorParameters = i856
  var i859 = i853[7]
  var i858 = []
  for(var i = 0; i < i859.length; i += 1) {
    i858.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i859[i + 0]) );
  }
  i852.vectorParameters = i858
  var i861 = i853[8]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i861[i + 0]) );
  }
  i852.textureParameters = i860
  var i863 = i853[9]
  var i862 = []
  for(var i = 0; i < i863.length; i += 1) {
    i862.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i863[i + 0]) );
  }
  i852.materialFlags = i862
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i867 = data
  i866.name = i867[0]
  i866.value = i867[1]
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i871 = data
  i870.name = i871[0]
  i870.value = new pc.Color(i871[1], i871[2], i871[3], i871[4])
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i875 = data
  i874.name = i875[0]
  i874.value = new pc.Vec4( i875[1], i875[2], i875[3], i875[4] )
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i879 = data
  i878.name = i879[0]
  request.r(i879[1], i879[2], 0, i878, 'value')
  return i878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i883 = data
  i882.name = i883[0]
  i882.enabled = !!i883[1]
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i884 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i885 = data
  i884.position = new pc.Vec3( i885[0], i885[1], i885[2] )
  i884.scale = new pc.Vec3( i885[3], i885[4], i885[5] )
  i884.rotation = new pc.Quat(i885[6], i885[7], i885[8], i885[9])
  return i884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i887 = data
  request.r(i887[0], i887[1], 0, i886, 'animatorController')
  request.r(i887[2], i887[3], 0, i886, 'avatar')
  i886.updateMode = i887[4]
  i886.hasTransformHierarchy = !!i887[5]
  i886.applyRootMotion = !!i887[6]
  var i889 = i887[7]
  var i888 = []
  for(var i = 0; i < i889.length; i += 2) {
  request.r(i889[i + 0], i889[i + 1], 2, i888, '')
  }
  i886.humanBones = i888
  i886.enabled = !!i887[8]
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'clip')
  request.r(i893[2], i893[3], 0, i892, 'outputAudioMixerGroup')
  i892.playOnAwake = !!i893[4]
  i892.loop = !!i893[5]
  i892.time = i893[6]
  i892.volume = i893[7]
  i892.pitch = i893[8]
  i892.enabled = !!i893[9]
  return i892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i895 = data
  i894.name = i895[0]
  i894.tagId = i895[1]
  i894.enabled = !!i895[2]
  i894.isStatic = !!i895[3]
  i894.layer = i895[4]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i897 = data
  request.r(i897[0], i897[1], 0, i896, 'sharedMesh')
  var i899 = i897[2]
  var i898 = []
  for(var i = 0; i < i899.length; i += 2) {
  request.r(i899[i + 0], i899[i + 1], 2, i898, '')
  }
  i896.bones = i898
  i896.updateWhenOffscreen = !!i897[3]
  i896.localBounds = i897[4]
  request.r(i897[5], i897[6], 0, i896, 'rootBone')
  var i901 = i897[7]
  var i900 = []
  for(var i = 0; i < i901.length; i += 1) {
    i900.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i901[i + 0]) );
  }
  i896.blendShapesWeights = i900
  i896.enabled = !!i897[8]
  request.r(i897[9], i897[10], 0, i896, 'sharedMaterial')
  var i903 = i897[11]
  var i902 = []
  for(var i = 0; i < i903.length; i += 2) {
  request.r(i903[i + 0], i903[i + 1], 2, i902, '')
  }
  i896.sharedMaterials = i902
  i896.receiveShadows = !!i897[12]
  i896.shadowCastingMode = i897[13]
  i896.sortingLayerID = i897[14]
  i896.sortingOrder = i897[15]
  i896.lightmapIndex = i897[16]
  i896.lightmapSceneIndex = i897[17]
  i896.lightmapScaleOffset = new pc.Vec4( i897[18], i897[19], i897[20], i897[21] )
  i896.lightProbeUsage = i897[22]
  i896.reflectionProbeUsage = i897[23]
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i907 = data
  i906.weight = i907[0]
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i910 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i911 = data
  i910.name = i911[0]
  i910.atlasId = i911[1]
  i910.mipmapCount = i911[2]
  i910.hdr = !!i911[3]
  i910.size = i911[4]
  i910.anisoLevel = i911[5]
  i910.filterMode = i911[6]
  var i913 = i911[7]
  var i912 = []
  for(var i = 0; i < i913.length; i += 4) {
    i912.push( UnityEngine.Rect.MinMaxRect(i913[i + 0], i913[i + 1], i913[i + 2], i913[i + 3]) );
  }
  i910.rects = i912
  i910.wrapU = i911[8]
  i910.wrapV = i911[9]
  return i910
}

Deserializers["MCGH.Imported.SprunkiCharacterView"] = function (request, data, root) {
  var i916 = root || request.c( 'MCGH.Imported.SprunkiCharacterView' )
  var i917 = data
  var i919 = i917[0]
  var i918 = []
  for(var i = 0; i < i919.length; i += 2) {
  request.r(i919[i + 0], i919[i + 1], 2, i918, '')
  }
  i916._audio = i918
  var i921 = i917[1]
  var i920 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.MusicTick')))
  for(var i = 0; i < i921.length; i += 1) {
    i920.add(i921[i + 0]);
  }
  i916._audioTicks = i920
  return i916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i927 = data
  request.r(i927[0], i927[1], 0, i926, 'sharedMesh')
  return i926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i929 = data
  request.r(i929[0], i929[1], 0, i928, 'additionalVertexStreams')
  i928.enabled = !!i929[2]
  request.r(i929[3], i929[4], 0, i928, 'sharedMaterial')
  var i931 = i929[5]
  var i930 = []
  for(var i = 0; i < i931.length; i += 2) {
  request.r(i931[i + 0], i931[i + 1], 2, i930, '')
  }
  i928.sharedMaterials = i930
  i928.receiveShadows = !!i929[6]
  i928.shadowCastingMode = i929[7]
  i928.sortingLayerID = i929[8]
  i928.sortingOrder = i929[9]
  i928.lightmapIndex = i929[10]
  i928.lightmapSceneIndex = i929[11]
  i928.lightmapScaleOffset = new pc.Vec4( i929[12], i929[13], i929[14], i929[15] )
  i928.lightProbeUsage = i929[16]
  i928.reflectionProbeUsage = i929[17]
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i933 = data
  i932.name = i933[0]
  i932.index = i933[1]
  i932.startup = !!i933[2]
  return i932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i935 = data
  request.r(i935[0], i935[1], 0, i934, 'sharedMesh')
  i934.convex = !!i935[2]
  i934.enabled = !!i935[3]
  i934.isTrigger = !!i935[4]
  request.r(i935[5], i935[6], 0, i934, 'material')
  return i934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i937 = data
  i936.center = new pc.Vec3( i937[0], i937[1], i937[2] )
  i936.size = new pc.Vec3( i937[3], i937[4], i937[5] )
  i936.enabled = !!i937[6]
  i936.isTrigger = !!i937[7]
  request.r(i937[8], i937[9], 0, i936, 'material')
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i939 = data
  i938.textureMode = i939[0]
  i938.alignment = i939[1]
  i938.widthCurve = new pc.AnimationCurve( { keys_flow: i939[2] } )
  i938.colorGradient = i939[3] ? new pc.ColorGradient(i939[3][0], i939[3][1], i939[3][2]) : null
  var i941 = i939[4]
  var i940 = []
  for(var i = 0; i < i941.length; i += 3) {
    i940.push( new pc.Vec3( i941[i + 0], i941[i + 1], i941[i + 2] ) );
  }
  i938.positions = i940
  i938.positionCount = i939[5]
  i938.widthMultiplier = i939[6]
  i938.startWidth = i939[7]
  i938.endWidth = i939[8]
  i938.numCornerVertices = i939[9]
  i938.numCapVertices = i939[10]
  i938.useWorldSpace = !!i939[11]
  i938.loop = !!i939[12]
  i938.startColor = new pc.Color(i939[13], i939[14], i939[15], i939[16])
  i938.endColor = new pc.Color(i939[17], i939[18], i939[19], i939[20])
  i938.generateLightingData = !!i939[21]
  i938.enabled = !!i939[22]
  request.r(i939[23], i939[24], 0, i938, 'sharedMaterial')
  var i943 = i939[25]
  var i942 = []
  for(var i = 0; i < i943.length; i += 2) {
  request.r(i943[i + 0], i943[i + 1], 2, i942, '')
  }
  i938.sharedMaterials = i942
  i938.receiveShadows = !!i939[26]
  i938.shadowCastingMode = i939[27]
  i938.sortingLayerID = i939[28]
  i938.sortingOrder = i939[29]
  i938.lightmapIndex = i939[30]
  i938.lightmapSceneIndex = i939[31]
  i938.lightmapScaleOffset = new pc.Vec4( i939[32], i939[33], i939[34], i939[35] )
  i938.lightProbeUsage = i939[36]
  i938.reflectionProbeUsage = i939[37]
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i947 = data
  i946.pivot = new pc.Vec2( i947[0], i947[1] )
  i946.anchorMin = new pc.Vec2( i947[2], i947[3] )
  i946.anchorMax = new pc.Vec2( i947[4], i947[5] )
  i946.sizeDelta = new pc.Vec2( i947[6], i947[7] )
  i946.anchoredPosition3D = new pc.Vec3( i947[8], i947[9], i947[10] )
  i946.rotation = new pc.Quat(i947[11], i947[12], i947[13], i947[14])
  i946.scale = new pc.Vec3( i947[15], i947[16], i947[17] )
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i949 = data
  i948.planeDistance = i949[0]
  i948.referencePixelsPerUnit = i949[1]
  i948.isFallbackOverlay = !!i949[2]
  i948.renderMode = i949[3]
  i948.renderOrder = i949[4]
  i948.sortingLayerName = i949[5]
  i948.sortingOrder = i949[6]
  i948.scaleFactor = i949[7]
  request.r(i949[8], i949[9], 0, i948, 'worldCamera')
  i948.overrideSorting = !!i949[10]
  i948.pixelPerfect = !!i949[11]
  i948.targetDisplay = i949[12]
  i948.overridePixelPerfect = !!i949[13]
  i948.enabled = !!i949[14]
  return i948
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i950 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i951 = data
  i950.m_UiScaleMode = i951[0]
  i950.m_ReferencePixelsPerUnit = i951[1]
  i950.m_ScaleFactor = i951[2]
  i950.m_ReferenceResolution = new pc.Vec2( i951[3], i951[4] )
  i950.m_ScreenMatchMode = i951[5]
  i950.m_MatchWidthOrHeight = i951[6]
  i950.m_PhysicalUnit = i951[7]
  i950.m_FallbackScreenDPI = i951[8]
  i950.m_DefaultSpriteDPI = i951[9]
  i950.m_DynamicPixelsPerUnit = i951[10]
  i950.m_PresetInfoIsWorld = !!i951[11]
  return i950
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i952 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i953 = data
  i952.m_IgnoreReversedGraphics = !!i953[0]
  i952.m_BlockingObjects = i953[1]
  i952.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i953[2] )
  return i952
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i955 = data
  i954.cullTransparentMesh = !!i955[0]
  return i954
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i956 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i957 = data
  i956.m_hasFontAssetChanged = !!i957[0]
  request.r(i957[1], i957[2], 0, i956, 'm_baseMaterial')
  i956.m_maskOffset = new pc.Vec4( i957[3], i957[4], i957[5], i957[6] )
  i956.m_text = i957[7]
  i956.m_isRightToLeft = !!i957[8]
  request.r(i957[9], i957[10], 0, i956, 'm_fontAsset')
  request.r(i957[11], i957[12], 0, i956, 'm_sharedMaterial')
  var i959 = i957[13]
  var i958 = []
  for(var i = 0; i < i959.length; i += 2) {
  request.r(i959[i + 0], i959[i + 1], 2, i958, '')
  }
  i956.m_fontSharedMaterials = i958
  request.r(i957[14], i957[15], 0, i956, 'm_fontMaterial')
  var i961 = i957[16]
  var i960 = []
  for(var i = 0; i < i961.length; i += 2) {
  request.r(i961[i + 0], i961[i + 1], 2, i960, '')
  }
  i956.m_fontMaterials = i960
  i956.m_fontColor32 = UnityEngine.Color32.ConstructColor(i957[17], i957[18], i957[19], i957[20])
  i956.m_fontColor = new pc.Color(i957[21], i957[22], i957[23], i957[24])
  i956.m_enableVertexGradient = !!i957[25]
  i956.m_colorMode = i957[26]
  i956.m_fontColorGradient = request.d('TMPro.VertexGradient', i957[27], i956.m_fontColorGradient)
  request.r(i957[28], i957[29], 0, i956, 'm_fontColorGradientPreset')
  request.r(i957[30], i957[31], 0, i956, 'm_spriteAsset')
  i956.m_tintAllSprites = !!i957[32]
  request.r(i957[33], i957[34], 0, i956, 'm_StyleSheet')
  i956.m_TextStyleHashCode = i957[35]
  i956.m_overrideHtmlColors = !!i957[36]
  i956.m_faceColor = UnityEngine.Color32.ConstructColor(i957[37], i957[38], i957[39], i957[40])
  i956.m_fontSize = i957[41]
  i956.m_fontSizeBase = i957[42]
  i956.m_fontWeight = i957[43]
  i956.m_enableAutoSizing = !!i957[44]
  i956.m_fontSizeMin = i957[45]
  i956.m_fontSizeMax = i957[46]
  i956.m_fontStyle = i957[47]
  i956.m_HorizontalAlignment = i957[48]
  i956.m_VerticalAlignment = i957[49]
  i956.m_textAlignment = i957[50]
  i956.m_characterSpacing = i957[51]
  i956.m_characterHorizontalScale = i957[52]
  i956.m_wordSpacing = i957[53]
  i956.m_lineSpacing = i957[54]
  i956.m_lineSpacingMax = i957[55]
  i956.m_paragraphSpacing = i957[56]
  i956.m_charWidthMaxAdj = i957[57]
  i956.m_TextWrappingMode = i957[58]
  i956.m_wordWrappingRatios = i957[59]
  i956.m_overflowMode = i957[60]
  request.r(i957[61], i957[62], 0, i956, 'm_linkedTextComponent')
  request.r(i957[63], i957[64], 0, i956, 'parentLinkedComponent')
  i956.m_enableKerning = !!i957[65]
  var i963 = i957[66]
  var i962 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i963.length; i += 1) {
    i962.add(i963[i + 0]);
  }
  i956.m_ActiveFontFeatures = i962
  i956.m_enableExtraPadding = !!i957[67]
  i956.checkPaddingRequired = !!i957[68]
  i956.m_isRichText = !!i957[69]
  i956.m_parseCtrlCharacters = !!i957[70]
  i956.m_isOrthographic = !!i957[71]
  i956.m_isCullingEnabled = !!i957[72]
  i956.m_horizontalMapping = i957[73]
  i956.m_verticalMapping = i957[74]
  i956.m_uvLineOffset = i957[75]
  i956.m_geometrySortingOrder = i957[76]
  i956.m_IsTextObjectScaleStatic = !!i957[77]
  i956.m_VertexBufferAutoSizeReduction = !!i957[78]
  i956.m_useMaxVisibleDescender = !!i957[79]
  i956.m_pageToDisplay = i957[80]
  i956.m_margin = new pc.Vec4( i957[81], i957[82], i957[83], i957[84] )
  i956.m_isUsingLegacyAnimationComponent = !!i957[85]
  i956.m_isVolumetricText = !!i957[86]
  request.r(i957[87], i957[88], 0, i956, 'm_Material')
  i956.m_EmojiFallbackSupport = !!i957[89]
  i956.m_Maskable = !!i957[90]
  i956.m_Color = new pc.Color(i957[91], i957[92], i957[93], i957[94])
  i956.m_RaycastTarget = !!i957[95]
  i956.m_RaycastPadding = new pc.Vec4( i957[96], i957[97], i957[98], i957[99] )
  return i956
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i964 = root || request.c( 'TMPro.VertexGradient' )
  var i965 = data
  i964.topLeft = new pc.Color(i965[0], i965[1], i965[2], i965[3])
  i964.topRight = new pc.Color(i965[4], i965[5], i965[6], i965[7])
  i964.bottomLeft = new pc.Color(i965[8], i965[9], i965[10], i965[11])
  i964.bottomRight = new pc.Color(i965[12], i965[13], i965[14], i965[15])
  return i964
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i969 = data
  request.r(i969[0], i969[1], 0, i968, 'm_FirstSelected')
  i968.m_sendNavigationEvents = !!i969[2]
  i968.m_DragThreshold = i969[3]
  return i968
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i970 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i971 = data
  i970.m_HorizontalAxis = i971[0]
  i970.m_VerticalAxis = i971[1]
  i970.m_SubmitButton = i971[2]
  i970.m_CancelButton = i971[3]
  i970.m_InputActionsPerSecond = i971[4]
  i970.m_RepeatDelay = i971[5]
  i970.m_ForceModuleActive = !!i971[6]
  i970.m_SendPointerHoverToParent = !!i971[7]
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i972 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i973 = data
  i972.type = i973[0]
  i972.color = new pc.Color(i973[1], i973[2], i973[3], i973[4])
  i972.cullingMask = i973[5]
  i972.intensity = i973[6]
  i972.range = i973[7]
  i972.spotAngle = i973[8]
  i972.shadows = i973[9]
  i972.shadowNormalBias = i973[10]
  i972.shadowBias = i973[11]
  i972.shadowStrength = i973[12]
  i972.shadowResolution = i973[13]
  i972.lightmapBakeType = i973[14]
  i972.renderMode = i973[15]
  request.r(i973[16], i973[17], 0, i972, 'cookie')
  i972.cookieSize = i973[18]
  i972.shadowNearPlane = i973[19]
  i972.occlusionMaskChannel = i973[20]
  i972.isBaked = !!i973[21]
  i972.mixedLightingMode = i973[22]
  i972.enabled = !!i973[23]
  return i972
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i974 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i975 = data
  i974.color = new pc.Color(i975[0], i975[1], i975[2], i975[3])
  request.r(i975[4], i975[5], 0, i974, 'sprite')
  i974.flipX = !!i975[6]
  i974.flipY = !!i975[7]
  i974.drawMode = i975[8]
  i974.size = new pc.Vec2( i975[9], i975[10] )
  i974.tileMode = i975[11]
  i974.adaptiveModeThreshold = i975[12]
  i974.maskInteraction = i975[13]
  i974.spriteSortPoint = i975[14]
  i974.enabled = !!i975[15]
  request.r(i975[16], i975[17], 0, i974, 'sharedMaterial')
  var i977 = i975[18]
  var i976 = []
  for(var i = 0; i < i977.length; i += 2) {
  request.r(i977[i + 0], i977[i + 1], 2, i976, '')
  }
  i974.sharedMaterials = i976
  i974.receiveShadows = !!i975[19]
  i974.shadowCastingMode = i975[20]
  i974.sortingLayerID = i975[21]
  i974.sortingOrder = i975[22]
  i974.lightmapIndex = i975[23]
  i974.lightmapSceneIndex = i975[24]
  i974.lightmapScaleOffset = new pc.Vec4( i975[25], i975[26], i975[27], i975[28] )
  i974.lightProbeUsage = i975[29]
  i974.reflectionProbeUsage = i975[30]
  return i974
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i978 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i979 = data
  request.r(i979[0], i979[1], 0, i978, 'm_Texture')
  i978.m_UVRect = UnityEngine.Rect.MinMaxRect(i979[2], i979[3], i979[4], i979[5])
  request.r(i979[6], i979[7], 0, i978, 'm_Material')
  i978.m_Maskable = !!i979[8]
  i978.m_Color = new pc.Color(i979[9], i979[10], i979[11], i979[12])
  i978.m_RaycastTarget = !!i979[13]
  i978.m_RaycastPadding = new pc.Vec4( i979[14], i979[15], i979[16], i979[17] )
  return i978
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.UI.Image' )
  var i981 = data
  request.r(i981[0], i981[1], 0, i980, 'm_Sprite')
  i980.m_Type = i981[2]
  i980.m_PreserveAspect = !!i981[3]
  i980.m_FillCenter = !!i981[4]
  i980.m_FillMethod = i981[5]
  i980.m_FillAmount = i981[6]
  i980.m_FillClockwise = !!i981[7]
  i980.m_FillOrigin = i981[8]
  i980.m_UseSpriteMesh = !!i981[9]
  i980.m_PixelsPerUnitMultiplier = i981[10]
  request.r(i981[11], i981[12], 0, i980, 'm_Material')
  i980.m_Maskable = !!i981[13]
  i980.m_Color = new pc.Color(i981[14], i981[15], i981[16], i981[17])
  i980.m_RaycastTarget = !!i981[18]
  i980.m_RaycastPadding = new pc.Vec4( i981[19], i981[20], i981[21], i981[22] )
  return i980
}

Deserializers["V01GameplayPointer"] = function (request, data, root) {
  var i982 = root || request.c( 'V01GameplayPointer' )
  var i983 = data
  request.r(i983[0], i983[1], 0, i982, 'game')
  request.r(i983[2], i983[3], 0, i982, 'pad')
  request.r(i983[4], i983[5], 0, i982, 'thumb')
  i982.jump = !!i983[6]
  return i982
}

Deserializers["UnityEngine.UI.Shadow"] = function (request, data, root) {
  var i984 = root || request.c( 'UnityEngine.UI.Shadow' )
  var i985 = data
  i984.m_EffectColor = new pc.Color(i985[0], i985[1], i985[2], i985[3])
  i984.m_EffectDistance = new pc.Vec2( i985[4], i985[5] )
  i984.m_UseGraphicAlpha = !!i985[6]
  return i984
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i986 = root || request.c( 'UnityEngine.UI.Button' )
  var i987 = data
  i986.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i987[0], i986.m_OnClick)
  i986.m_Navigation = request.d('UnityEngine.UI.Navigation', i987[1], i986.m_Navigation)
  i986.m_Transition = i987[2]
  i986.m_Colors = request.d('UnityEngine.UI.ColorBlock', i987[3], i986.m_Colors)
  i986.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i987[4], i986.m_SpriteState)
  i986.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i987[5], i986.m_AnimationTriggers)
  i986.m_Interactable = !!i987[6]
  request.r(i987[7], i987[8], 0, i986, 'm_TargetGraphic')
  return i986
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i988 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i989 = data
  i988.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i989[0], i988.m_PersistentCalls)
  return i988
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i990 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i991 = data
  var i993 = i991[0]
  var i992 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i993.length; i += 1) {
    i992.add(request.d('UnityEngine.Events.PersistentCall', i993[i + 0]));
  }
  i990.m_Calls = i992
  return i990
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i996 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i997 = data
  request.r(i997[0], i997[1], 0, i996, 'm_Target')
  i996.m_TargetAssemblyTypeName = i997[2]
  i996.m_MethodName = i997[3]
  i996.m_Mode = i997[4]
  i996.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i997[5], i996.m_Arguments)
  i996.m_CallState = i997[6]
  return i996
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i998 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i999 = data
  i998.m_Mode = i999[0]
  i998.m_WrapAround = !!i999[1]
  request.r(i999[2], i999[3], 0, i998, 'm_SelectOnUp')
  request.r(i999[4], i999[5], 0, i998, 'm_SelectOnDown')
  request.r(i999[6], i999[7], 0, i998, 'm_SelectOnLeft')
  request.r(i999[8], i999[9], 0, i998, 'm_SelectOnRight')
  return i998
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1000 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1001 = data
  i1000.m_NormalColor = new pc.Color(i1001[0], i1001[1], i1001[2], i1001[3])
  i1000.m_HighlightedColor = new pc.Color(i1001[4], i1001[5], i1001[6], i1001[7])
  i1000.m_PressedColor = new pc.Color(i1001[8], i1001[9], i1001[10], i1001[11])
  i1000.m_SelectedColor = new pc.Color(i1001[12], i1001[13], i1001[14], i1001[15])
  i1000.m_DisabledColor = new pc.Color(i1001[16], i1001[17], i1001[18], i1001[19])
  i1000.m_ColorMultiplier = i1001[20]
  i1000.m_FadeDuration = i1001[21]
  return i1000
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1002 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1003 = data
  request.r(i1003[0], i1003[1], 0, i1002, 'm_HighlightedSprite')
  request.r(i1003[2], i1003[3], 0, i1002, 'm_PressedSprite')
  request.r(i1003[4], i1003[5], 0, i1002, 'm_SelectedSprite')
  request.r(i1003[6], i1003[7], 0, i1002, 'm_DisabledSprite')
  return i1002
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1004 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1005 = data
  i1004.m_NormalTrigger = i1005[0]
  i1004.m_HighlightedTrigger = i1005[1]
  i1004.m_PressedTrigger = i1005[2]
  i1004.m_SelectedTrigger = i1005[3]
  i1004.m_DisabledTrigger = i1005[4]
  return i1004
}

Deserializers["V01HuntUIEffect"] = function (request, data, root) {
  var i1006 = root || request.c( 'V01HuntUIEffect' )
  var i1007 = data
  request.r(i1007[0], i1007[1], 0, i1006, 'hud')
  request.r(i1007[2], i1007[3], 0, i1006, 'button')
  i1006.baseScale = new pc.Vec3( i1007[4], i1007[5], i1007[6] )
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i1009 = data
  i1008.center = new pc.Vec3( i1009[0], i1009[1], i1009[2] )
  i1008.radius = i1009[3]
  i1008.height = i1009[4]
  i1008.direction = i1009[5]
  i1008.enabled = !!i1009[6]
  i1008.isTrigger = !!i1009[7]
  request.r(i1009[8], i1009[9], 0, i1008, 'material')
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1011 = data
  i1010.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1011[0], i1010.main)
  i1010.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1011[1], i1010.colorBySpeed)
  i1010.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1011[2], i1010.colorOverLifetime)
  i1010.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1011[3], i1010.emission)
  i1010.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1011[4], i1010.rotationBySpeed)
  i1010.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1011[5], i1010.rotationOverLifetime)
  i1010.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1011[6], i1010.shape)
  i1010.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1011[7], i1010.sizeBySpeed)
  i1010.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1011[8], i1010.sizeOverLifetime)
  i1010.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1011[9], i1010.textureSheetAnimation)
  i1010.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1011[10], i1010.velocityOverLifetime)
  i1010.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1011[11], i1010.noise)
  i1010.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1011[12], i1010.inheritVelocity)
  i1010.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1011[13], i1010.forceOverLifetime)
  i1010.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1011[14], i1010.limitVelocityOverLifetime)
  i1010.useAutoRandomSeed = !!i1011[15]
  i1010.randomSeed = i1011[16]
  return i1010
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1012 = root || new pc.ParticleSystemMain()
  var i1013 = data
  i1012.duration = i1013[0]
  i1012.loop = !!i1013[1]
  i1012.prewarm = !!i1013[2]
  i1012.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[3], i1012.startDelay)
  i1012.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[4], i1012.startLifetime)
  i1012.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[5], i1012.startSpeed)
  i1012.startSize3D = !!i1013[6]
  i1012.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[7], i1012.startSizeX)
  i1012.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[8], i1012.startSizeY)
  i1012.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[9], i1012.startSizeZ)
  i1012.startRotation3D = !!i1013[10]
  i1012.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[11], i1012.startRotationX)
  i1012.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[12], i1012.startRotationY)
  i1012.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[13], i1012.startRotationZ)
  i1012.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1013[14], i1012.startColor)
  i1012.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1013[15], i1012.gravityModifier)
  i1012.simulationSpace = i1013[16]
  request.r(i1013[17], i1013[18], 0, i1012, 'customSimulationSpace')
  i1012.simulationSpeed = i1013[19]
  i1012.useUnscaledTime = !!i1013[20]
  i1012.scalingMode = i1013[21]
  i1012.playOnAwake = !!i1013[22]
  i1012.maxParticles = i1013[23]
  i1012.emitterVelocityMode = i1013[24]
  i1012.stopAction = i1013[25]
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1014 = root || new pc.MinMaxCurve()
  var i1015 = data
  i1014.mode = i1015[0]
  i1014.curveMin = new pc.AnimationCurve( { keys_flow: i1015[1] } )
  i1014.curveMax = new pc.AnimationCurve( { keys_flow: i1015[2] } )
  i1014.curveMultiplier = i1015[3]
  i1014.constantMin = i1015[4]
  i1014.constantMax = i1015[5]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1016 = root || new pc.MinMaxGradient()
  var i1017 = data
  i1016.mode = i1017[0]
  i1016.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1017[1], i1016.gradientMin)
  i1016.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1017[2], i1016.gradientMax)
  i1016.colorMin = new pc.Color(i1017[3], i1017[4], i1017[5], i1017[6])
  i1016.colorMax = new pc.Color(i1017[7], i1017[8], i1017[9], i1017[10])
  return i1016
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1019 = data
  i1018.mode = i1019[0]
  var i1021 = i1019[1]
  var i1020 = []
  for(var i = 0; i < i1021.length; i += 1) {
    i1020.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1021[i + 0]) );
  }
  i1018.colorKeys = i1020
  var i1023 = i1019[2]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1023[i + 0]) );
  }
  i1018.alphaKeys = i1022
  return i1018
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1024 = root || new pc.ParticleSystemColorBySpeed()
  var i1025 = data
  i1024.enabled = !!i1025[0]
  i1024.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1025[1], i1024.color)
  i1024.range = new pc.Vec2( i1025[2], i1025[3] )
  return i1024
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1028 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1029 = data
  i1028.color = new pc.Color(i1029[0], i1029[1], i1029[2], i1029[3])
  i1028.time = i1029[4]
  return i1028
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1033 = data
  i1032.alpha = i1033[0]
  i1032.time = i1033[1]
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1034 = root || new pc.ParticleSystemColorOverLifetime()
  var i1035 = data
  i1034.enabled = !!i1035[0]
  i1034.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1035[1], i1034.color)
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1036 = root || new pc.ParticleSystemEmitter()
  var i1037 = data
  i1036.enabled = !!i1037[0]
  i1036.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1037[1], i1036.rateOverTime)
  i1036.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1037[2], i1036.rateOverDistance)
  var i1039 = i1037[3]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 1) {
    i1038.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1039[i + 0]) );
  }
  i1036.bursts = i1038
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1042 = root || new pc.ParticleSystemBurst()
  var i1043 = data
  i1042.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1043[0], i1042.count)
  i1042.cycleCount = i1043[1]
  i1042.minCount = i1043[2]
  i1042.maxCount = i1043[3]
  i1042.repeatInterval = i1043[4]
  i1042.time = i1043[5]
  return i1042
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1044 = root || new pc.ParticleSystemRotationBySpeed()
  var i1045 = data
  i1044.enabled = !!i1045[0]
  i1044.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[1], i1044.x)
  i1044.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[2], i1044.y)
  i1044.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[3], i1044.z)
  i1044.separateAxes = !!i1045[4]
  i1044.range = new pc.Vec2( i1045[5], i1045[6] )
  return i1044
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1046 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1047 = data
  i1046.enabled = !!i1047[0]
  i1046.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[1], i1046.x)
  i1046.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[2], i1046.y)
  i1046.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[3], i1046.z)
  i1046.separateAxes = !!i1047[4]
  return i1046
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1048 = root || new pc.ParticleSystemShape()
  var i1049 = data
  i1048.enabled = !!i1049[0]
  i1048.shapeType = i1049[1]
  i1048.randomDirectionAmount = i1049[2]
  i1048.sphericalDirectionAmount = i1049[3]
  i1048.randomPositionAmount = i1049[4]
  i1048.alignToDirection = !!i1049[5]
  i1048.radius = i1049[6]
  i1048.radiusMode = i1049[7]
  i1048.radiusSpread = i1049[8]
  i1048.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1049[9], i1048.radiusSpeed)
  i1048.radiusThickness = i1049[10]
  i1048.angle = i1049[11]
  i1048.length = i1049[12]
  i1048.boxThickness = new pc.Vec3( i1049[13], i1049[14], i1049[15] )
  i1048.meshShapeType = i1049[16]
  request.r(i1049[17], i1049[18], 0, i1048, 'mesh')
  request.r(i1049[19], i1049[20], 0, i1048, 'meshRenderer')
  request.r(i1049[21], i1049[22], 0, i1048, 'skinnedMeshRenderer')
  i1048.useMeshMaterialIndex = !!i1049[23]
  i1048.meshMaterialIndex = i1049[24]
  i1048.useMeshColors = !!i1049[25]
  i1048.normalOffset = i1049[26]
  i1048.arc = i1049[27]
  i1048.arcMode = i1049[28]
  i1048.arcSpread = i1049[29]
  i1048.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1049[30], i1048.arcSpeed)
  i1048.donutRadius = i1049[31]
  i1048.position = new pc.Vec3( i1049[32], i1049[33], i1049[34] )
  i1048.rotation = new pc.Vec3( i1049[35], i1049[36], i1049[37] )
  i1048.scale = new pc.Vec3( i1049[38], i1049[39], i1049[40] )
  return i1048
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1050 = root || new pc.ParticleSystemSizeBySpeed()
  var i1051 = data
  i1050.enabled = !!i1051[0]
  i1050.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[1], i1050.x)
  i1050.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[2], i1050.y)
  i1050.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[3], i1050.z)
  i1050.separateAxes = !!i1051[4]
  i1050.range = new pc.Vec2( i1051[5], i1051[6] )
  return i1050
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1052 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1053 = data
  i1052.enabled = !!i1053[0]
  i1052.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[1], i1052.x)
  i1052.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[2], i1052.y)
  i1052.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[3], i1052.z)
  i1052.separateAxes = !!i1053[4]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1054 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1055 = data
  i1054.enabled = !!i1055[0]
  i1054.mode = i1055[1]
  i1054.animation = i1055[2]
  i1054.numTilesX = i1055[3]
  i1054.numTilesY = i1055[4]
  i1054.useRandomRow = !!i1055[5]
  i1054.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1055[6], i1054.frameOverTime)
  i1054.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1055[7], i1054.startFrame)
  i1054.cycleCount = i1055[8]
  i1054.rowIndex = i1055[9]
  i1054.flipU = i1055[10]
  i1054.flipV = i1055[11]
  i1054.spriteCount = i1055[12]
  var i1057 = i1055[13]
  var i1056 = []
  for(var i = 0; i < i1057.length; i += 2) {
  request.r(i1057[i + 0], i1057[i + 1], 2, i1056, '')
  }
  i1054.sprites = i1056
  return i1054
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1060 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1061 = data
  i1060.enabled = !!i1061[0]
  i1060.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[1], i1060.x)
  i1060.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[2], i1060.y)
  i1060.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[3], i1060.z)
  i1060.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[4], i1060.radial)
  i1060.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[5], i1060.speedModifier)
  i1060.space = i1061[6]
  i1060.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[7], i1060.orbitalX)
  i1060.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[8], i1060.orbitalY)
  i1060.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[9], i1060.orbitalZ)
  i1060.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[10], i1060.orbitalOffsetX)
  i1060.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[11], i1060.orbitalOffsetY)
  i1060.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1061[12], i1060.orbitalOffsetZ)
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1062 = root || new pc.ParticleSystemNoise()
  var i1063 = data
  i1062.enabled = !!i1063[0]
  i1062.separateAxes = !!i1063[1]
  i1062.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[2], i1062.strengthX)
  i1062.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[3], i1062.strengthY)
  i1062.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[4], i1062.strengthZ)
  i1062.frequency = i1063[5]
  i1062.damping = !!i1063[6]
  i1062.octaveCount = i1063[7]
  i1062.octaveMultiplier = i1063[8]
  i1062.octaveScale = i1063[9]
  i1062.quality = i1063[10]
  i1062.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[11], i1062.scrollSpeed)
  i1062.scrollSpeedMultiplier = i1063[12]
  i1062.remapEnabled = !!i1063[13]
  i1062.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[14], i1062.remapX)
  i1062.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[15], i1062.remapY)
  i1062.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[16], i1062.remapZ)
  i1062.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[17], i1062.positionAmount)
  i1062.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[18], i1062.rotationAmount)
  i1062.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1063[19], i1062.sizeAmount)
  return i1062
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1064 = root || new pc.ParticleSystemInheritVelocity()
  var i1065 = data
  i1064.enabled = !!i1065[0]
  i1064.mode = i1065[1]
  i1064.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1065[2], i1064.curve)
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1066 = root || new pc.ParticleSystemForceOverLifetime()
  var i1067 = data
  i1066.enabled = !!i1067[0]
  i1066.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1067[1], i1066.x)
  i1066.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1067[2], i1066.y)
  i1066.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1067[3], i1066.z)
  i1066.space = i1067[4]
  i1066.randomized = !!i1067[5]
  return i1066
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1068 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1069 = data
  i1068.enabled = !!i1069[0]
  i1068.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1069[1], i1068.limit)
  i1068.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1069[2], i1068.limitX)
  i1068.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1069[3], i1068.limitY)
  i1068.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1069[4], i1068.limitZ)
  i1068.dampen = i1069[5]
  i1068.separateAxes = !!i1069[6]
  i1068.space = i1069[7]
  i1068.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1069[8], i1068.drag)
  i1068.multiplyDragByParticleSize = !!i1069[9]
  i1068.multiplyDragByParticleVelocity = !!i1069[10]
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1071 = data
  request.r(i1071[0], i1071[1], 0, i1070, 'mesh')
  i1070.meshCount = i1071[2]
  i1070.activeVertexStreamsCount = i1071[3]
  i1070.alignment = i1071[4]
  i1070.renderMode = i1071[5]
  i1070.sortMode = i1071[6]
  i1070.lengthScale = i1071[7]
  i1070.velocityScale = i1071[8]
  i1070.cameraVelocityScale = i1071[9]
  i1070.normalDirection = i1071[10]
  i1070.sortingFudge = i1071[11]
  i1070.minParticleSize = i1071[12]
  i1070.maxParticleSize = i1071[13]
  i1070.pivot = new pc.Vec3( i1071[14], i1071[15], i1071[16] )
  request.r(i1071[17], i1071[18], 0, i1070, 'trailMaterial')
  i1070.applyActiveColorSpace = !!i1071[19]
  i1070.enabled = !!i1071[20]
  request.r(i1071[21], i1071[22], 0, i1070, 'sharedMaterial')
  var i1073 = i1071[23]
  var i1072 = []
  for(var i = 0; i < i1073.length; i += 2) {
  request.r(i1073[i + 0], i1073[i + 1], 2, i1072, '')
  }
  i1070.sharedMaterials = i1072
  i1070.receiveShadows = !!i1071[24]
  i1070.shadowCastingMode = i1071[25]
  i1070.sortingLayerID = i1071[26]
  i1070.sortingOrder = i1071[27]
  i1070.lightmapIndex = i1071[28]
  i1070.lightmapSceneIndex = i1071[29]
  i1070.lightmapScaleOffset = new pc.Vec4( i1071[30], i1071[31], i1071[32], i1071[33] )
  i1070.lightProbeUsage = i1071[34]
  i1070.reflectionProbeUsage = i1071[35]
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1075 = data
  i1074.aspect = i1075[0]
  i1074.orthographic = !!i1075[1]
  i1074.orthographicSize = i1075[2]
  i1074.backgroundColor = new pc.Color(i1075[3], i1075[4], i1075[5], i1075[6])
  i1074.nearClipPlane = i1075[7]
  i1074.farClipPlane = i1075[8]
  i1074.fieldOfView = i1075[9]
  i1074.depth = i1075[10]
  i1074.clearFlags = i1075[11]
  i1074.cullingMask = i1075[12]
  i1074.rect = i1075[13]
  request.r(i1075[14], i1075[15], 0, i1074, 'targetTexture')
  i1074.usePhysicalProperties = !!i1075[16]
  i1074.focalLength = i1075[17]
  i1074.sensorSize = new pc.Vec2( i1075[18], i1075[19] )
  i1074.lensShift = new pc.Vec2( i1075[20], i1075[21] )
  i1074.gateFit = i1075[22]
  i1074.commandBufferCount = i1075[23]
  i1074.cameraType = i1075[24]
  i1074.enabled = !!i1075[25]
  return i1074
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i1076 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i1077 = data
  i1076.m_StartCorner = i1077[0]
  i1076.m_StartAxis = i1077[1]
  i1076.m_CellSize = new pc.Vec2( i1077[2], i1077[3] )
  i1076.m_Spacing = new pc.Vec2( i1077[4], i1077[5] )
  i1076.m_Constraint = i1077[6]
  i1076.m_ConstraintCount = i1077[7]
  i1076.m_Padding = UnityEngine.RectOffset.FromPaddings(i1077[8], i1077[9], i1077[10], i1077[11])
  i1076.m_ChildAlignment = i1077[12]
  return i1076
}

Deserializers["V01GameController"] = function (request, data, root) {
  var i1078 = root || request.c( 'V01GameController' )
  var i1079 = data
  request.r(i1079[0], i1079[1], 0, i1078, 'player')
  request.r(i1079[2], i1079[3], 0, i1078, 'cameraRig')
  request.r(i1079[4], i1079[5], 0, i1078, 'human')
  request.r(i1079[6], i1079[7], 0, i1078, 'follow')
  request.r(i1079[8], i1079[9], 0, i1078, 'nickname')
  request.r(i1079[10], i1079[11], 0, i1078, 'stick')
  request.r(i1079[12], i1079[13], 0, i1078, 'hud')
  request.r(i1079[14], i1079[15], 0, i1078, 'world')
  request.r(i1079[16], i1079[17], 0, i1078, 'store')
  var i1081 = i1079[18]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 2) {
  request.r(i1081[i + 0], i1081[i + 1], 2, i1080, '')
  }
  i1078.pads = i1080
  var i1083 = i1079[19]
  var i1082 = []
  for(var i = 0; i < i1083.length; i += 2) {
  request.r(i1083[i + 0], i1083[i + 1], 2, i1082, '')
  }
  i1078.gates = i1082
  i1078.costs = i1079[20]
  var i1085 = i1079[21]
  var i1084 = []
  for(var i = 0; i < i1085.length; i += 1) {
    i1084.push( i1085[i + 0] );
  }
  i1078.zones = i1084
  request.r(i1079[22], i1079[23], 0, i1078, 'sound')
  request.r(i1079[24], i1079[25], 0, i1078, 'steps')
  request.r(i1079[26], i1079[27], 0, i1078, 'pickup')
  request.r(i1079[28], i1079[29], 0, i1078, 'morph')
  request.r(i1079[30], i1079[31], 0, i1078, 'jump')
  request.r(i1079[32], i1079[33], 0, i1078, 'home')
  request.r(i1079[34], i1079[35], 0, i1078, 'open')
  request.r(i1079[36], i1079[37], 0, i1078, 'death')
  request.r(i1079[38], i1079[39], 0, i1078, 'rebirth')
  request.r(i1079[40], i1079[41], 0, i1078, 'win')
  request.r(i1079[42], i1079[43], 0, i1078, 'fail')
  request.r(i1079[44], i1079[45], 0, i1078, 'dust')
  request.r(i1079[46], i1079[47], 0, i1078, 'song')
  request.r(i1079[48], i1079[49], 0, i1078, 'poof')
  request.r(i1079[50], i1079[51], 0, i1078, 'morphDust')
  request.r(i1079[52], i1079[53], 0, i1078, 'checkpointSmoke')
  request.r(i1079[54], i1079[55], 0, i1078, 'guide')
  var i1087 = i1079[56]
  var i1086 = []
  for(var i = 0; i < i1087.length; i += 1) {
    i1086.push( !!i1087[i + 0] );
  }
  i1078.owned = i1086
  i1078.singing = !!i1079[57]
  i1078.muteOthers = !!i1079[58]
  i1078.muted = !!i1079[59]
  request.r(i1079[60], i1079[61], 0, i1078, 'luna')
  request.r(i1079[62], i1079[63], 0, i1078, 'downloadPad')
  request.r(i1079[64], i1079[65], 0, i1078, 'parkourDownloadPad')
  request.r(i1079[66], i1079[67], 0, i1078, 'playerName')
  request.r(i1079[68], i1079[69], 0, i1078, 'shopWall')
  request.r(i1079[70], i1079[71], 0, i1078, 'westWall')
  request.r(i1079[72], i1079[73], 0, i1078, 'eastWall')
  request.r(i1079[74], i1079[75], 0, i1078, 'northWall')
  request.r(i1079[76], i1079[77], 0, i1078, 'zoneWall')
  request.r(i1079[78], i1079[79], 0, i1078, 'pickupSource')
  request.r(i1079[80], i1079[81], 0, i1078, 'jumpSource')
  request.r(i1079[82], i1079[83], 0, i1078, 'eventSource')
  var i1089 = i1079[84]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 2) {
  request.r(i1089[i + 0], i1089[i + 1], 2, i1088, '')
  }
  i1078.deathPoints = i1088
  request.r(i1079[85], i1079[86], 0, i1078, 'worldCamera')
  request.r(i1079[87], i1079[88], 0, i1078, 'deathDisplayCamera')
  request.r(i1079[89], i1079[90], 0, i1078, 'deathView')
  request.r(i1079[91], i1079[92], 0, i1078, 'leftArm')
  request.r(i1079[93], i1079[94], 0, i1078, 'rightArm')
  request.r(i1079[95], i1079[96], 0, i1078, 'leftForearm')
  request.r(i1079[97], i1079[98], 0, i1078, 'rightForearm')
  return i1078
}

Deserializers["V01HuntHUD"] = function (request, data, root) {
  var i1092 = root || request.c( 'V01HuntHUD' )
  var i1093 = data
  request.r(i1093[0], i1093[1], 0, i1092, 'wallet')
  request.r(i1093[2], i1093[3], 0, i1092, 'nextName')
  request.r(i1093[4], i1093[5], 0, i1092, 'nextCost')
  request.r(i1093[6], i1093[7], 0, i1092, 'message')
  request.r(i1093[8], i1093[9], 0, i1092, 'spinTime')
  request.r(i1093[10], i1093[11], 0, i1092, 'progress')
  var i1095 = i1093[12]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 2) {
  request.r(i1095[i + 0], i1095[i + 1], 2, i1094, '')
  }
  i1092.icons = i1094
  var i1097 = i1093[13]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 2) {
  request.r(i1097[i + 0], i1097[i + 1], 2, i1096, '')
  }
  i1092.red = i1096
  var i1099 = i1093[14]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 2) {
  request.r(i1099[i + 0], i1099[i + 1], 2, i1098, '')
  }
  i1092.gray = i1098
  var i1101 = i1093[15]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 2) {
  request.r(i1101[i + 0], i1101[i + 1], 2, i1100, '')
  }
  i1092.yellow = i1100
  var i1103 = i1093[16]
  var i1102 = []
  for(var i = 0; i < i1103.length; i += 2) {
  request.r(i1103[i + 0], i1103[i + 1], 2, i1102, '')
  }
  i1092.prices = i1102
  request.r(i1093[17], i1093[18], 0, i1092, 'wheelWindow')
  request.r(i1093[19], i1093[20], 0, i1092, 'spinReady')
  request.r(i1093[21], i1093[22], 0, i1092, 'home')
  request.r(i1093[23], i1093[24], 0, i1092, 'reset')
  request.r(i1093[25], i1093[26], 0, i1092, 'spin')
  request.r(i1093[27], i1093[28], 0, i1092, 'closeSpin')
  request.r(i1093[29], i1093[30], 0, i1092, 'music')
  request.r(i1093[31], i1093[32], 0, i1092, 'others')
  request.r(i1093[33], i1093[34], 0, i1092, 'mute')
  var i1105 = i1093[35]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 2) {
  request.r(i1105[i + 0], i1105[i + 1], 2, i1104, '')
  }
  i1092.offIcons = i1104
  var i1107 = i1093[36]
  var i1106 = []
  for(var i = 0; i < i1107.length; i += 2) {
  request.r(i1107[i + 0], i1107[i + 1], 2, i1106, '')
  }
  i1092.onIcons = i1106
  request.r(i1093[37], i1093[38], 0, i1092, 'reward')
  request.r(i1093[39], i1093[40], 0, i1092, 'rayLayer')
  var i1109 = i1093[41]
  var i1108 = []
  for(var i = 0; i < i1109.length; i += 2) {
  request.r(i1109[i + 0], i1109[i + 1], 2, i1108, '')
  }
  i1092.rewardRays = i1108
  request.r(i1093[42], i1093[43], 0, i1092, 'popupSound')
  request.r(i1093[44], i1093[45], 0, i1092, 'closeSound')
  request.r(i1093[46], i1093[47], 0, i1092, 'spinnerIcon')
  request.r(i1093[48], i1093[49], 0, i1092, 'musicHint')
  request.r(i1093[50], i1093[51], 0, i1092, 'shortage')
  request.r(i1093[52], i1093[53], 0, i1092, 'layout')
  var i1111 = i1093[54]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 2) {
    i1110.push( new pc.Vec2( i1111[i + 0], i1111[i + 1] ) );
  }
  i1092.openFrames = i1110
  var i1113 = i1093[55]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 2) {
    i1112.push( new pc.Vec2( i1113[i + 0], i1113[i + 1] ) );
  }
  i1092.closeFrames = i1112
  var i1115 = i1093[56]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 2) {
    i1114.push( new pc.Vec2( i1115[i + 0], i1115[i + 1] ) );
  }
  i1092.pressFrames = i1114
  var i1117 = i1093[57]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( request.d('V01HuntHUD+CrystalPopup', i1117[i + 0]) );
  }
  i1092.pickups = i1116
  request.r(i1093[58], i1093[59], 0, i1092, 'lossPanel')
  request.r(i1093[60], i1093[61], 0, i1092, 'hand')
  request.r(i1093[62], i1093[63], 0, i1092, 'wallOffer')
  request.r(i1093[64], i1093[65], 0, i1092, 'canvasRect')
  request.r(i1093[66], i1093[67], 0, i1092, 'tutorialCaption')
  request.r(i1093[68], i1093[69], 0, i1092, 'instruction')
  request.r(i1093[70], i1093[71], 0, i1092, 'view')
  request.r(i1093[72], i1093[73], 0, i1092, 'joystick')
  request.r(i1093[74], i1093[75], 0, i1092, 'jumpControl')
  var i1119 = i1093[76]
  var i1118 = []
  for(var i = 0; i < i1119.length; i += 1) {
    i1118.push( i1119[i + 0] );
  }
  i1092.hints = i1118
  i1092.readyColor = new pc.Color(i1093[77], i1093[78], i1093[79], i1093[80])
  i1092.crystalRange = i1093[81]
  return i1092
}

Deserializers["V01HuntHUD+CrystalPopup"] = function (request, data, root) {
  var i1130 = root || request.c( 'V01HuntHUD+CrystalPopup' )
  var i1131 = data
  request.r(i1131[0], i1131[1], 0, i1130, 'label')
  request.r(i1131[2], i1131[3], 0, i1130, 'icon')
  return i1130
}

Deserializers["V01HuntWorld"] = function (request, data, root) {
  var i1132 = root || request.c( 'V01HuntWorld' )
  var i1133 = data
  var i1135 = i1133[0]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 1) {
    i1134.push( request.d('V01HuntWorld+Zone', i1135[i + 0]) );
  }
  i1132.zones = i1134
  var i1137 = i1133[1]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 1) {
    i1136.push( request.d('V01HuntWorld+Bot', i1137[i + 0]) );
  }
  i1132.bots = i1136
  var i1139 = i1133[2]
  var i1138 = []
  for(var i = 0; i < i1139.length; i += 2) {
  request.r(i1139[i + 0], i1139[i + 1], 2, i1138, '')
  }
  i1132.signs = i1138
  var i1141 = i1133[3]
  var i1140 = []
  for(var i = 0; i < i1141.length; i += 2) {
  request.r(i1141[i + 0], i1141[i + 1], 2, i1140, '')
  }
  i1132.stage = i1140
  var i1143 = i1133[4]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 2) {
  request.r(i1143[i + 0], i1143[i + 1], 2, i1142, '')
  }
  i1132.lava = i1142
  request.r(i1133[5], i1133[6], 0, i1132, 'finish')
  request.r(i1133[7], i1133[8], 0, i1132, 'course')
  request.r(i1133[9], i1133[10], 0, i1132, 'speed')
  request.r(i1133[11], i1133[12], 0, i1132, 'bonus')
  request.r(i1133[13], i1133[14], 0, i1132, 'checkpoint')
  request.r(i1133[15], i1133[16], 0, i1132, 'wall')
  request.r(i1133[17], i1133[18], 0, i1132, 'warning')
  var i1145 = i1133[19]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 2) {
  request.r(i1145[i + 0], i1145[i + 1], 2, i1144, '')
  }
  i1132.monsterMusic = i1144
  i1132.inParkour = !!i1133[20]
  return i1132
}

Deserializers["V01HuntWorld+Zone"] = function (request, data, root) {
  var i1148 = root || request.c( 'V01HuntWorld+Zone' )
  var i1149 = data
  var i1151 = i1149[0]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 2) {
  request.r(i1151[i + 0], i1151[i + 1], 2, i1150, '')
  }
  i1148.crystals = i1150
  i1148.value = i1149[1]
  request.r(i1149[2], i1149[3], 0, i1148, 'monster')
  i1148.contactRadius = i1149[4]
  i1148.cameraRadius = i1149[5]
  return i1148
}

Deserializers["V01HuntWorld+Bot"] = function (request, data, root) {
  var i1154 = root || request.c( 'V01HuntWorld+Bot' )
  var i1155 = data
  request.r(i1155[0], i1155[1], 0, i1154, 'body')
  i1154.zone = i1155[2]
  request.r(i1155[3], i1155[4], 0, i1154, 'animator')
  var i1157 = i1155[5]
  var i1156 = []
  for(var i = 0; i < i1157.length; i += 2) {
  request.r(i1157[i + 0], i1157[i + 1], 2, i1156, '')
  }
  i1154.voices = i1156
  request.r(i1155[6], i1155[7], 0, i1154, 'notes')
  request.r(i1155[8], i1155[9], 0, i1154, 'movement')
  request.r(i1155[10], i1155[11], 0, i1154, 'deathBurst')
  return i1154
}

Deserializers["V01LunaController"] = function (request, data, root) {
  var i1160 = root || request.c( 'V01LunaController' )
  var i1161 = data
  i1160.StartingCharacter = i1161[0]
  i1160.LimitCoin = i1161[1]
  i1160.LimitTimePlay = !!i1161[2]
  i1160.TimePlay = i1161[3]
  i1160.LimitTryAgain = i1161[4]
  request.r(i1161[5], i1161[6], 0, i1160, 'game')
  var i1163 = i1161[7]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 2) {
  request.r(i1163[i + 0], i1163[i + 1], 2, i1162, '')
  }
  i1160.CTA = i1162
  request.r(i1161[8], i1161[9], 0, i1160, 'tryAgain')
  request.r(i1161[10], i1161[11], 0, i1160, 'endCard')
  return i1160
}

Deserializers["V01LayoutController"] = function (request, data, root) {
  var i1166 = root || request.c( 'V01LayoutController' )
  var i1167 = data
  request.r(i1167[0], i1167[1], 0, i1166, 'scaler')
  var i1169 = i1167[2]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 2) {
  request.r(i1169[i + 0], i1169[i + 1], 2, i1168, '')
  }
  i1166.popups = i1168
  return i1166
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1172 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1173 = data
  i1172.ambientIntensity = i1173[0]
  i1172.reflectionIntensity = i1173[1]
  i1172.ambientMode = i1173[2]
  i1172.ambientLight = new pc.Color(i1173[3], i1173[4], i1173[5], i1173[6])
  i1172.ambientSkyColor = new pc.Color(i1173[7], i1173[8], i1173[9], i1173[10])
  i1172.ambientGroundColor = new pc.Color(i1173[11], i1173[12], i1173[13], i1173[14])
  i1172.ambientEquatorColor = new pc.Color(i1173[15], i1173[16], i1173[17], i1173[18])
  i1172.fogColor = new pc.Color(i1173[19], i1173[20], i1173[21], i1173[22])
  i1172.fogEndDistance = i1173[23]
  i1172.fogStartDistance = i1173[24]
  i1172.fogDensity = i1173[25]
  i1172.fog = !!i1173[26]
  request.r(i1173[27], i1173[28], 0, i1172, 'skybox')
  i1172.fogMode = i1173[29]
  var i1175 = i1173[30]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1175[i + 0]) );
  }
  i1172.lightmaps = i1174
  i1172.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1173[31], i1172.lightProbes)
  i1172.lightmapsMode = i1173[32]
  i1172.mixedBakeMode = i1173[33]
  i1172.environmentLightingMode = i1173[34]
  i1172.ambientProbe = new pc.SphericalHarmonicsL2(i1173[35])
  request.r(i1173[36], i1173[37], 0, i1172, 'customReflection')
  request.r(i1173[38], i1173[39], 0, i1172, 'defaultReflection')
  i1172.defaultReflectionMode = i1173[40]
  i1172.defaultReflectionResolution = i1173[41]
  i1172.sunLightObjectId = i1173[42]
  i1172.pixelLightCount = i1173[43]
  i1172.defaultReflectionHDR = !!i1173[44]
  i1172.hasLightDataAsset = !!i1173[45]
  i1172.hasManualGenerate = !!i1173[46]
  return i1172
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1178 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1179 = data
  request.r(i1179[0], i1179[1], 0, i1178, 'lightmapColor')
  request.r(i1179[2], i1179[3], 0, i1178, 'lightmapDirection')
  request.r(i1179[4], i1179[5], 0, i1178, 'shadowMask')
  return i1178
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1180 = root || new UnityEngine.LightProbes()
  var i1181 = data
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1187 = data
  var i1189 = i1187[0]
  var i1188 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1189[i + 0]));
  }
  i1186.ShaderCompilationErrors = i1188
  i1186.name = i1187[1]
  i1186.guid = i1187[2]
  var i1191 = i1187[3]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( i1191[i + 0] );
  }
  i1186.shaderDefinedKeywords = i1190
  var i1193 = i1187[4]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 1) {
    i1192.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1193[i + 0]) );
  }
  i1186.passes = i1192
  var i1195 = i1187[5]
  var i1194 = []
  for(var i = 0; i < i1195.length; i += 1) {
    i1194.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1195[i + 0]) );
  }
  i1186.usePasses = i1194
  var i1197 = i1187[6]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1197[i + 0]) );
  }
  i1186.defaultParameterValues = i1196
  request.r(i1187[7], i1187[8], 0, i1186, 'unityFallbackShader')
  i1186.readDepth = !!i1187[9]
  i1186.hasDepthOnlyPass = !!i1187[10]
  i1186.isCreatedByShaderGraph = !!i1187[11]
  i1186.disableBatching = !!i1187[12]
  i1186.compiled = !!i1187[13]
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1201 = data
  i1200.shaderName = i1201[0]
  i1200.errorMessage = i1201[1]
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1204 = root || new pc.UnityShaderPass()
  var i1205 = data
  i1204.id = i1205[0]
  i1204.subShaderIndex = i1205[1]
  i1204.name = i1205[2]
  i1204.passType = i1205[3]
  i1204.grabPassTextureName = i1205[4]
  i1204.usePass = !!i1205[5]
  i1204.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[6], i1204.zTest)
  i1204.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[7], i1204.zWrite)
  i1204.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[8], i1204.culling)
  i1204.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1205[9], i1204.blending)
  i1204.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1205[10], i1204.alphaBlending)
  i1204.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[11], i1204.colorWriteMask)
  i1204.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[12], i1204.offsetUnits)
  i1204.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[13], i1204.offsetFactor)
  i1204.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[14], i1204.stencilRef)
  i1204.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[15], i1204.stencilReadMask)
  i1204.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1205[16], i1204.stencilWriteMask)
  i1204.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1205[17], i1204.stencilOp)
  i1204.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1205[18], i1204.stencilOpFront)
  i1204.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1205[19], i1204.stencilOpBack)
  var i1207 = i1205[20]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1207[i + 0]) );
  }
  i1204.tags = i1206
  var i1209 = i1205[21]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( i1209[i + 0] );
  }
  i1204.passDefinedKeywords = i1208
  var i1211 = i1205[22]
  var i1210 = []
  for(var i = 0; i < i1211.length; i += 1) {
    i1210.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1211[i + 0]) );
  }
  i1204.passDefinedKeywordGroups = i1210
  var i1213 = i1205[23]
  var i1212 = []
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1213[i + 0]) );
  }
  i1204.variants = i1212
  var i1215 = i1205[24]
  var i1214 = []
  for(var i = 0; i < i1215.length; i += 1) {
    i1214.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1215[i + 0]) );
  }
  i1204.excludedVariants = i1214
  i1204.hasDepthReader = !!i1205[25]
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1217 = data
  i1216.val = i1217[0]
  i1216.name = i1217[1]
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1219 = data
  i1218.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1219[0], i1218.src)
  i1218.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1219[1], i1218.dst)
  i1218.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1219[2], i1218.op)
  return i1218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1221 = data
  i1220.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1221[0], i1220.pass)
  i1220.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1221[1], i1220.fail)
  i1220.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1221[2], i1220.zFail)
  i1220.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1221[3], i1220.comp)
  return i1220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1225 = data
  i1224.name = i1225[0]
  i1224.value = i1225[1]
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1228 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1229 = data
  var i1231 = i1229[0]
  var i1230 = []
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.push( i1231[i + 0] );
  }
  i1228.keywords = i1230
  i1228.hasDiscard = !!i1229[1]
  return i1228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1234 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1235 = data
  i1234.passId = i1235[0]
  i1234.subShaderIndex = i1235[1]
  var i1237 = i1235[2]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( i1237[i + 0] );
  }
  i1234.keywords = i1236
  i1234.vertexProgram = i1235[3]
  i1234.fragmentProgram = i1235[4]
  i1234.exportedForWebGl2 = !!i1235[5]
  i1234.readDepth = !!i1235[6]
  return i1234
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1241 = data
  request.r(i1241[0], i1241[1], 0, i1240, 'shader')
  i1240.pass = i1241[2]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1245 = data
  i1244.name = i1245[0]
  i1244.type = i1245[1]
  i1244.value = new pc.Vec4( i1245[2], i1245[3], i1245[4], i1245[5] )
  i1244.textureValue = i1245[6]
  i1244.shaderPropertyFlag = i1245[7]
  return i1244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1247 = data
  i1246.name = i1247[0]
  request.r(i1247[1], i1247[2], 0, i1246, 'texture')
  i1246.aabb = i1247[3]
  i1246.vertices = i1247[4]
  i1246.triangles = i1247[5]
  i1246.textureRect = UnityEngine.Rect.MinMaxRect(i1247[6], i1247[7], i1247[8], i1247[9])
  i1246.packedRect = UnityEngine.Rect.MinMaxRect(i1247[10], i1247[11], i1247[12], i1247[13])
  i1246.border = new pc.Vec4( i1247[14], i1247[15], i1247[16], i1247[17] )
  i1246.transparency = i1247[18]
  i1246.bounds = i1247[19]
  i1246.pixelsPerUnit = i1247[20]
  i1246.textureWidth = i1247[21]
  i1246.textureHeight = i1247[22]
  i1246.nativeSize = new pc.Vec2( i1247[23], i1247[24] )
  i1246.pivot = new pc.Vec2( i1247[25], i1247[26] )
  i1246.textureRectOffset = new pc.Vec2( i1247[27], i1247[28] )
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1249 = data
  i1248.name = i1249[0]
  return i1248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1251 = data
  i1250.name = i1251[0]
  i1250.wrapMode = i1251[1]
  i1250.isLooping = !!i1251[2]
  i1250.length = i1251[3]
  var i1253 = i1251[4]
  var i1252 = []
  for(var i = 0; i < i1253.length; i += 1) {
    i1252.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1253[i + 0]) );
  }
  i1250.curves = i1252
  var i1255 = i1251[5]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1255[i + 0]) );
  }
  i1250.events = i1254
  i1250.halfPrecision = !!i1251[6]
  i1250._frameRate = i1251[7]
  i1250.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1251[8], i1250.localBounds)
  i1250.hasMuscleCurves = !!i1251[9]
  var i1257 = i1251[10]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( i1257[i + 0] );
  }
  i1250.clipMuscleConstant = i1256
  i1250.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1251[11], i1250.clipBindingConstant)
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1261 = data
  i1260.path = i1261[0]
  i1260.hash = i1261[1]
  i1260.componentType = i1261[2]
  i1260.property = i1261[3]
  i1260.keys = i1261[4]
  var i1263 = i1261[5]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1263[i + 0]) );
  }
  i1260.objectReferenceKeys = i1262
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1267 = data
  i1266.time = i1267[0]
  request.r(i1267[1], i1267[2], 0, i1266, 'value')
  return i1266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1271 = data
  i1270.functionName = i1271[0]
  i1270.floatParameter = i1271[1]
  i1270.intParameter = i1271[2]
  i1270.stringParameter = i1271[3]
  request.r(i1271[4], i1271[5], 0, i1270, 'objectReferenceParameter')
  i1270.time = i1271[6]
  return i1270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1273 = data
  i1272.center = new pc.Vec3( i1273[0], i1273[1], i1273[2] )
  i1272.extends = new pc.Vec3( i1273[3], i1273[4], i1273[5] )
  return i1272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1277 = data
  var i1279 = i1277[0]
  var i1278 = []
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.push( i1279[i + 0] );
  }
  i1276.genericBindings = i1278
  var i1281 = i1277[1]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 1) {
    i1280.push( i1281[i + 0] );
  }
  i1276.pptrCurveMapping = i1280
  return i1276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i1282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i1283 = data
  i1282.name = i1283[0]
  i1282.blendParameter = i1283[1]
  i1282.blendParameterY = i1283[2]
  i1282.blendType = i1283[3]
  var i1285 = i1283[4]
  var i1284 = []
  for(var i = 0; i < i1285.length; i += 1) {
    i1284.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i1285[i + 0]) );
  }
  i1282.children = i1284
  i1282.useAutomaticThresholds = !!i1283[5]
  i1282.minThreshold = i1283[6]
  i1282.maxThreshold = i1283[7]
  return i1282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i1288 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i1289 = data
  request.r(i1289[0], i1289[1], 0, i1288, 'motion')
  i1288.threshold = i1289[2]
  i1288.position = new pc.Vec2( i1289[3], i1289[4] )
  i1288.timeScale = i1289[5]
  i1288.cycleOffset = i1289[6]
  i1288.directBlendParameter = i1289[7]
  i1288.mirror = !!i1289[8]
  return i1288
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1291 = data
  i1290.name = i1291[0]
  var i1293 = i1291[1]
  var i1292 = []
  for(var i = 0; i < i1293.length; i += 1) {
    i1292.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1293[i + 0]) );
  }
  i1290.layers = i1292
  var i1295 = i1291[2]
  var i1294 = []
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1295[i + 0]) );
  }
  i1290.parameters = i1294
  i1290.animationClips = i1291[3]
  i1290.avatarUnsupported = i1291[4]
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1298 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1299 = data
  i1298.name = i1299[0]
  i1298.defaultWeight = i1299[1]
  i1298.blendingMode = i1299[2]
  i1298.avatarMask = i1299[3]
  i1298.syncedLayerIndex = i1299[4]
  i1298.syncedLayerAffectsTiming = !!i1299[5]
  i1298.syncedLayers = i1299[6]
  i1298.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1299[7], i1298.stateMachine)
  return i1298
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1301 = data
  i1300.id = i1301[0]
  i1300.name = i1301[1]
  i1300.path = i1301[2]
  var i1303 = i1301[3]
  var i1302 = []
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1303[i + 0]) );
  }
  i1300.states = i1302
  var i1305 = i1301[4]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1305[i + 0]) );
  }
  i1300.machines = i1304
  var i1307 = i1301[5]
  var i1306 = []
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1307[i + 0]) );
  }
  i1300.entryStateTransitions = i1306
  var i1309 = i1301[6]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1309[i + 0]) );
  }
  i1300.exitStateTransitions = i1308
  var i1311 = i1301[7]
  var i1310 = []
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1311[i + 0]) );
  }
  i1300.anyStateTransitions = i1310
  i1300.defaultStateId = i1301[8]
  return i1300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1315 = data
  i1314.id = i1315[0]
  i1314.name = i1315[1]
  i1314.cycleOffset = i1315[2]
  i1314.cycleOffsetParameter = i1315[3]
  i1314.cycleOffsetParameterActive = !!i1315[4]
  i1314.mirror = !!i1315[5]
  i1314.mirrorParameter = i1315[6]
  i1314.mirrorParameterActive = !!i1315[7]
  i1314.motionId = i1315[8]
  i1314.nameHash = i1315[9]
  i1314.fullPathHash = i1315[10]
  i1314.speed = i1315[11]
  i1314.speedParameter = i1315[12]
  i1314.speedParameterActive = !!i1315[13]
  i1314.tag = i1315[14]
  i1314.tagHash = i1315[15]
  i1314.writeDefaultValues = !!i1315[16]
  var i1317 = i1315[17]
  var i1316 = []
  for(var i = 0; i < i1317.length; i += 2) {
  request.r(i1317[i + 0], i1317[i + 1], 2, i1316, '')
  }
  i1314.behaviours = i1316
  var i1319 = i1315[18]
  var i1318 = []
  for(var i = 0; i < i1319.length; i += 1) {
    i1318.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1319[i + 0]) );
  }
  i1314.transitions = i1318
  return i1314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1325 = data
  i1324.fullPath = i1325[0]
  i1324.canTransitionToSelf = !!i1325[1]
  i1324.duration = i1325[2]
  i1324.exitTime = i1325[3]
  i1324.hasExitTime = !!i1325[4]
  i1324.hasFixedDuration = !!i1325[5]
  i1324.interruptionSource = i1325[6]
  i1324.offset = i1325[7]
  i1324.orderedInterruption = !!i1325[8]
  i1324.destinationStateId = i1325[9]
  i1324.isExit = !!i1325[10]
  i1324.mute = !!i1325[11]
  i1324.solo = !!i1325[12]
  var i1327 = i1325[13]
  var i1326 = []
  for(var i = 0; i < i1327.length; i += 1) {
    i1326.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1327[i + 0]) );
  }
  i1324.conditions = i1326
  return i1324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1333 = data
  i1332.destinationStateId = i1333[0]
  i1332.isExit = !!i1333[1]
  i1332.mute = !!i1333[2]
  i1332.solo = !!i1333[3]
  var i1335 = i1333[4]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1335[i + 0]) );
  }
  i1332.conditions = i1334
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1339 = data
  i1338.mode = i1339[0]
  i1338.parameter = i1339[1]
  i1338.threshold = i1339[2]
  return i1338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1343 = data
  i1342.defaultBool = !!i1343[0]
  i1342.defaultFloat = i1343[1]
  i1342.defaultInt = i1343[2]
  i1342.name = i1343[3]
  i1342.nameHash = i1343[4]
  i1342.type = i1343[5]
  return i1342
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i1344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i1345 = data
  i1344.name = i1345[0]
  request.r(i1345[1], i1345[2], 0, i1344, '_runtimeAnimatorController')
  var i1347 = i1345[3]
  var i1346 = []
  for(var i = 0; i < i1347.length; i += 2) {
  request.r(i1347[i + 0], i1347[i + 1], 2, i1346, '')
  }
  i1344._originalAnimationClips = i1346
  var i1349 = i1345[4]
  var i1348 = []
  for(var i = 0; i < i1349.length; i += 2) {
  request.r(i1349[i + 0], i1349[i + 1], 2, i1348, '')
  }
  i1344._overrideAnimationClips = i1348
  var i1351 = i1345[5]
  var i1350 = []
  for(var i = 0; i < i1351.length; i += 2) {
  request.r(i1351[i + 0], i1351[i + 1], 2, i1350, '')
  }
  i1344._animationClips = i1350
  var i1353 = i1345[6]
  var i1352 = []
  for(var i = 0; i < i1353.length; i += 1) {
    i1352.push( request.d('UnityEngine.AnimationClipPair', i1353[i + 0]) );
  }
  i1344._animationClipPairs = i1352
  return i1344
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i1358 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i1359 = data
  request.r(i1359[0], i1359[1], 0, i1358, 'originalClip')
  request.r(i1359[2], i1359[3], 0, i1358, 'overrideClip')
  return i1358
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1360 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1361 = data
  i1360.name = i1361[0]
  i1360.bytes64 = i1361[1]
  i1360.data = i1361[2]
  return i1360
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1362 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1363 = data
  i1362.normalStyle = i1363[0]
  i1362.normalSpacingOffset = i1363[1]
  i1362.boldStyle = i1363[2]
  i1362.boldSpacing = i1363[3]
  i1362.italicStyle = i1363[4]
  i1362.tabSize = i1363[5]
  request.r(i1363[6], i1363[7], 0, i1362, 'atlas')
  i1362.m_SourceFontFileGUID = i1363[8]
  i1362.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1363[9], i1362.m_CreationSettings)
  request.r(i1363[10], i1363[11], 0, i1362, 'm_SourceFontFile')
  i1362.m_SourceFontFilePath = i1363[12]
  i1362.m_AtlasPopulationMode = i1363[13]
  i1362.InternalDynamicOS = !!i1363[14]
  var i1365 = i1363[15]
  var i1364 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1365.length; i += 1) {
    i1364.add(request.d('UnityEngine.TextCore.Glyph', i1365[i + 0]));
  }
  i1362.m_GlyphTable = i1364
  var i1367 = i1363[16]
  var i1366 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1367.length; i += 1) {
    i1366.add(request.d('TMPro.TMP_Character', i1367[i + 0]));
  }
  i1362.m_CharacterTable = i1366
  var i1369 = i1363[17]
  var i1368 = []
  for(var i = 0; i < i1369.length; i += 2) {
  request.r(i1369[i + 0], i1369[i + 1], 2, i1368, '')
  }
  i1362.m_AtlasTextures = i1368
  i1362.m_AtlasTextureIndex = i1363[18]
  i1362.m_IsMultiAtlasTexturesEnabled = !!i1363[19]
  i1362.m_GetFontFeatures = !!i1363[20]
  i1362.m_ClearDynamicDataOnBuild = !!i1363[21]
  i1362.m_AtlasWidth = i1363[22]
  i1362.m_AtlasHeight = i1363[23]
  i1362.m_AtlasPadding = i1363[24]
  i1362.m_AtlasRenderMode = i1363[25]
  var i1371 = i1363[26]
  var i1370 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1371.length; i += 1) {
    i1370.add(request.d('UnityEngine.TextCore.GlyphRect', i1371[i + 0]));
  }
  i1362.m_UsedGlyphRects = i1370
  var i1373 = i1363[27]
  var i1372 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.add(request.d('UnityEngine.TextCore.GlyphRect', i1373[i + 0]));
  }
  i1362.m_FreeGlyphRects = i1372
  i1362.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1363[28], i1362.m_FontFeatureTable)
  i1362.m_ShouldReimportFontFeatures = !!i1363[29]
  var i1375 = i1363[30]
  var i1374 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1375.length; i += 2) {
  request.r(i1375[i + 0], i1375[i + 1], 1, i1374, '')
  }
  i1362.m_FallbackFontAssetTable = i1374
  var i1377 = i1363[31]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( request.d('TMPro.TMP_FontWeightPair', i1377[i + 0]) );
  }
  i1362.m_FontWeightTable = i1376
  var i1379 = i1363[32]
  var i1378 = []
  for(var i = 0; i < i1379.length; i += 1) {
    i1378.push( request.d('TMPro.TMP_FontWeightPair', i1379[i + 0]) );
  }
  i1362.fontWeights = i1378
  i1362.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1363[33], i1362.m_fontInfo)
  var i1381 = i1363[34]
  var i1380 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1381.length; i += 1) {
    i1380.add(request.d('TMPro.TMP_Glyph', i1381[i + 0]));
  }
  i1362.m_glyphInfoList = i1380
  i1362.m_KerningTable = request.d('TMPro.KerningTable', i1363[35], i1362.m_KerningTable)
  var i1383 = i1363[36]
  var i1382 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1383.length; i += 2) {
  request.r(i1383[i + 0], i1383[i + 1], 1, i1382, '')
  }
  i1362.fallbackFontAssets = i1382
  i1362.m_Version = i1363[37]
  i1362.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1363[38], i1362.m_FaceInfo)
  request.r(i1363[39], i1363[40], 0, i1362, 'm_Material')
  return i1362
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1384 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1385 = data
  i1384.sourceFontFileName = i1385[0]
  i1384.sourceFontFileGUID = i1385[1]
  i1384.faceIndex = i1385[2]
  i1384.pointSizeSamplingMode = i1385[3]
  i1384.pointSize = i1385[4]
  i1384.padding = i1385[5]
  i1384.paddingMode = i1385[6]
  i1384.packingMode = i1385[7]
  i1384.atlasWidth = i1385[8]
  i1384.atlasHeight = i1385[9]
  i1384.characterSetSelectionMode = i1385[10]
  i1384.characterSequence = i1385[11]
  i1384.referencedFontAssetGUID = i1385[12]
  i1384.referencedTextAssetGUID = i1385[13]
  i1384.fontStyle = i1385[14]
  i1384.fontStyleModifier = i1385[15]
  i1384.renderMode = i1385[16]
  i1384.includeFontFeatures = !!i1385[17]
  return i1384
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1388 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1389 = data
  i1388.m_Index = i1389[0]
  i1388.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1389[1], i1388.m_Metrics)
  i1388.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1389[2], i1388.m_GlyphRect)
  i1388.m_Scale = i1389[3]
  i1388.m_AtlasIndex = i1389[4]
  i1388.m_ClassDefinitionType = i1389[5]
  return i1388
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1390 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1391 = data
  i1390.m_Width = i1391[0]
  i1390.m_Height = i1391[1]
  i1390.m_HorizontalBearingX = i1391[2]
  i1390.m_HorizontalBearingY = i1391[3]
  i1390.m_HorizontalAdvance = i1391[4]
  return i1390
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1392 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1393 = data
  i1392.m_X = i1393[0]
  i1392.m_Y = i1393[1]
  i1392.m_Width = i1393[2]
  i1392.m_Height = i1393[3]
  return i1392
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.TMP_Character' )
  var i1397 = data
  i1396.m_ElementType = i1397[0]
  i1396.m_Unicode = i1397[1]
  i1396.m_GlyphIndex = i1397[2]
  i1396.m_Scale = i1397[3]
  return i1396
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1402 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1403 = data
  var i1405 = i1403[0]
  var i1404 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.add(request.d('TMPro.MultipleSubstitutionRecord', i1405[i + 0]));
  }
  i1402.m_MultipleSubstitutionRecords = i1404
  var i1407 = i1403[1]
  var i1406 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1407.length; i += 1) {
    i1406.add(request.d('TMPro.LigatureSubstitutionRecord', i1407[i + 0]));
  }
  i1402.m_LigatureSubstitutionRecords = i1406
  var i1409 = i1403[2]
  var i1408 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1409[i + 0]));
  }
  i1402.m_GlyphPairAdjustmentRecords = i1408
  var i1411 = i1403[3]
  var i1410 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1411[i + 0]));
  }
  i1402.m_MarkToBaseAdjustmentRecords = i1410
  var i1413 = i1403[4]
  var i1412 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1413.length; i += 1) {
    i1412.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1413[i + 0]));
  }
  i1402.m_MarkToMarkAdjustmentRecords = i1412
  return i1402
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1416 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1417 = data
  i1416.m_TargetGlyphID = i1417[0]
  i1416.m_SubstituteGlyphIDs = i1417[1]
  return i1416
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1420 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1421 = data
  i1420.m_ComponentGlyphIDs = i1421[0]
  i1420.m_LigatureGlyphID = i1421[1]
  return i1420
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1424 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1425 = data
  i1424.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1425[0], i1424.m_FirstAdjustmentRecord)
  i1424.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1425[1], i1424.m_SecondAdjustmentRecord)
  i1424.m_FeatureLookupFlags = i1425[2]
  return i1424
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1428 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1429 = data
  i1428.m_BaseGlyphID = i1429[0]
  i1428.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1429[1], i1428.m_BaseGlyphAnchorPoint)
  i1428.m_MarkGlyphID = i1429[2]
  i1428.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1429[3], i1428.m_MarkPositionAdjustment)
  return i1428
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1432 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1433 = data
  i1432.m_BaseMarkGlyphID = i1433[0]
  i1432.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1433[1], i1432.m_BaseMarkGlyphAnchorPoint)
  i1432.m_CombiningMarkGlyphID = i1433[2]
  i1432.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1433[3], i1432.m_CombiningMarkPositionAdjustment)
  return i1432
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1438 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1439 = data
  request.r(i1439[0], i1439[1], 0, i1438, 'regularTypeface')
  request.r(i1439[2], i1439[3], 0, i1438, 'italicTypeface')
  return i1438
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1440 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1441 = data
  i1440.Name = i1441[0]
  i1440.PointSize = i1441[1]
  i1440.Scale = i1441[2]
  i1440.CharacterCount = i1441[3]
  i1440.LineHeight = i1441[4]
  i1440.Baseline = i1441[5]
  i1440.Ascender = i1441[6]
  i1440.CapHeight = i1441[7]
  i1440.Descender = i1441[8]
  i1440.CenterLine = i1441[9]
  i1440.SuperscriptOffset = i1441[10]
  i1440.SubscriptOffset = i1441[11]
  i1440.SubSize = i1441[12]
  i1440.Underline = i1441[13]
  i1440.UnderlineThickness = i1441[14]
  i1440.strikethrough = i1441[15]
  i1440.strikethroughThickness = i1441[16]
  i1440.TabWidth = i1441[17]
  i1440.Padding = i1441[18]
  i1440.AtlasWidth = i1441[19]
  i1440.AtlasHeight = i1441[20]
  return i1440
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1444 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1445 = data
  i1444.id = i1445[0]
  i1444.x = i1445[1]
  i1444.y = i1445[2]
  i1444.width = i1445[3]
  i1444.height = i1445[4]
  i1444.xOffset = i1445[5]
  i1444.yOffset = i1445[6]
  i1444.xAdvance = i1445[7]
  i1444.scale = i1445[8]
  return i1444
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1446 = root || request.c( 'TMPro.KerningTable' )
  var i1447 = data
  var i1449 = i1447[0]
  var i1448 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.add(request.d('TMPro.KerningPair', i1449[i + 0]));
  }
  i1446.kerningPairs = i1448
  return i1446
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1452 = root || request.c( 'TMPro.KerningPair' )
  var i1453 = data
  i1452.xOffset = i1453[0]
  i1452.m_FirstGlyph = i1453[1]
  i1452.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1453[2], i1452.m_FirstGlyphAdjustments)
  i1452.m_SecondGlyph = i1453[3]
  i1452.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1453[4], i1452.m_SecondGlyphAdjustments)
  i1452.m_IgnoreSpacingAdjustments = !!i1453[5]
  return i1452
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1454 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1455 = data
  i1454.m_FaceIndex = i1455[0]
  i1454.m_FamilyName = i1455[1]
  i1454.m_StyleName = i1455[2]
  i1454.m_PointSize = i1455[3]
  i1454.m_Scale = i1455[4]
  i1454.m_UnitsPerEM = i1455[5]
  i1454.m_LineHeight = i1455[6]
  i1454.m_AscentLine = i1455[7]
  i1454.m_CapLine = i1455[8]
  i1454.m_MeanLine = i1455[9]
  i1454.m_Baseline = i1455[10]
  i1454.m_DescentLine = i1455[11]
  i1454.m_SuperscriptOffset = i1455[12]
  i1454.m_SuperscriptSize = i1455[13]
  i1454.m_SubscriptOffset = i1455[14]
  i1454.m_SubscriptSize = i1455[15]
  i1454.m_UnderlineOffset = i1455[16]
  i1454.m_UnderlineThickness = i1455[17]
  i1454.m_StrikethroughOffset = i1455[18]
  i1454.m_StrikethroughThickness = i1455[19]
  i1454.m_TabWidth = i1455[20]
  return i1454
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1456 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1457 = data
  request.r(i1457[0], i1457[1], 0, i1456, 'spriteSheet')
  var i1459 = i1457[2]
  var i1458 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.add(request.d('TMPro.TMP_Sprite', i1459[i + 0]));
  }
  i1456.spriteInfoList = i1458
  var i1461 = i1457[3]
  var i1460 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1461.length; i += 2) {
  request.r(i1461[i + 0], i1461[i + 1], 1, i1460, '')
  }
  i1456.fallbackSpriteAssets = i1460
  var i1463 = i1457[4]
  var i1462 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1463.length; i += 1) {
    i1462.add(request.d('TMPro.TMP_SpriteCharacter', i1463[i + 0]));
  }
  i1456.m_SpriteCharacterTable = i1462
  var i1465 = i1457[5]
  var i1464 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.add(request.d('TMPro.TMP_SpriteGlyph', i1465[i + 0]));
  }
  i1456.m_GlyphTable = i1464
  i1456.m_Version = i1457[6]
  i1456.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1457[7], i1456.m_FaceInfo)
  request.r(i1457[8], i1457[9], 0, i1456, 'm_Material')
  return i1456
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1468 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1469 = data
  i1468.name = i1469[0]
  i1468.hashCode = i1469[1]
  i1468.unicode = i1469[2]
  i1468.pivot = new pc.Vec2( i1469[3], i1469[4] )
  request.r(i1469[5], i1469[6], 0, i1468, 'sprite')
  i1468.id = i1469[7]
  i1468.x = i1469[8]
  i1468.y = i1469[9]
  i1468.width = i1469[10]
  i1468.height = i1469[11]
  i1468.xOffset = i1469[12]
  i1468.yOffset = i1469[13]
  i1468.xAdvance = i1469[14]
  i1468.scale = i1469[15]
  return i1468
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1474 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1475 = data
  i1474.m_Name = i1475[0]
  i1474.m_ElementType = i1475[1]
  i1474.m_Unicode = i1475[2]
  i1474.m_GlyphIndex = i1475[3]
  i1474.m_Scale = i1475[4]
  return i1474
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1478 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1479 = data
  request.r(i1479[0], i1479[1], 0, i1478, 'sprite')
  i1478.m_Index = i1479[2]
  i1478.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1479[3], i1478.m_Metrics)
  i1478.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1479[4], i1478.m_GlyphRect)
  i1478.m_Scale = i1479[5]
  i1478.m_AtlasIndex = i1479[6]
  i1478.m_ClassDefinitionType = i1479[7]
  return i1478
}

Deserializers["MCGH.Imported.SprunkiStoreConfigs"] = function (request, data, root) {
  var i1480 = root || request.c( 'MCGH.Imported.SprunkiStoreConfigs' )
  var i1481 = data
  var i1483 = i1481[0]
  var i1482 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.SprunkiStoreConfig')))
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.add(request.d('MCGH.Imported.SprunkiStoreConfig', i1483[i + 0]));
  }
  i1480.Sprunki = i1482
  return i1480
}

Deserializers["MCGH.Imported.SprunkiStoreConfig"] = function (request, data, root) {
  var i1486 = root || request.c( 'MCGH.Imported.SprunkiStoreConfig' )
  var i1487 = data
  i1486.Id = i1487[0]
  i1486.RuLabel = i1487[1]
  i1486.EnLabel = i1487[2]
  i1486.Multiplier = i1487[3]
  i1486.Speed = i1487[4]
  i1486.Price = i1487[5]
  i1486.PriceRuLabel = i1487[6]
  i1486.PriceEnLabel = i1487[7]
  request.r(i1487[8], i1487[9], 0, i1486, 'Morph')
  return i1486
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1488 = root || request.c( 'TMPro.TMP_Settings' )
  var i1489 = data
  i1488.assetVersion = i1489[0]
  i1488.m_TextWrappingMode = i1489[1]
  i1488.m_enableKerning = !!i1489[2]
  var i1491 = i1489[3]
  var i1490 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1491.length; i += 1) {
    i1490.add(i1491[i + 0]);
  }
  i1488.m_ActiveFontFeatures = i1490
  i1488.m_enableExtraPadding = !!i1489[4]
  i1488.m_enableTintAllSprites = !!i1489[5]
  i1488.m_enableParseEscapeCharacters = !!i1489[6]
  i1488.m_EnableRaycastTarget = !!i1489[7]
  i1488.m_GetFontFeaturesAtRuntime = !!i1489[8]
  i1488.m_missingGlyphCharacter = i1489[9]
  i1488.m_ClearDynamicDataOnBuild = !!i1489[10]
  i1488.m_warningsDisabled = !!i1489[11]
  request.r(i1489[12], i1489[13], 0, i1488, 'm_defaultFontAsset')
  i1488.m_defaultFontAssetPath = i1489[14]
  i1488.m_defaultFontSize = i1489[15]
  i1488.m_defaultAutoSizeMinRatio = i1489[16]
  i1488.m_defaultAutoSizeMaxRatio = i1489[17]
  i1488.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1489[18], i1489[19] )
  i1488.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1489[20], i1489[21] )
  i1488.m_autoSizeTextContainer = !!i1489[22]
  i1488.m_IsTextObjectScaleStatic = !!i1489[23]
  var i1493 = i1489[24]
  var i1492 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1493.length; i += 2) {
  request.r(i1493[i + 0], i1493[i + 1], 1, i1492, '')
  }
  i1488.m_fallbackFontAssets = i1492
  i1488.m_matchMaterialPreset = !!i1489[25]
  i1488.m_HideSubTextObjects = !!i1489[26]
  request.r(i1489[27], i1489[28], 0, i1488, 'm_defaultSpriteAsset')
  i1488.m_defaultSpriteAssetPath = i1489[29]
  i1488.m_enableEmojiSupport = !!i1489[30]
  i1488.m_MissingCharacterSpriteUnicode = i1489[31]
  var i1495 = i1489[32]
  var i1494 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1495.length; i += 2) {
  request.r(i1495[i + 0], i1495[i + 1], 1, i1494, '')
  }
  i1488.m_EmojiFallbackTextAssets = i1494
  i1488.m_defaultColorGradientPresetsPath = i1489[33]
  request.r(i1489[34], i1489[35], 0, i1488, 'm_defaultStyleSheet')
  i1488.m_StyleSheetsResourcePath = i1489[36]
  request.r(i1489[37], i1489[38], 0, i1488, 'm_leadingCharacters')
  request.r(i1489[39], i1489[40], 0, i1488, 'm_followingCharacters')
  i1488.m_UseModernHangulLineBreakingRules = !!i1489[41]
  return i1488
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1498 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1499 = data
  var i1501 = i1499[0]
  var i1500 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1501.length; i += 1) {
    i1500.add(request.d('TMPro.TMP_Style', i1501[i + 0]));
  }
  i1498.m_StyleList = i1500
  return i1498
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1504 = root || request.c( 'TMPro.TMP_Style' )
  var i1505 = data
  i1504.m_Name = i1505[0]
  i1504.m_HashCode = i1505[1]
  i1504.m_OpeningDefinition = i1505[2]
  i1504.m_ClosingDefinition = i1505[3]
  i1504.m_OpeningTagArray = i1505[4]
  i1504.m_ClosingTagArray = i1505[5]
  return i1504
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1507 = data
  var i1509 = i1507[0]
  var i1508 = []
  for(var i = 0; i < i1509.length; i += 1) {
    i1508.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1509[i + 0]) );
  }
  i1506.files = i1508
  i1506.componentToPrefabIds = i1507[1]
  return i1506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1512 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1513 = data
  i1512.path = i1513[0]
  request.r(i1513[1], i1513[2], 0, i1512, 'unityObject')
  return i1512
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1515 = data
  var i1517 = i1515[0]
  var i1516 = []
  for(var i = 0; i < i1517.length; i += 1) {
    i1516.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1517[i + 0]) );
  }
  i1514.scriptsExecutionOrder = i1516
  var i1519 = i1515[1]
  var i1518 = []
  for(var i = 0; i < i1519.length; i += 1) {
    i1518.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1519[i + 0]) );
  }
  i1514.sortingLayers = i1518
  var i1521 = i1515[2]
  var i1520 = []
  for(var i = 0; i < i1521.length; i += 1) {
    i1520.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1521[i + 0]) );
  }
  i1514.cullingLayers = i1520
  i1514.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1515[3], i1514.timeSettings)
  i1514.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1515[4], i1514.physicsSettings)
  i1514.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1515[5], i1514.physics2DSettings)
  i1514.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1515[6], i1514.qualitySettings)
  i1514.enableRealtimeShadows = !!i1515[7]
  i1514.enableAutoInstancing = !!i1515[8]
  i1514.enableStaticBatching = !!i1515[9]
  i1514.enableDynamicBatching = !!i1515[10]
  i1514.usePreservativeDynamicBatching = !!i1515[11]
  i1514.lightmapEncodingQuality = i1515[12]
  i1514.desiredColorSpace = i1515[13]
  var i1523 = i1515[14]
  var i1522 = []
  for(var i = 0; i < i1523.length; i += 1) {
    i1522.push( i1523[i + 0] );
  }
  i1514.allTags = i1522
  return i1514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1527 = data
  i1526.name = i1527[0]
  i1526.value = i1527[1]
  return i1526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1531 = data
  i1530.id = i1531[0]
  i1530.name = i1531[1]
  i1530.value = i1531[2]
  return i1530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1534 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1535 = data
  i1534.id = i1535[0]
  i1534.name = i1535[1]
  return i1534
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1537 = data
  i1536.fixedDeltaTime = i1537[0]
  i1536.maximumDeltaTime = i1537[1]
  i1536.timeScale = i1537[2]
  i1536.maximumParticleTimestep = i1537[3]
  return i1536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1539 = data
  i1538.gravity = new pc.Vec3( i1539[0], i1539[1], i1539[2] )
  i1538.defaultSolverIterations = i1539[3]
  i1538.bounceThreshold = i1539[4]
  i1538.autoSyncTransforms = !!i1539[5]
  i1538.autoSimulation = !!i1539[6]
  var i1541 = i1539[7]
  var i1540 = []
  for(var i = 0; i < i1541.length; i += 1) {
    i1540.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1541[i + 0]) );
  }
  i1538.collisionMatrix = i1540
  return i1538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1544 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1545 = data
  i1544.enabled = !!i1545[0]
  i1544.layerId = i1545[1]
  i1544.otherLayerId = i1545[2]
  return i1544
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1546 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1547 = data
  request.r(i1547[0], i1547[1], 0, i1546, 'material')
  i1546.gravity = new pc.Vec2( i1547[2], i1547[3] )
  i1546.positionIterations = i1547[4]
  i1546.velocityIterations = i1547[5]
  i1546.velocityThreshold = i1547[6]
  i1546.maxLinearCorrection = i1547[7]
  i1546.maxAngularCorrection = i1547[8]
  i1546.maxTranslationSpeed = i1547[9]
  i1546.maxRotationSpeed = i1547[10]
  i1546.baumgarteScale = i1547[11]
  i1546.baumgarteTOIScale = i1547[12]
  i1546.timeToSleep = i1547[13]
  i1546.linearSleepTolerance = i1547[14]
  i1546.angularSleepTolerance = i1547[15]
  i1546.defaultContactOffset = i1547[16]
  i1546.autoSimulation = !!i1547[17]
  i1546.queriesHitTriggers = !!i1547[18]
  i1546.queriesStartInColliders = !!i1547[19]
  i1546.callbacksOnDisable = !!i1547[20]
  i1546.reuseCollisionCallbacks = !!i1547[21]
  i1546.autoSyncTransforms = !!i1547[22]
  var i1549 = i1547[23]
  var i1548 = []
  for(var i = 0; i < i1549.length; i += 1) {
    i1548.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1549[i + 0]) );
  }
  i1546.collisionMatrix = i1548
  return i1546
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1552 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1553 = data
  i1552.enabled = !!i1553[0]
  i1552.layerId = i1553[1]
  i1552.otherLayerId = i1553[2]
  return i1552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1555 = data
  var i1557 = i1555[0]
  var i1556 = []
  for(var i = 0; i < i1557.length; i += 1) {
    i1556.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1557[i + 0]) );
  }
  i1554.qualityLevels = i1556
  var i1559 = i1555[1]
  var i1558 = []
  for(var i = 0; i < i1559.length; i += 1) {
    i1558.push( i1559[i + 0] );
  }
  i1554.names = i1558
  i1554.shadows = i1555[2]
  i1554.anisotropicFiltering = i1555[3]
  i1554.antiAliasing = i1555[4]
  i1554.lodBias = i1555[5]
  i1554.shadowCascades = i1555[6]
  i1554.shadowDistance = i1555[7]
  i1554.shadowmaskMode = i1555[8]
  i1554.shadowProjection = i1555[9]
  i1554.shadowResolution = i1555[10]
  i1554.softParticles = !!i1555[11]
  i1554.softVegetation = !!i1555[12]
  i1554.activeColorSpace = i1555[13]
  i1554.desiredColorSpace = i1555[14]
  i1554.masterTextureLimit = i1555[15]
  i1554.maxQueuedFrames = i1555[16]
  i1554.particleRaycastBudget = i1555[17]
  i1554.pixelLightCount = i1555[18]
  i1554.realtimeReflectionProbes = !!i1555[19]
  i1554.shadowCascade2Split = i1555[20]
  i1554.shadowCascade4Split = new pc.Vec3( i1555[21], i1555[22], i1555[23] )
  i1554.streamingMipmapsActive = !!i1555[24]
  i1554.vSyncCount = i1555[25]
  i1554.asyncUploadBufferSize = i1555[26]
  i1554.asyncUploadTimeSlice = i1555[27]
  i1554.billboardsFaceCameraPosition = !!i1555[28]
  i1554.shadowNearPlaneOffset = i1555[29]
  i1554.streamingMipmapsMemoryBudget = i1555[30]
  i1554.maximumLODLevel = i1555[31]
  i1554.streamingMipmapsAddAllCameras = !!i1555[32]
  i1554.streamingMipmapsMaxLevelReduction = i1555[33]
  i1554.streamingMipmapsRenderersPerFrame = i1555[34]
  i1554.resolutionScalingFixedDPIFactor = i1555[35]
  i1554.streamingMipmapsMaxFileIORequests = i1555[36]
  i1554.currentQualityLevel = i1555[37]
  return i1554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixer"] = function (request, data, root) {
  var i1562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixer' )
  var i1563 = data
  var i1565 = i1563[0]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup', i1565[i + 0]) );
  }
  i1562.groups = i1564
  var i1567 = i1563[1]
  var i1566 = []
  for(var i = 0; i < i1567.length; i += 1) {
    i1566.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot', i1567[i + 0]) );
  }
  i1562.snapshots = i1566
  return i1562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup"] = function (request, data, root) {
  var i1570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup' )
  var i1571 = data
  i1570.id = i1571[0]
  i1570.childGroupIds = i1571[1]
  i1570.name = i1571[2]
  return i1570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot"] = function (request, data, root) {
  var i1574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot' )
  var i1575 = data
  i1574.id = i1575[0]
  var i1577 = i1575[1]
  var i1576 = []
  for(var i = 0; i < i1577.length; i += 1) {
    i1576.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter', i1577[i + 0]) );
  }
  i1574.parameters = i1576
  return i1574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter"] = function (request, data, root) {
  var i1580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter' )
  var i1581 = data
  i1580.name = i1581[0]
  i1580.value = i1581[1]
  return i1580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1583 = data
  i1582.name = i1583[0]
  var i1585 = i1583[1]
  var i1584 = []
  for(var i = 0; i < i1585.length; i += 1) {
    i1584.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1585[i + 0]) );
  }
  i1582.tos = i1584
  var i1587 = i1583[2]
  var i1586 = []
  for(var i = 0; i < i1587.length; i += 1) {
    i1586.push( i1587[i + 0] );
  }
  i1582.constant = i1586
  i1582.isValid = !!i1583[3]
  i1582.isHuman = !!i1583[4]
  i1582.hasRootMotion = !!i1583[5]
  return i1582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1591 = data
  i1590.hash = i1591[0]
  i1590.path = i1591[1]
  return i1590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1595 = data
  i1594.weight = i1595[0]
  i1594.vertices = i1595[1]
  i1594.normals = i1595[2]
  i1594.tangents = i1595[3]
  return i1594
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1596 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1597 = data
  request.r(i1597[0], i1597[1], 0, i1596, 'm_ObjectArgument')
  i1596.m_ObjectArgumentAssemblyTypeName = i1597[2]
  i1596.m_IntArgument = i1597[3]
  i1596.m_FloatArgument = i1597[4]
  i1596.m_StringArgument = i1597[5]
  i1596.m_BoolArgument = !!i1597[6]
  return i1596
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1598 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1599 = data
  i1598.m_GlyphIndex = i1599[0]
  i1598.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1599[1], i1598.m_GlyphValueRecord)
  return i1598
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1600 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1601 = data
  i1600.m_XCoordinate = i1601[0]
  i1600.m_YCoordinate = i1601[1]
  return i1600
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1602 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1603 = data
  i1602.m_XPositionAdjustment = i1603[0]
  i1602.m_YPositionAdjustment = i1603[1]
  return i1602
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1604 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1605 = data
  i1604.xPlacement = i1605[0]
  i1604.yPlacement = i1605[1]
  i1604.xAdvance = i1605[2]
  i1604.yAdvance = i1605[3]
  return i1604
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1606 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1607 = data
  i1606.m_XPlacement = i1607[0]
  i1606.m_YPlacement = i1607[1]
  i1606.m_XAdvance = i1607[2]
  i1606.m_YAdvance = i1607[3]
  return i1606
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixer":{"groups":0,"snapshots":1},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup":{"id":0,"childGroupIds":1,"name":2},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot":{"id":0,"parameters":1},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"58":[59],"60":[59],"61":[59],"62":[59],"63":[59],"64":[59],"65":[8],"66":[45],"67":[68],"69":[68],"70":[68],"71":[68],"72":[68],"73":[68],"74":[75],"76":[75],"77":[75],"78":[75],"79":[75],"80":[75],"81":[75],"82":[75],"83":[75],"84":[75],"85":[75],"86":[75],"87":[75],"88":[45],"89":[16],"90":[91],"92":[91],"21":[20],"93":[20],"94":[25,20],"95":[16],"96":[25,20],"97":[20],"98":[20],"99":[16,20],"26":[20,25],"100":[101],"102":[101],"103":[101],"104":[20],"105":[20],"24":[21],"35":[25,20],"106":[20],"23":[21],"107":[20],"47":[20],"108":[20],"109":[20],"110":[20],"111":[20],"112":[20],"113":[20],"114":[20],"34":[25,20],"115":[20],"116":[20],"117":[20],"118":[20],"119":[25,20],"120":[20],"121":[29],"122":[29],"30":[29],"123":[29],"124":[45],"125":[45]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.AudioSource","UnityEditor.Audio.AudioMixerGroupController","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.AnimatorOverrideController","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MCGH.Imported.SprunkiCharacterView","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.LineRenderer","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Light","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.UI.RawImage","UnityEngine.UI.Image","V01GameplayPointer","V01GameController","UnityEngine.UI.Shadow","UnityEngine.UI.Button","V01HuntUIEffect","V01HuntHUD","UnityEngine.CapsuleCollider","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.UI.GridLayoutGroup","UnityEngine.GameObject","V01HuntWorld","MCGH.Imported.SprunkiStoreConfigs","V01LunaController","V01LayoutController","UnityEditor.Animations.BlendTree","UnityEngine.AnimationClip","TMPro.TMP_Settings","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "MCGH_V01";

Deserializers.lunaInitializationTime = "12/23/2026 10:47:24";

Deserializers.lunaDaysRunning = "2.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_MCGH_V01_NgocNDL";

Deserializers.lunaAppID = "45126";

Deserializers.projectId = "33a5ed90beb471d43ba63e8b9845cbd0";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1588";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4309";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, reflection";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "Android";

Deserializers.applicationIdentifier = "com.DefaultCompany.MCGH_V01";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "d2c8d71d-79af-4fef-b627-a3a8ff032acd";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

