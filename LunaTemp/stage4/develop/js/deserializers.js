var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i816 = root || request.c( 'UnityEngine.JointSpring' )
  var i817 = data
  i816.spring = i817[0]
  i816.damper = i817[1]
  i816.targetPosition = i817[2]
  return i816
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i818 = root || request.c( 'UnityEngine.JointMotor' )
  var i819 = data
  i818.m_TargetVelocity = i819[0]
  i818.m_Force = i819[1]
  i818.m_FreeSpin = i819[2]
  return i818
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i820 = root || request.c( 'UnityEngine.JointLimits' )
  var i821 = data
  i820.m_Min = i821[0]
  i820.m_Max = i821[1]
  i820.m_Bounciness = i821[2]
  i820.m_BounceMinVelocity = i821[3]
  i820.m_ContactDistance = i821[4]
  i820.minBounce = i821[5]
  i820.maxBounce = i821[6]
  return i820
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i822 = root || request.c( 'UnityEngine.JointDrive' )
  var i823 = data
  i822.m_PositionSpring = i823[0]
  i822.m_PositionDamper = i823[1]
  i822.m_MaximumForce = i823[2]
  i822.m_UseAcceleration = i823[3]
  return i822
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i824 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i825 = data
  i824.m_Spring = i825[0]
  i824.m_Damper = i825[1]
  return i824
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i826 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i827 = data
  i826.m_Limit = i827[0]
  i826.m_Bounciness = i827[1]
  i826.m_ContactDistance = i827[2]
  return i826
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i828 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i829 = data
  i828.m_ExtremumSlip = i829[0]
  i828.m_ExtremumValue = i829[1]
  i828.m_AsymptoteSlip = i829[2]
  i828.m_AsymptoteValue = i829[3]
  i828.m_Stiffness = i829[4]
  return i828
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i830 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i831 = data
  i830.m_LowerAngle = i831[0]
  i830.m_UpperAngle = i831[1]
  return i830
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i832 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i833 = data
  i832.m_MotorSpeed = i833[0]
  i832.m_MaximumMotorTorque = i833[1]
  return i832
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i834 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i835 = data
  i834.m_DampingRatio = i835[0]
  i834.m_Frequency = i835[1]
  i834.m_Angle = i835[2]
  return i834
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i836 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i837 = data
  i836.m_LowerTranslation = i837[0]
  i836.m_UpperTranslation = i837[1]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i839 = data
  i838.name = i839[0]
  i838.halfPrecision = !!i839[1]
  i838.useSimplification = !!i839[2]
  i838.useUInt32IndexFormat = !!i839[3]
  i838.vertexCount = i839[4]
  i838.aabb = i839[5]
  var i841 = i839[6]
  var i840 = []
  for(var i = 0; i < i841.length; i += 1) {
    i840.push( !!i841[i + 0] );
  }
  i838.streams = i840
  i838.vertices = i839[7]
  var i843 = i839[8]
  var i842 = []
  for(var i = 0; i < i843.length; i += 1) {
    i842.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i843[i + 0]) );
  }
  i838.subMeshes = i842
  var i845 = i839[9]
  var i844 = []
  for(var i = 0; i < i845.length; i += 16) {
    i844.push( new pc.Mat4().setData(i845[i + 0], i845[i + 1], i845[i + 2], i845[i + 3],  i845[i + 4], i845[i + 5], i845[i + 6], i845[i + 7],  i845[i + 8], i845[i + 9], i845[i + 10], i845[i + 11],  i845[i + 12], i845[i + 13], i845[i + 14], i845[i + 15]) );
  }
  i838.bindposes = i844
  var i847 = i839[10]
  var i846 = []
  for(var i = 0; i < i847.length; i += 1) {
    i846.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i847[i + 0]) );
  }
  i838.blendShapes = i846
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i853 = data
  i852.triangles = i853[0]
  return i852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i859 = data
  i858.name = i859[0]
  var i861 = i859[1]
  var i860 = []
  for(var i = 0; i < i861.length; i += 1) {
    i860.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i861[i + 0]) );
  }
  i858.frames = i860
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i863 = data
  i862.name = i863[0]
  i862.width = i863[1]
  i862.height = i863[2]
  i862.mipmapCount = i863[3]
  i862.anisoLevel = i863[4]
  i862.filterMode = i863[5]
  i862.hdr = !!i863[6]
  i862.format = i863[7]
  i862.wrapMode = i863[8]
  i862.alphaIsTransparency = !!i863[9]
  i862.alphaSource = i863[10]
  i862.graphicsFormat = i863[11]
  i862.sRGBTexture = !!i863[12]
  i862.desiredColorSpace = i863[13]
  i862.wrapU = i863[14]
  i862.wrapV = i863[15]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i864 = root || new pc.UnityMaterial()
  var i865 = data
  i864.name = i865[0]
  request.r(i865[1], i865[2], 0, i864, 'shader')
  i864.renderQueue = i865[3]
  i864.enableInstancing = !!i865[4]
  var i867 = i865[5]
  var i866 = []
  for(var i = 0; i < i867.length; i += 1) {
    i866.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i867[i + 0]) );
  }
  i864.floatParameters = i866
  var i869 = i865[6]
  var i868 = []
  for(var i = 0; i < i869.length; i += 1) {
    i868.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i869[i + 0]) );
  }
  i864.colorParameters = i868
  var i871 = i865[7]
  var i870 = []
  for(var i = 0; i < i871.length; i += 1) {
    i870.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i871[i + 0]) );
  }
  i864.vectorParameters = i870
  var i873 = i865[8]
  var i872 = []
  for(var i = 0; i < i873.length; i += 1) {
    i872.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i873[i + 0]) );
  }
  i864.textureParameters = i872
  var i875 = i865[9]
  var i874 = []
  for(var i = 0; i < i875.length; i += 1) {
    i874.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i875[i + 0]) );
  }
  i864.materialFlags = i874
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i878 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i879 = data
  i878.name = i879[0]
  i878.value = i879[1]
  return i878
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i883 = data
  i882.name = i883[0]
  i882.value = new pc.Color(i883[1], i883[2], i883[3], i883[4])
  return i882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i886 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i887 = data
  i886.name = i887[0]
  i886.value = new pc.Vec4( i887[1], i887[2], i887[3], i887[4] )
  return i886
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i891 = data
  i890.name = i891[0]
  request.r(i891[1], i891[2], 0, i890, 'value')
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i895 = data
  i894.name = i895[0]
  i894.enabled = !!i895[1]
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i897 = data
  i896.position = new pc.Vec3( i897[0], i897[1], i897[2] )
  i896.scale = new pc.Vec3( i897[3], i897[4], i897[5] )
  i896.rotation = new pc.Quat(i897[6], i897[7], i897[8], i897[9])
  return i896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i898 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i899 = data
  request.r(i899[0], i899[1], 0, i898, 'animatorController')
  request.r(i899[2], i899[3], 0, i898, 'avatar')
  i898.updateMode = i899[4]
  i898.hasTransformHierarchy = !!i899[5]
  i898.applyRootMotion = !!i899[6]
  var i901 = i899[7]
  var i900 = []
  for(var i = 0; i < i901.length; i += 2) {
  request.r(i901[i + 0], i901[i + 1], 2, i900, '')
  }
  i898.humanBones = i900
  i898.enabled = !!i899[8]
  return i898
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i905 = data
  request.r(i905[0], i905[1], 0, i904, 'clip')
  request.r(i905[2], i905[3], 0, i904, 'outputAudioMixerGroup')
  i904.playOnAwake = !!i905[4]
  i904.loop = !!i905[5]
  i904.time = i905[6]
  i904.volume = i905[7]
  i904.pitch = i905[8]
  i904.enabled = !!i905[9]
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i907 = data
  i906.name = i907[0]
  i906.tagId = i907[1]
  i906.enabled = !!i907[2]
  i906.isStatic = !!i907[3]
  i906.layer = i907[4]
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i909 = data
  request.r(i909[0], i909[1], 0, i908, 'sharedMesh')
  var i911 = i909[2]
  var i910 = []
  for(var i = 0; i < i911.length; i += 2) {
  request.r(i911[i + 0], i911[i + 1], 2, i910, '')
  }
  i908.bones = i910
  i908.updateWhenOffscreen = !!i909[3]
  i908.localBounds = i909[4]
  request.r(i909[5], i909[6], 0, i908, 'rootBone')
  var i913 = i909[7]
  var i912 = []
  for(var i = 0; i < i913.length; i += 1) {
    i912.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i913[i + 0]) );
  }
  i908.blendShapesWeights = i912
  i908.enabled = !!i909[8]
  request.r(i909[9], i909[10], 0, i908, 'sharedMaterial')
  var i915 = i909[11]
  var i914 = []
  for(var i = 0; i < i915.length; i += 2) {
  request.r(i915[i + 0], i915[i + 1], 2, i914, '')
  }
  i908.sharedMaterials = i914
  i908.receiveShadows = !!i909[12]
  i908.shadowCastingMode = i909[13]
  i908.sortingLayerID = i909[14]
  i908.sortingOrder = i909[15]
  i908.lightmapIndex = i909[16]
  i908.lightmapSceneIndex = i909[17]
  i908.lightmapScaleOffset = new pc.Vec4( i909[18], i909[19], i909[20], i909[21] )
  i908.lightProbeUsage = i909[22]
  i908.reflectionProbeUsage = i909[23]
  return i908
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i919 = data
  i918.weight = i919[0]
  return i918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i923 = data
  i922.name = i923[0]
  i922.atlasId = i923[1]
  i922.mipmapCount = i923[2]
  i922.hdr = !!i923[3]
  i922.size = i923[4]
  i922.anisoLevel = i923[5]
  i922.filterMode = i923[6]
  var i925 = i923[7]
  var i924 = []
  for(var i = 0; i < i925.length; i += 4) {
    i924.push( UnityEngine.Rect.MinMaxRect(i925[i + 0], i925[i + 1], i925[i + 2], i925[i + 3]) );
  }
  i922.rects = i924
  i922.wrapU = i923[8]
  i922.wrapV = i923[9]
  return i922
}

Deserializers["MCGH.Imported.SprunkiCharacterView"] = function (request, data, root) {
  var i928 = root || request.c( 'MCGH.Imported.SprunkiCharacterView' )
  var i929 = data
  var i931 = i929[0]
  var i930 = []
  for(var i = 0; i < i931.length; i += 2) {
  request.r(i931[i + 0], i931[i + 1], 2, i930, '')
  }
  i928._audio = i930
  var i933 = i929[1]
  var i932 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.MusicTick')))
  for(var i = 0; i < i933.length; i += 1) {
    i932.add(i933[i + 0]);
  }
  i928._audioTicks = i932
  return i928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i939 = data
  request.r(i939[0], i939[1], 0, i938, 'sharedMesh')
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i941 = data
  request.r(i941[0], i941[1], 0, i940, 'additionalVertexStreams')
  i940.enabled = !!i941[2]
  request.r(i941[3], i941[4], 0, i940, 'sharedMaterial')
  var i943 = i941[5]
  var i942 = []
  for(var i = 0; i < i943.length; i += 2) {
  request.r(i943[i + 0], i943[i + 1], 2, i942, '')
  }
  i940.sharedMaterials = i942
  i940.receiveShadows = !!i941[6]
  i940.shadowCastingMode = i941[7]
  i940.sortingLayerID = i941[8]
  i940.sortingOrder = i941[9]
  i940.lightmapIndex = i941[10]
  i940.lightmapSceneIndex = i941[11]
  i940.lightmapScaleOffset = new pc.Vec4( i941[12], i941[13], i941[14], i941[15] )
  i940.lightProbeUsage = i941[16]
  i940.reflectionProbeUsage = i941[17]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i945 = data
  i944.name = i945[0]
  i944.index = i945[1]
  i944.startup = !!i945[2]
  return i944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'sharedMesh')
  i946.convex = !!i947[2]
  i946.enabled = !!i947[3]
  i946.isTrigger = !!i947[4]
  request.r(i947[5], i947[6], 0, i946, 'material')
  return i946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i949 = data
  i948.center = new pc.Vec3( i949[0], i949[1], i949[2] )
  i948.size = new pc.Vec3( i949[3], i949[4], i949[5] )
  i948.enabled = !!i949[6]
  i948.isTrigger = !!i949[7]
  request.r(i949[8], i949[9], 0, i948, 'material')
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i950 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i951 = data
  i950.textureMode = i951[0]
  i950.alignment = i951[1]
  i950.widthCurve = new pc.AnimationCurve( { keys_flow: i951[2] } )
  i950.colorGradient = i951[3] ? new pc.ColorGradient(i951[3][0], i951[3][1], i951[3][2]) : null
  var i953 = i951[4]
  var i952 = []
  for(var i = 0; i < i953.length; i += 3) {
    i952.push( new pc.Vec3( i953[i + 0], i953[i + 1], i953[i + 2] ) );
  }
  i950.positions = i952
  i950.positionCount = i951[5]
  i950.widthMultiplier = i951[6]
  i950.startWidth = i951[7]
  i950.endWidth = i951[8]
  i950.numCornerVertices = i951[9]
  i950.numCapVertices = i951[10]
  i950.useWorldSpace = !!i951[11]
  i950.loop = !!i951[12]
  i950.startColor = new pc.Color(i951[13], i951[14], i951[15], i951[16])
  i950.endColor = new pc.Color(i951[17], i951[18], i951[19], i951[20])
  i950.generateLightingData = !!i951[21]
  i950.enabled = !!i951[22]
  request.r(i951[23], i951[24], 0, i950, 'sharedMaterial')
  var i955 = i951[25]
  var i954 = []
  for(var i = 0; i < i955.length; i += 2) {
  request.r(i955[i + 0], i955[i + 1], 2, i954, '')
  }
  i950.sharedMaterials = i954
  i950.receiveShadows = !!i951[26]
  i950.shadowCastingMode = i951[27]
  i950.sortingLayerID = i951[28]
  i950.sortingOrder = i951[29]
  i950.lightmapIndex = i951[30]
  i950.lightmapSceneIndex = i951[31]
  i950.lightmapScaleOffset = new pc.Vec4( i951[32], i951[33], i951[34], i951[35] )
  i950.lightProbeUsage = i951[36]
  i950.reflectionProbeUsage = i951[37]
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i959 = data
  i958.pivot = new pc.Vec2( i959[0], i959[1] )
  i958.anchorMin = new pc.Vec2( i959[2], i959[3] )
  i958.anchorMax = new pc.Vec2( i959[4], i959[5] )
  i958.sizeDelta = new pc.Vec2( i959[6], i959[7] )
  i958.anchoredPosition3D = new pc.Vec3( i959[8], i959[9], i959[10] )
  i958.rotation = new pc.Quat(i959[11], i959[12], i959[13], i959[14])
  i958.scale = new pc.Vec3( i959[15], i959[16], i959[17] )
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i961 = data
  i960.planeDistance = i961[0]
  i960.referencePixelsPerUnit = i961[1]
  i960.isFallbackOverlay = !!i961[2]
  i960.renderMode = i961[3]
  i960.renderOrder = i961[4]
  i960.sortingLayerName = i961[5]
  i960.sortingOrder = i961[6]
  i960.scaleFactor = i961[7]
  request.r(i961[8], i961[9], 0, i960, 'worldCamera')
  i960.overrideSorting = !!i961[10]
  i960.pixelPerfect = !!i961[11]
  i960.targetDisplay = i961[12]
  i960.overridePixelPerfect = !!i961[13]
  i960.enabled = !!i961[14]
  return i960
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i963 = data
  i962.m_UiScaleMode = i963[0]
  i962.m_ReferencePixelsPerUnit = i963[1]
  i962.m_ScaleFactor = i963[2]
  i962.m_ReferenceResolution = new pc.Vec2( i963[3], i963[4] )
  i962.m_ScreenMatchMode = i963[5]
  i962.m_MatchWidthOrHeight = i963[6]
  i962.m_PhysicalUnit = i963[7]
  i962.m_FallbackScreenDPI = i963[8]
  i962.m_DefaultSpriteDPI = i963[9]
  i962.m_DynamicPixelsPerUnit = i963[10]
  i962.m_PresetInfoIsWorld = !!i963[11]
  return i962
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i964 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i965 = data
  i964.m_IgnoreReversedGraphics = !!i965[0]
  i964.m_BlockingObjects = i965[1]
  i964.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i965[2] )
  return i964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i966 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i967 = data
  i966.cullTransparentMesh = !!i967[0]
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

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i981 = data
  request.r(i981[0], i981[1], 0, i980, 'm_FirstSelected')
  i980.m_sendNavigationEvents = !!i981[2]
  i980.m_DragThreshold = i981[3]
  return i980
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i982 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i983 = data
  i982.m_HorizontalAxis = i983[0]
  i982.m_VerticalAxis = i983[1]
  i982.m_SubmitButton = i983[2]
  i982.m_CancelButton = i983[3]
  i982.m_InputActionsPerSecond = i983[4]
  i982.m_RepeatDelay = i983[5]
  i982.m_ForceModuleActive = !!i983[6]
  i982.m_SendPointerHoverToParent = !!i983[7]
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

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i987 = data
  i986.color = new pc.Color(i987[0], i987[1], i987[2], i987[3])
  request.r(i987[4], i987[5], 0, i986, 'sprite')
  i986.flipX = !!i987[6]
  i986.flipY = !!i987[7]
  i986.drawMode = i987[8]
  i986.size = new pc.Vec2( i987[9], i987[10] )
  i986.tileMode = i987[11]
  i986.adaptiveModeThreshold = i987[12]
  i986.maskInteraction = i987[13]
  i986.spriteSortPoint = i987[14]
  i986.enabled = !!i987[15]
  request.r(i987[16], i987[17], 0, i986, 'sharedMaterial')
  var i989 = i987[18]
  var i988 = []
  for(var i = 0; i < i989.length; i += 2) {
  request.r(i989[i + 0], i989[i + 1], 2, i988, '')
  }
  i986.sharedMaterials = i988
  i986.receiveShadows = !!i987[19]
  i986.shadowCastingMode = i987[20]
  i986.sortingLayerID = i987[21]
  i986.sortingOrder = i987[22]
  i986.lightmapIndex = i987[23]
  i986.lightmapSceneIndex = i987[24]
  i986.lightmapScaleOffset = new pc.Vec4( i987[25], i987[26], i987[27], i987[28] )
  i986.lightProbeUsage = i987[29]
  i986.reflectionProbeUsage = i987[30]
  return i986
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i990 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i991 = data
  request.r(i991[0], i991[1], 0, i990, 'm_Texture')
  i990.m_UVRect = UnityEngine.Rect.MinMaxRect(i991[2], i991[3], i991[4], i991[5])
  request.r(i991[6], i991[7], 0, i990, 'm_Material')
  i990.m_Maskable = !!i991[8]
  i990.m_Color = new pc.Color(i991[9], i991[10], i991[11], i991[12])
  i990.m_RaycastTarget = !!i991[13]
  i990.m_RaycastPadding = new pc.Vec4( i991[14], i991[15], i991[16], i991[17] )
  return i990
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i992 = root || request.c( 'UnityEngine.UI.Image' )
  var i993 = data
  request.r(i993[0], i993[1], 0, i992, 'm_Sprite')
  i992.m_Type = i993[2]
  i992.m_PreserveAspect = !!i993[3]
  i992.m_FillCenter = !!i993[4]
  i992.m_FillMethod = i993[5]
  i992.m_FillAmount = i993[6]
  i992.m_FillClockwise = !!i993[7]
  i992.m_FillOrigin = i993[8]
  i992.m_UseSpriteMesh = !!i993[9]
  i992.m_PixelsPerUnitMultiplier = i993[10]
  request.r(i993[11], i993[12], 0, i992, 'm_Material')
  i992.m_Maskable = !!i993[13]
  i992.m_Color = new pc.Color(i993[14], i993[15], i993[16], i993[17])
  i992.m_RaycastTarget = !!i993[18]
  i992.m_RaycastPadding = new pc.Vec4( i993[19], i993[20], i993[21], i993[22] )
  return i992
}

Deserializers["V01GameplayPointer"] = function (request, data, root) {
  var i994 = root || request.c( 'V01GameplayPointer' )
  var i995 = data
  request.r(i995[0], i995[1], 0, i994, 'game')
  request.r(i995[2], i995[3], 0, i994, 'pad')
  request.r(i995[4], i995[5], 0, i994, 'thumb')
  i994.jump = !!i995[6]
  return i994
}

Deserializers["UnityEngine.UI.Shadow"] = function (request, data, root) {
  var i996 = root || request.c( 'UnityEngine.UI.Shadow' )
  var i997 = data
  i996.m_EffectColor = new pc.Color(i997[0], i997[1], i997[2], i997[3])
  i996.m_EffectDistance = new pc.Vec2( i997[4], i997[5] )
  i996.m_UseGraphicAlpha = !!i997[6]
  return i996
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i998 = root || request.c( 'UnityEngine.UI.Button' )
  var i999 = data
  i998.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i999[0], i998.m_OnClick)
  i998.m_Navigation = request.d('UnityEngine.UI.Navigation', i999[1], i998.m_Navigation)
  i998.m_Transition = i999[2]
  i998.m_Colors = request.d('UnityEngine.UI.ColorBlock', i999[3], i998.m_Colors)
  i998.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i999[4], i998.m_SpriteState)
  i998.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i999[5], i998.m_AnimationTriggers)
  i998.m_Interactable = !!i999[6]
  request.r(i999[7], i999[8], 0, i998, 'm_TargetGraphic')
  return i998
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1000 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1001 = data
  i1000.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1001[0], i1000.m_PersistentCalls)
  return i1000
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1002 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1003 = data
  var i1005 = i1003[0]
  var i1004 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.add(request.d('UnityEngine.Events.PersistentCall', i1005[i + 0]));
  }
  i1002.m_Calls = i1004
  return i1002
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1008 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1009 = data
  request.r(i1009[0], i1009[1], 0, i1008, 'm_Target')
  i1008.m_TargetAssemblyTypeName = i1009[2]
  i1008.m_MethodName = i1009[3]
  i1008.m_Mode = i1009[4]
  i1008.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1009[5], i1008.m_Arguments)
  i1008.m_CallState = i1009[6]
  return i1008
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1010 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1011 = data
  i1010.m_Mode = i1011[0]
  i1010.m_WrapAround = !!i1011[1]
  request.r(i1011[2], i1011[3], 0, i1010, 'm_SelectOnUp')
  request.r(i1011[4], i1011[5], 0, i1010, 'm_SelectOnDown')
  request.r(i1011[6], i1011[7], 0, i1010, 'm_SelectOnLeft')
  request.r(i1011[8], i1011[9], 0, i1010, 'm_SelectOnRight')
  return i1010
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1012 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1013 = data
  i1012.m_NormalColor = new pc.Color(i1013[0], i1013[1], i1013[2], i1013[3])
  i1012.m_HighlightedColor = new pc.Color(i1013[4], i1013[5], i1013[6], i1013[7])
  i1012.m_PressedColor = new pc.Color(i1013[8], i1013[9], i1013[10], i1013[11])
  i1012.m_SelectedColor = new pc.Color(i1013[12], i1013[13], i1013[14], i1013[15])
  i1012.m_DisabledColor = new pc.Color(i1013[16], i1013[17], i1013[18], i1013[19])
  i1012.m_ColorMultiplier = i1013[20]
  i1012.m_FadeDuration = i1013[21]
  return i1012
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1014 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1015 = data
  request.r(i1015[0], i1015[1], 0, i1014, 'm_HighlightedSprite')
  request.r(i1015[2], i1015[3], 0, i1014, 'm_PressedSprite')
  request.r(i1015[4], i1015[5], 0, i1014, 'm_SelectedSprite')
  request.r(i1015[6], i1015[7], 0, i1014, 'm_DisabledSprite')
  return i1014
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1016 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1017 = data
  i1016.m_NormalTrigger = i1017[0]
  i1016.m_HighlightedTrigger = i1017[1]
  i1016.m_PressedTrigger = i1017[2]
  i1016.m_SelectedTrigger = i1017[3]
  i1016.m_DisabledTrigger = i1017[4]
  return i1016
}

Deserializers["V01HuntUIEffect"] = function (request, data, root) {
  var i1018 = root || request.c( 'V01HuntUIEffect' )
  var i1019 = data
  request.r(i1019[0], i1019[1], 0, i1018, 'hud')
  request.r(i1019[2], i1019[3], 0, i1018, 'button')
  i1018.baseScale = new pc.Vec3( i1019[4], i1019[5], i1019[6] )
  return i1018
}

Deserializers["V01CardPopup"] = function (request, data, root) {
  var i1020 = root || request.c( 'V01CardPopup' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'effect')
  request.r(i1021[2], i1021[3], 0, i1020, 'title')
  var i1023 = i1021[4]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( request.d('V01CardPopup+Card', i1023[i + 0]) );
  }
  i1020.cards = i1022
  i1020.portraitSize = new pc.Vec2( i1021[5], i1021[6] )
  i1020.landscapeSize = new pc.Vec2( i1021[7], i1021[8] )
  i1020.portraitStep = new pc.Vec2( i1021[9], i1021[10] )
  i1020.landscapeStep = i1021[11]
  i1020.titleHeight = i1021[12]
  i1020.tallScale = i1021[13]
  i1020.expensive = new pc.Color(i1021[14], i1021[15], i1021[16], i1021[17])
  return i1020
}

Deserializers["V01CardPopup+Card"] = function (request, data, root) {
  var i1026 = root || request.c( 'V01CardPopup+Card' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'root')
  request.r(i1027[2], i1027[3], 0, i1026, 'button')
  request.r(i1027[4], i1027[5], 0, i1026, 'icon')
  request.r(i1027[6], i1027[7], 0, i1026, 'flash')
  request.r(i1027[8], i1027[9], 0, i1026, 'title')
  request.r(i1027[10], i1027[11], 0, i1026, 'coin')
  request.r(i1027[12], i1027[13], 0, i1026, 'speed')
  request.r(i1027[14], i1027[15], 0, i1026, 'price')
  return i1026
}

Deserializers["V01QuestIntro"] = function (request, data, root) {
  var i1028 = root || request.c( 'V01QuestIntro' )
  var i1029 = data
  request.r(i1029[0], i1029[1], 0, i1028, 'shade')
  request.r(i1029[2], i1029[3], 0, i1028, 'button')
  request.r(i1029[4], i1029[5], 0, i1028, 'title')
  request.r(i1029[6], i1029[7], 0, i1028, 'tap')
  i1028.padding = i1029[8]
  return i1028
}

Deserializers["V01Confetti"] = function (request, data, root) {
  var i1030 = root || request.c( 'V01Confetti' )
  var i1031 = data
  var i1033 = i1031[0]
  var i1032 = []
  for(var i = 0; i < i1033.length; i += 4) {
    i1032.push( new pc.Color(i1033[i + 0], i1033[i + 1], i1033[i + 2], i1033[i + 3]) );
  }
  i1030.colors = i1032
  i1030.piecesPerShot = i1031[1]
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i1036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i1037 = data
  i1036.center = new pc.Vec3( i1037[0], i1037[1], i1037[2] )
  i1036.radius = i1037[3]
  i1036.height = i1037[4]
  i1036.direction = i1037[5]
  i1036.enabled = !!i1037[6]
  i1036.isTrigger = !!i1037[7]
  request.r(i1037[8], i1037[9], 0, i1036, 'material')
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i1038 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i1039 = data
  i1038.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i1039[0], i1038.main)
  i1038.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i1039[1], i1038.colorBySpeed)
  i1038.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i1039[2], i1038.colorOverLifetime)
  i1038.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i1039[3], i1038.emission)
  i1038.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i1039[4], i1038.rotationBySpeed)
  i1038.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i1039[5], i1038.rotationOverLifetime)
  i1038.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i1039[6], i1038.shape)
  i1038.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i1039[7], i1038.sizeBySpeed)
  i1038.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i1039[8], i1038.sizeOverLifetime)
  i1038.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i1039[9], i1038.textureSheetAnimation)
  i1038.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i1039[10], i1038.velocityOverLifetime)
  i1038.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i1039[11], i1038.noise)
  i1038.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i1039[12], i1038.inheritVelocity)
  i1038.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i1039[13], i1038.forceOverLifetime)
  i1038.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i1039[14], i1038.limitVelocityOverLifetime)
  i1038.useAutoRandomSeed = !!i1039[15]
  i1038.randomSeed = i1039[16]
  return i1038
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i1040 = root || new pc.ParticleSystemMain()
  var i1041 = data
  i1040.duration = i1041[0]
  i1040.loop = !!i1041[1]
  i1040.prewarm = !!i1041[2]
  i1040.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[3], i1040.startDelay)
  i1040.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[4], i1040.startLifetime)
  i1040.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[5], i1040.startSpeed)
  i1040.startSize3D = !!i1041[6]
  i1040.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[7], i1040.startSizeX)
  i1040.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[8], i1040.startSizeY)
  i1040.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[9], i1040.startSizeZ)
  i1040.startRotation3D = !!i1041[10]
  i1040.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[11], i1040.startRotationX)
  i1040.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[12], i1040.startRotationY)
  i1040.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[13], i1040.startRotationZ)
  i1040.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1041[14], i1040.startColor)
  i1040.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1041[15], i1040.gravityModifier)
  i1040.simulationSpace = i1041[16]
  request.r(i1041[17], i1041[18], 0, i1040, 'customSimulationSpace')
  i1040.simulationSpeed = i1041[19]
  i1040.useUnscaledTime = !!i1041[20]
  i1040.scalingMode = i1041[21]
  i1040.playOnAwake = !!i1041[22]
  i1040.maxParticles = i1041[23]
  i1040.emitterVelocityMode = i1041[24]
  i1040.stopAction = i1041[25]
  return i1040
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i1042 = root || new pc.MinMaxCurve()
  var i1043 = data
  i1042.mode = i1043[0]
  i1042.curveMin = new pc.AnimationCurve( { keys_flow: i1043[1] } )
  i1042.curveMax = new pc.AnimationCurve( { keys_flow: i1043[2] } )
  i1042.curveMultiplier = i1043[3]
  i1042.constantMin = i1043[4]
  i1042.constantMax = i1043[5]
  return i1042
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1044 = root || new pc.MinMaxGradient()
  var i1045 = data
  i1044.mode = i1045[0]
  i1044.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1045[1], i1044.gradientMin)
  i1044.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1045[2], i1044.gradientMax)
  i1044.colorMin = new pc.Color(i1045[3], i1045[4], i1045[5], i1045[6])
  i1044.colorMax = new pc.Color(i1045[7], i1045[8], i1045[9], i1045[10])
  return i1044
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1047 = data
  i1046.mode = i1047[0]
  var i1049 = i1047[1]
  var i1048 = []
  for(var i = 0; i < i1049.length; i += 1) {
    i1048.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1049[i + 0]) );
  }
  i1046.colorKeys = i1048
  var i1051 = i1047[2]
  var i1050 = []
  for(var i = 0; i < i1051.length; i += 1) {
    i1050.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1051[i + 0]) );
  }
  i1046.alphaKeys = i1050
  return i1046
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1052 = root || new pc.ParticleSystemColorBySpeed()
  var i1053 = data
  i1052.enabled = !!i1053[0]
  i1052.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1053[1], i1052.color)
  i1052.range = new pc.Vec2( i1053[2], i1053[3] )
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1057 = data
  i1056.color = new pc.Color(i1057[0], i1057[1], i1057[2], i1057[3])
  i1056.time = i1057[4]
  return i1056
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1061 = data
  i1060.alpha = i1061[0]
  i1060.time = i1061[1]
  return i1060
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1062 = root || new pc.ParticleSystemColorOverLifetime()
  var i1063 = data
  i1062.enabled = !!i1063[0]
  i1062.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1063[1], i1062.color)
  return i1062
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1064 = root || new pc.ParticleSystemEmitter()
  var i1065 = data
  i1064.enabled = !!i1065[0]
  i1064.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1065[1], i1064.rateOverTime)
  i1064.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1065[2], i1064.rateOverDistance)
  var i1067 = i1065[3]
  var i1066 = []
  for(var i = 0; i < i1067.length; i += 1) {
    i1066.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1067[i + 0]) );
  }
  i1064.bursts = i1066
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1070 = root || new pc.ParticleSystemBurst()
  var i1071 = data
  i1070.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1071[0], i1070.count)
  i1070.cycleCount = i1071[1]
  i1070.minCount = i1071[2]
  i1070.maxCount = i1071[3]
  i1070.repeatInterval = i1071[4]
  i1070.time = i1071[5]
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1072 = root || new pc.ParticleSystemRotationBySpeed()
  var i1073 = data
  i1072.enabled = !!i1073[0]
  i1072.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1073[1], i1072.x)
  i1072.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1073[2], i1072.y)
  i1072.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1073[3], i1072.z)
  i1072.separateAxes = !!i1073[4]
  i1072.range = new pc.Vec2( i1073[5], i1073[6] )
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1074 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1075 = data
  i1074.enabled = !!i1075[0]
  i1074.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1075[1], i1074.x)
  i1074.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1075[2], i1074.y)
  i1074.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1075[3], i1074.z)
  i1074.separateAxes = !!i1075[4]
  return i1074
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1076 = root || new pc.ParticleSystemShape()
  var i1077 = data
  i1076.enabled = !!i1077[0]
  i1076.shapeType = i1077[1]
  i1076.randomDirectionAmount = i1077[2]
  i1076.sphericalDirectionAmount = i1077[3]
  i1076.randomPositionAmount = i1077[4]
  i1076.alignToDirection = !!i1077[5]
  i1076.radius = i1077[6]
  i1076.radiusMode = i1077[7]
  i1076.radiusSpread = i1077[8]
  i1076.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1077[9], i1076.radiusSpeed)
  i1076.radiusThickness = i1077[10]
  i1076.angle = i1077[11]
  i1076.length = i1077[12]
  i1076.boxThickness = new pc.Vec3( i1077[13], i1077[14], i1077[15] )
  i1076.meshShapeType = i1077[16]
  request.r(i1077[17], i1077[18], 0, i1076, 'mesh')
  request.r(i1077[19], i1077[20], 0, i1076, 'meshRenderer')
  request.r(i1077[21], i1077[22], 0, i1076, 'skinnedMeshRenderer')
  i1076.useMeshMaterialIndex = !!i1077[23]
  i1076.meshMaterialIndex = i1077[24]
  i1076.useMeshColors = !!i1077[25]
  i1076.normalOffset = i1077[26]
  i1076.arc = i1077[27]
  i1076.arcMode = i1077[28]
  i1076.arcSpread = i1077[29]
  i1076.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1077[30], i1076.arcSpeed)
  i1076.donutRadius = i1077[31]
  i1076.position = new pc.Vec3( i1077[32], i1077[33], i1077[34] )
  i1076.rotation = new pc.Vec3( i1077[35], i1077[36], i1077[37] )
  i1076.scale = new pc.Vec3( i1077[38], i1077[39], i1077[40] )
  return i1076
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1078 = root || new pc.ParticleSystemSizeBySpeed()
  var i1079 = data
  i1078.enabled = !!i1079[0]
  i1078.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1079[1], i1078.x)
  i1078.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1079[2], i1078.y)
  i1078.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1079[3], i1078.z)
  i1078.separateAxes = !!i1079[4]
  i1078.range = new pc.Vec2( i1079[5], i1079[6] )
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1080 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1081 = data
  i1080.enabled = !!i1081[0]
  i1080.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1081[1], i1080.x)
  i1080.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1081[2], i1080.y)
  i1080.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1081[3], i1080.z)
  i1080.separateAxes = !!i1081[4]
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1082 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1083 = data
  i1082.enabled = !!i1083[0]
  i1082.mode = i1083[1]
  i1082.animation = i1083[2]
  i1082.numTilesX = i1083[3]
  i1082.numTilesY = i1083[4]
  i1082.useRandomRow = !!i1083[5]
  i1082.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1083[6], i1082.frameOverTime)
  i1082.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1083[7], i1082.startFrame)
  i1082.cycleCount = i1083[8]
  i1082.rowIndex = i1083[9]
  i1082.flipU = i1083[10]
  i1082.flipV = i1083[11]
  i1082.spriteCount = i1083[12]
  var i1085 = i1083[13]
  var i1084 = []
  for(var i = 0; i < i1085.length; i += 2) {
  request.r(i1085[i + 0], i1085[i + 1], 2, i1084, '')
  }
  i1082.sprites = i1084
  return i1082
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1088 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1089 = data
  i1088.enabled = !!i1089[0]
  i1088.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[1], i1088.x)
  i1088.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[2], i1088.y)
  i1088.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[3], i1088.z)
  i1088.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[4], i1088.radial)
  i1088.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[5], i1088.speedModifier)
  i1088.space = i1089[6]
  i1088.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[7], i1088.orbitalX)
  i1088.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[8], i1088.orbitalY)
  i1088.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[9], i1088.orbitalZ)
  i1088.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[10], i1088.orbitalOffsetX)
  i1088.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[11], i1088.orbitalOffsetY)
  i1088.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1089[12], i1088.orbitalOffsetZ)
  return i1088
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1090 = root || new pc.ParticleSystemNoise()
  var i1091 = data
  i1090.enabled = !!i1091[0]
  i1090.separateAxes = !!i1091[1]
  i1090.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[2], i1090.strengthX)
  i1090.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[3], i1090.strengthY)
  i1090.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[4], i1090.strengthZ)
  i1090.frequency = i1091[5]
  i1090.damping = !!i1091[6]
  i1090.octaveCount = i1091[7]
  i1090.octaveMultiplier = i1091[8]
  i1090.octaveScale = i1091[9]
  i1090.quality = i1091[10]
  i1090.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[11], i1090.scrollSpeed)
  i1090.scrollSpeedMultiplier = i1091[12]
  i1090.remapEnabled = !!i1091[13]
  i1090.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[14], i1090.remapX)
  i1090.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[15], i1090.remapY)
  i1090.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[16], i1090.remapZ)
  i1090.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[17], i1090.positionAmount)
  i1090.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[18], i1090.rotationAmount)
  i1090.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1091[19], i1090.sizeAmount)
  return i1090
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1092 = root || new pc.ParticleSystemInheritVelocity()
  var i1093 = data
  i1092.enabled = !!i1093[0]
  i1092.mode = i1093[1]
  i1092.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1093[2], i1092.curve)
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1094 = root || new pc.ParticleSystemForceOverLifetime()
  var i1095 = data
  i1094.enabled = !!i1095[0]
  i1094.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1095[1], i1094.x)
  i1094.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1095[2], i1094.y)
  i1094.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1095[3], i1094.z)
  i1094.space = i1095[4]
  i1094.randomized = !!i1095[5]
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1096 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1097 = data
  i1096.enabled = !!i1097[0]
  i1096.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1097[1], i1096.limit)
  i1096.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1097[2], i1096.limitX)
  i1096.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1097[3], i1096.limitY)
  i1096.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1097[4], i1096.limitZ)
  i1096.dampen = i1097[5]
  i1096.separateAxes = !!i1097[6]
  i1096.space = i1097[7]
  i1096.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1097[8], i1096.drag)
  i1096.multiplyDragByParticleSize = !!i1097[9]
  i1096.multiplyDragByParticleVelocity = !!i1097[10]
  return i1096
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1099 = data
  request.r(i1099[0], i1099[1], 0, i1098, 'mesh')
  i1098.meshCount = i1099[2]
  i1098.activeVertexStreamsCount = i1099[3]
  i1098.alignment = i1099[4]
  i1098.renderMode = i1099[5]
  i1098.sortMode = i1099[6]
  i1098.lengthScale = i1099[7]
  i1098.velocityScale = i1099[8]
  i1098.cameraVelocityScale = i1099[9]
  i1098.normalDirection = i1099[10]
  i1098.sortingFudge = i1099[11]
  i1098.minParticleSize = i1099[12]
  i1098.maxParticleSize = i1099[13]
  i1098.pivot = new pc.Vec3( i1099[14], i1099[15], i1099[16] )
  request.r(i1099[17], i1099[18], 0, i1098, 'trailMaterial')
  i1098.applyActiveColorSpace = !!i1099[19]
  i1098.enabled = !!i1099[20]
  request.r(i1099[21], i1099[22], 0, i1098, 'sharedMaterial')
  var i1101 = i1099[23]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 2) {
  request.r(i1101[i + 0], i1101[i + 1], 2, i1100, '')
  }
  i1098.sharedMaterials = i1100
  i1098.receiveShadows = !!i1099[24]
  i1098.shadowCastingMode = i1099[25]
  i1098.sortingLayerID = i1099[26]
  i1098.sortingOrder = i1099[27]
  i1098.lightmapIndex = i1099[28]
  i1098.lightmapSceneIndex = i1099[29]
  i1098.lightmapScaleOffset = new pc.Vec4( i1099[30], i1099[31], i1099[32], i1099[33] )
  i1098.lightProbeUsage = i1099[34]
  i1098.reflectionProbeUsage = i1099[35]
  return i1098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1103 = data
  i1102.aspect = i1103[0]
  i1102.orthographic = !!i1103[1]
  i1102.orthographicSize = i1103[2]
  i1102.backgroundColor = new pc.Color(i1103[3], i1103[4], i1103[5], i1103[6])
  i1102.nearClipPlane = i1103[7]
  i1102.farClipPlane = i1103[8]
  i1102.fieldOfView = i1103[9]
  i1102.depth = i1103[10]
  i1102.clearFlags = i1103[11]
  i1102.cullingMask = i1103[12]
  i1102.rect = i1103[13]
  request.r(i1103[14], i1103[15], 0, i1102, 'targetTexture')
  i1102.usePhysicalProperties = !!i1103[16]
  i1102.focalLength = i1103[17]
  i1102.sensorSize = new pc.Vec2( i1103[18], i1103[19] )
  i1102.lensShift = new pc.Vec2( i1103[20], i1103[21] )
  i1102.gateFit = i1103[22]
  i1102.commandBufferCount = i1103[23]
  i1102.cameraType = i1103[24]
  i1102.enabled = !!i1103[25]
  return i1102
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i1104 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i1105 = data
  i1104.m_StartCorner = i1105[0]
  i1104.m_StartAxis = i1105[1]
  i1104.m_CellSize = new pc.Vec2( i1105[2], i1105[3] )
  i1104.m_Spacing = new pc.Vec2( i1105[4], i1105[5] )
  i1104.m_Constraint = i1105[6]
  i1104.m_ConstraintCount = i1105[7]
  i1104.m_Padding = UnityEngine.RectOffset.FromPaddings(i1105[8], i1105[9], i1105[10], i1105[11])
  i1104.m_ChildAlignment = i1105[12]
  return i1104
}

Deserializers["V01GameController"] = function (request, data, root) {
  var i1106 = root || request.c( 'V01GameController' )
  var i1107 = data
  request.r(i1107[0], i1107[1], 0, i1106, 'player')
  request.r(i1107[2], i1107[3], 0, i1106, 'cameraRig')
  request.r(i1107[4], i1107[5], 0, i1106, 'human')
  request.r(i1107[6], i1107[7], 0, i1106, 'follow')
  request.r(i1107[8], i1107[9], 0, i1106, 'nickname')
  request.r(i1107[10], i1107[11], 0, i1106, 'stick')
  request.r(i1107[12], i1107[13], 0, i1106, 'hud')
  request.r(i1107[14], i1107[15], 0, i1106, 'world')
  request.r(i1107[16], i1107[17], 0, i1106, 'store')
  var i1109 = i1107[18]
  var i1108 = []
  for(var i = 0; i < i1109.length; i += 2) {
  request.r(i1109[i + 0], i1109[i + 1], 2, i1108, '')
  }
  i1106.pads = i1108
  var i1111 = i1107[19]
  var i1110 = []
  for(var i = 0; i < i1111.length; i += 2) {
  request.r(i1111[i + 0], i1111[i + 1], 2, i1110, '')
  }
  i1106.gates = i1110
  i1106.costs = i1107[20]
  var i1113 = i1107[21]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( i1113[i + 0] );
  }
  i1106.zones = i1112
  request.r(i1107[22], i1107[23], 0, i1106, 'sound')
  request.r(i1107[24], i1107[25], 0, i1106, 'steps')
  request.r(i1107[26], i1107[27], 0, i1106, 'pickup')
  request.r(i1107[28], i1107[29], 0, i1106, 'morph')
  request.r(i1107[30], i1107[31], 0, i1106, 'jump')
  request.r(i1107[32], i1107[33], 0, i1106, 'home')
  request.r(i1107[34], i1107[35], 0, i1106, 'open')
  request.r(i1107[36], i1107[37], 0, i1106, 'death')
  request.r(i1107[38], i1107[39], 0, i1106, 'rebirth')
  request.r(i1107[40], i1107[41], 0, i1106, 'win')
  request.r(i1107[42], i1107[43], 0, i1106, 'fail')
  request.r(i1107[44], i1107[45], 0, i1106, 'dust')
  request.r(i1107[46], i1107[47], 0, i1106, 'song')
  request.r(i1107[48], i1107[49], 0, i1106, 'poof')
  request.r(i1107[50], i1107[51], 0, i1106, 'morphDust')
  request.r(i1107[52], i1107[53], 0, i1106, 'checkpointSmoke')
  request.r(i1107[54], i1107[55], 0, i1106, 'guide')
  var i1115 = i1107[56]
  var i1114 = []
  for(var i = 0; i < i1115.length; i += 1) {
    i1114.push( !!i1115[i + 0] );
  }
  i1106.owned = i1114
  i1106.singing = !!i1107[57]
  i1106.muteOthers = !!i1107[58]
  i1106.muted = !!i1107[59]
  request.r(i1107[60], i1107[61], 0, i1106, 'luna')
  request.r(i1107[62], i1107[63], 0, i1106, 'downloadPad')
  request.r(i1107[64], i1107[65], 0, i1106, 'parkourDownloadPad')
  request.r(i1107[66], i1107[67], 0, i1106, 'playerName')
  request.r(i1107[68], i1107[69], 0, i1106, 'shopWall')
  request.r(i1107[70], i1107[71], 0, i1106, 'westWall')
  request.r(i1107[72], i1107[73], 0, i1106, 'eastWall')
  request.r(i1107[74], i1107[75], 0, i1106, 'northWall')
  request.r(i1107[76], i1107[77], 0, i1106, 'zoneWall')
  i1106.groundHeight = i1107[78]
  request.r(i1107[79], i1107[80], 0, i1106, 'pickupSource')
  request.r(i1107[81], i1107[82], 0, i1106, 'jumpSource')
  request.r(i1107[83], i1107[84], 0, i1106, 'eventSource')
  var i1117 = i1107[85]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 2) {
  request.r(i1117[i + 0], i1117[i + 1], 2, i1116, '')
  }
  i1106.deathPoints = i1116
  request.r(i1107[86], i1107[87], 0, i1106, 'worldCamera')
  request.r(i1107[88], i1107[89], 0, i1106, 'deathDisplayCamera')
  request.r(i1107[90], i1107[91], 0, i1106, 'deathView')
  request.r(i1107[92], i1107[93], 0, i1106, 'leftArm')
  request.r(i1107[94], i1107[95], 0, i1106, 'rightArm')
  request.r(i1107[96], i1107[97], 0, i1106, 'leftForearm')
  request.r(i1107[98], i1107[99], 0, i1106, 'rightForearm')
  return i1106
}

Deserializers["V01HuntHUD"] = function (request, data, root) {
  var i1120 = root || request.c( 'V01HuntHUD' )
  var i1121 = data
  request.r(i1121[0], i1121[1], 0, i1120, 'wallet')
  request.r(i1121[2], i1121[3], 0, i1120, 'message')
  request.r(i1121[4], i1121[5], 0, i1120, 'spinTime')
  request.r(i1121[6], i1121[7], 0, i1120, 'progress')
  var i1123 = i1121[8]
  var i1122 = []
  for(var i = 0; i < i1123.length; i += 2) {
  request.r(i1123[i + 0], i1123[i + 1], 2, i1122, '')
  }
  i1120.icons = i1122
  var i1125 = i1121[9]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 2) {
  request.r(i1125[i + 0], i1125[i + 1], 2, i1124, '')
  }
  i1120.red = i1124
  var i1127 = i1121[10]
  var i1126 = []
  for(var i = 0; i < i1127.length; i += 2) {
  request.r(i1127[i + 0], i1127[i + 1], 2, i1126, '')
  }
  i1120.gray = i1126
  var i1129 = i1121[11]
  var i1128 = []
  for(var i = 0; i < i1129.length; i += 2) {
  request.r(i1129[i + 0], i1129[i + 1], 2, i1128, '')
  }
  i1120.yellow = i1128
  var i1131 = i1121[12]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 2) {
  request.r(i1131[i + 0], i1131[i + 1], 2, i1130, '')
  }
  i1120.prices = i1130
  request.r(i1121[13], i1121[14], 0, i1120, 'wheelWindow')
  request.r(i1121[15], i1121[16], 0, i1120, 'spinReady')
  request.r(i1121[17], i1121[18], 0, i1120, 'home')
  request.r(i1121[19], i1121[20], 0, i1120, 'reset')
  request.r(i1121[21], i1121[22], 0, i1120, 'spin')
  request.r(i1121[23], i1121[24], 0, i1120, 'closeSpin')
  request.r(i1121[25], i1121[26], 0, i1120, 'music')
  request.r(i1121[27], i1121[28], 0, i1120, 'others')
  request.r(i1121[29], i1121[30], 0, i1120, 'mute')
  var i1133 = i1121[31]
  var i1132 = []
  for(var i = 0; i < i1133.length; i += 2) {
  request.r(i1133[i + 0], i1133[i + 1], 2, i1132, '')
  }
  i1120.offIcons = i1132
  var i1135 = i1121[32]
  var i1134 = []
  for(var i = 0; i < i1135.length; i += 2) {
  request.r(i1135[i + 0], i1135[i + 1], 2, i1134, '')
  }
  i1120.onIcons = i1134
  request.r(i1121[33], i1121[34], 0, i1120, 'reward')
  request.r(i1121[35], i1121[36], 0, i1120, 'popupSound')
  request.r(i1121[37], i1121[38], 0, i1120, 'closeSound')
  request.r(i1121[39], i1121[40], 0, i1120, 'spinnerIcon')
  request.r(i1121[41], i1121[42], 0, i1120, 'musicHint')
  request.r(i1121[43], i1121[44], 0, i1120, 'shortage')
  request.r(i1121[45], i1121[46], 0, i1120, 'layout')
  var i1137 = i1121[47]
  var i1136 = []
  for(var i = 0; i < i1137.length; i += 2) {
    i1136.push( new pc.Vec2( i1137[i + 0], i1137[i + 1] ) );
  }
  i1120.openFrames = i1136
  var i1139 = i1121[48]
  var i1138 = []
  for(var i = 0; i < i1139.length; i += 2) {
    i1138.push( new pc.Vec2( i1139[i + 0], i1139[i + 1] ) );
  }
  i1120.closeFrames = i1138
  var i1141 = i1121[49]
  var i1140 = []
  for(var i = 0; i < i1141.length; i += 2) {
    i1140.push( new pc.Vec2( i1141[i + 0], i1141[i + 1] ) );
  }
  i1120.pressFrames = i1140
  var i1143 = i1121[50]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 1) {
    i1142.push( request.d('V01HuntHUD+CrystalPopup', i1143[i + 0]) );
  }
  i1120.pickups = i1142
  request.r(i1121[51], i1121[52], 0, i1120, 'lossPanel')
  request.r(i1121[53], i1121[54], 0, i1120, 'winPanel')
  request.r(i1121[55], i1121[56], 0, i1120, 'cardPopup')
  request.r(i1121[57], i1121[58], 0, i1120, 'quest')
  request.r(i1121[59], i1121[60], 0, i1120, 'confetti')
  request.r(i1121[61], i1121[62], 0, i1120, 'hand')
  request.r(i1121[63], i1121[64], 0, i1120, 'wallOffer')
  request.r(i1121[65], i1121[66], 0, i1120, 'canvasRect')
  request.r(i1121[67], i1121[68], 0, i1120, 'tutorialCaption')
  request.r(i1121[69], i1121[70], 0, i1120, 'instruction')
  request.r(i1121[71], i1121[72], 0, i1120, 'view')
  request.r(i1121[73], i1121[74], 0, i1120, 'joystick')
  var i1145 = i1121[75]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 1) {
    i1144.push( i1145[i + 0] );
  }
  i1120.hints = i1144
  i1120.crystalRange = i1121[76]
  return i1120
}

Deserializers["V01HuntHUD+CrystalPopup"] = function (request, data, root) {
  var i1154 = root || request.c( 'V01HuntHUD+CrystalPopup' )
  var i1155 = data
  request.r(i1155[0], i1155[1], 0, i1154, 'label')
  request.r(i1155[2], i1155[3], 0, i1154, 'icon')
  return i1154
}

Deserializers["V01HuntWorld"] = function (request, data, root) {
  var i1156 = root || request.c( 'V01HuntWorld' )
  var i1157 = data
  var i1159 = i1157[0]
  var i1158 = []
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.push( request.d('V01HuntWorld+Zone', i1159[i + 0]) );
  }
  i1156.zones = i1158
  var i1161 = i1157[1]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( request.d('V01HuntWorld+Bot', i1161[i + 0]) );
  }
  i1156.bots = i1160
  var i1163 = i1157[2]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 2) {
  request.r(i1163[i + 0], i1163[i + 1], 2, i1162, '')
  }
  i1156.signs = i1162
  var i1165 = i1157[3]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 2) {
  request.r(i1165[i + 0], i1165[i + 1], 2, i1164, '')
  }
  i1156.stage = i1164
  var i1167 = i1157[4]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 2) {
  request.r(i1167[i + 0], i1167[i + 1], 2, i1166, '')
  }
  i1156.lava = i1166
  request.r(i1157[5], i1157[6], 0, i1156, 'finish')
  request.r(i1157[7], i1157[8], 0, i1156, 'course')
  request.r(i1157[9], i1157[10], 0, i1156, 'speed')
  request.r(i1157[11], i1157[12], 0, i1156, 'bonus')
  request.r(i1157[13], i1157[14], 0, i1156, 'checkpoint')
  request.r(i1157[15], i1157[16], 0, i1156, 'wall')
  request.r(i1157[17], i1157[18], 0, i1156, 'warning')
  var i1169 = i1157[19]
  var i1168 = []
  for(var i = 0; i < i1169.length; i += 2) {
  request.r(i1169[i + 0], i1169[i + 1], 2, i1168, '')
  }
  i1156.monsterMusic = i1168
  i1156.inParkour = !!i1157[20]
  return i1156
}

Deserializers["V01HuntWorld+Zone"] = function (request, data, root) {
  var i1172 = root || request.c( 'V01HuntWorld+Zone' )
  var i1173 = data
  var i1175 = i1173[0]
  var i1174 = []
  for(var i = 0; i < i1175.length; i += 2) {
  request.r(i1175[i + 0], i1175[i + 1], 2, i1174, '')
  }
  i1172.crystals = i1174
  i1172.value = i1173[1]
  request.r(i1173[2], i1173[3], 0, i1172, 'monster')
  i1172.contactRadius = i1173[4]
  i1172.cameraRadius = i1173[5]
  return i1172
}

Deserializers["V01HuntWorld+Bot"] = function (request, data, root) {
  var i1178 = root || request.c( 'V01HuntWorld+Bot' )
  var i1179 = data
  request.r(i1179[0], i1179[1], 0, i1178, 'body')
  i1178.zone = i1179[2]
  request.r(i1179[3], i1179[4], 0, i1178, 'animator')
  var i1181 = i1179[5]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 2) {
  request.r(i1181[i + 0], i1181[i + 1], 2, i1180, '')
  }
  i1178.voices = i1180
  request.r(i1179[6], i1179[7], 0, i1178, 'notes')
  request.r(i1179[8], i1179[9], 0, i1178, 'movement')
  request.r(i1179[10], i1179[11], 0, i1178, 'deathBurst')
  return i1178
}

Deserializers["V01LunaController"] = function (request, data, root) {
  var i1184 = root || request.c( 'V01LunaController' )
  var i1185 = data
  i1184.TargetCoin = i1185[0]
  i1184.StartCoin = i1185[1]
  i1184.FakeClick = !!i1185[2]
  i1184.LimitCoin = i1185[3]
  i1184.LimitTimePlay = !!i1185[4]
  i1184.TimePlay = i1185[5]
  i1184.LimitTryAgain = i1185[6]
  i1184.Card1Sprunki = i1185[7]
  i1184.Card1Coin = i1185[8]
  i1184.Card1Speed = i1185[9]
  i1184.Card1Price = i1185[10]
  i1184.Card2Sprunki = i1185[11]
  i1184.Card2Coin = i1185[12]
  i1184.Card2Speed = i1185[13]
  i1184.Card2Price = i1185[14]
  i1184.Card3Sprunki = i1185[15]
  i1184.Card3Coin = i1185[16]
  i1184.Card3Speed = i1185[17]
  i1184.Card3Price = i1185[18]
  i1184.Card4Sprunki = i1185[19]
  i1184.Card4Coin = i1185[20]
  i1184.Card4Speed = i1185[21]
  i1184.Card4Price = i1185[22]
  request.r(i1185[23], i1185[24], 0, i1184, 'game')
  var i1187 = i1185[25]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 2) {
  request.r(i1187[i + 0], i1187[i + 1], 2, i1186, '')
  }
  i1184.CTA = i1186
  request.r(i1185[26], i1185[27], 0, i1184, 'tryAgain')
  request.r(i1185[28], i1185[29], 0, i1184, 'endCard')
  return i1184
}

Deserializers["V01LayoutController"] = function (request, data, root) {
  var i1190 = root || request.c( 'V01LayoutController' )
  var i1191 = data
  request.r(i1191[0], i1191[1], 0, i1190, 'scaler')
  var i1193 = i1191[2]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 2) {
  request.r(i1193[i + 0], i1193[i + 1], 2, i1192, '')
  }
  i1190.popups = i1192
  request.r(i1191[3], i1191[4], 0, i1190, 'cardPopup')
  return i1190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1197 = data
  i1196.ambientIntensity = i1197[0]
  i1196.reflectionIntensity = i1197[1]
  i1196.ambientMode = i1197[2]
  i1196.ambientLight = new pc.Color(i1197[3], i1197[4], i1197[5], i1197[6])
  i1196.ambientSkyColor = new pc.Color(i1197[7], i1197[8], i1197[9], i1197[10])
  i1196.ambientGroundColor = new pc.Color(i1197[11], i1197[12], i1197[13], i1197[14])
  i1196.ambientEquatorColor = new pc.Color(i1197[15], i1197[16], i1197[17], i1197[18])
  i1196.fogColor = new pc.Color(i1197[19], i1197[20], i1197[21], i1197[22])
  i1196.fogEndDistance = i1197[23]
  i1196.fogStartDistance = i1197[24]
  i1196.fogDensity = i1197[25]
  i1196.fog = !!i1197[26]
  request.r(i1197[27], i1197[28], 0, i1196, 'skybox')
  i1196.fogMode = i1197[29]
  var i1199 = i1197[30]
  var i1198 = []
  for(var i = 0; i < i1199.length; i += 1) {
    i1198.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1199[i + 0]) );
  }
  i1196.lightmaps = i1198
  i1196.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1197[31], i1196.lightProbes)
  i1196.lightmapsMode = i1197[32]
  i1196.mixedBakeMode = i1197[33]
  i1196.environmentLightingMode = i1197[34]
  i1196.ambientProbe = new pc.SphericalHarmonicsL2(i1197[35])
  request.r(i1197[36], i1197[37], 0, i1196, 'customReflection')
  request.r(i1197[38], i1197[39], 0, i1196, 'defaultReflection')
  i1196.defaultReflectionMode = i1197[40]
  i1196.defaultReflectionResolution = i1197[41]
  i1196.sunLightObjectId = i1197[42]
  i1196.pixelLightCount = i1197[43]
  i1196.defaultReflectionHDR = !!i1197[44]
  i1196.hasLightDataAsset = !!i1197[45]
  i1196.hasManualGenerate = !!i1197[46]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1203 = data
  request.r(i1203[0], i1203[1], 0, i1202, 'lightmapColor')
  request.r(i1203[2], i1203[3], 0, i1202, 'lightmapDirection')
  request.r(i1203[4], i1203[5], 0, i1202, 'shadowMask')
  return i1202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1204 = root || new UnityEngine.LightProbes()
  var i1205 = data
  return i1204
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1211 = data
  var i1213 = i1211[0]
  var i1212 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1213[i + 0]));
  }
  i1210.ShaderCompilationErrors = i1212
  i1210.name = i1211[1]
  i1210.guid = i1211[2]
  var i1215 = i1211[3]
  var i1214 = []
  for(var i = 0; i < i1215.length; i += 1) {
    i1214.push( i1215[i + 0] );
  }
  i1210.shaderDefinedKeywords = i1214
  var i1217 = i1211[4]
  var i1216 = []
  for(var i = 0; i < i1217.length; i += 1) {
    i1216.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1217[i + 0]) );
  }
  i1210.passes = i1216
  var i1219 = i1211[5]
  var i1218 = []
  for(var i = 0; i < i1219.length; i += 1) {
    i1218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1219[i + 0]) );
  }
  i1210.usePasses = i1218
  var i1221 = i1211[6]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1221[i + 0]) );
  }
  i1210.defaultParameterValues = i1220
  request.r(i1211[7], i1211[8], 0, i1210, 'unityFallbackShader')
  i1210.readDepth = !!i1211[9]
  i1210.hasDepthOnlyPass = !!i1211[10]
  i1210.isCreatedByShaderGraph = !!i1211[11]
  i1210.disableBatching = !!i1211[12]
  i1210.compiled = !!i1211[13]
  return i1210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1225 = data
  i1224.shaderName = i1225[0]
  i1224.errorMessage = i1225[1]
  return i1224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1228 = root || new pc.UnityShaderPass()
  var i1229 = data
  i1228.id = i1229[0]
  i1228.subShaderIndex = i1229[1]
  i1228.name = i1229[2]
  i1228.passType = i1229[3]
  i1228.grabPassTextureName = i1229[4]
  i1228.usePass = !!i1229[5]
  i1228.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[6], i1228.zTest)
  i1228.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[7], i1228.zWrite)
  i1228.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[8], i1228.culling)
  i1228.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1229[9], i1228.blending)
  i1228.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1229[10], i1228.alphaBlending)
  i1228.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[11], i1228.colorWriteMask)
  i1228.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[12], i1228.offsetUnits)
  i1228.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[13], i1228.offsetFactor)
  i1228.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[14], i1228.stencilRef)
  i1228.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[15], i1228.stencilReadMask)
  i1228.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1229[16], i1228.stencilWriteMask)
  i1228.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1229[17], i1228.stencilOp)
  i1228.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1229[18], i1228.stencilOpFront)
  i1228.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1229[19], i1228.stencilOpBack)
  var i1231 = i1229[20]
  var i1230 = []
  for(var i = 0; i < i1231.length; i += 1) {
    i1230.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1231[i + 0]) );
  }
  i1228.tags = i1230
  var i1233 = i1229[21]
  var i1232 = []
  for(var i = 0; i < i1233.length; i += 1) {
    i1232.push( i1233[i + 0] );
  }
  i1228.passDefinedKeywords = i1232
  var i1235 = i1229[22]
  var i1234 = []
  for(var i = 0; i < i1235.length; i += 1) {
    i1234.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1235[i + 0]) );
  }
  i1228.passDefinedKeywordGroups = i1234
  var i1237 = i1229[23]
  var i1236 = []
  for(var i = 0; i < i1237.length; i += 1) {
    i1236.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1237[i + 0]) );
  }
  i1228.variants = i1236
  var i1239 = i1229[24]
  var i1238 = []
  for(var i = 0; i < i1239.length; i += 1) {
    i1238.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1239[i + 0]) );
  }
  i1228.excludedVariants = i1238
  i1228.hasDepthReader = !!i1229[25]
  return i1228
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1241 = data
  i1240.val = i1241[0]
  i1240.name = i1241[1]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1243 = data
  i1242.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1243[0], i1242.src)
  i1242.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1243[1], i1242.dst)
  i1242.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1243[2], i1242.op)
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1245 = data
  i1244.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1245[0], i1244.pass)
  i1244.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1245[1], i1244.fail)
  i1244.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1245[2], i1244.zFail)
  i1244.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1245[3], i1244.comp)
  return i1244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1249 = data
  i1248.name = i1249[0]
  i1248.value = i1249[1]
  return i1248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1253 = data
  var i1255 = i1253[0]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( i1255[i + 0] );
  }
  i1252.keywords = i1254
  i1252.hasDiscard = !!i1253[1]
  return i1252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1259 = data
  i1258.passId = i1259[0]
  i1258.subShaderIndex = i1259[1]
  var i1261 = i1259[2]
  var i1260 = []
  for(var i = 0; i < i1261.length; i += 1) {
    i1260.push( i1261[i + 0] );
  }
  i1258.keywords = i1260
  i1258.vertexProgram = i1259[3]
  i1258.fragmentProgram = i1259[4]
  i1258.exportedForWebGl2 = !!i1259[5]
  i1258.readDepth = !!i1259[6]
  return i1258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1265 = data
  request.r(i1265[0], i1265[1], 0, i1264, 'shader')
  i1264.pass = i1265[2]
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1269 = data
  i1268.name = i1269[0]
  i1268.type = i1269[1]
  i1268.value = new pc.Vec4( i1269[2], i1269[3], i1269[4], i1269[5] )
  i1268.textureValue = i1269[6]
  i1268.shaderPropertyFlag = i1269[7]
  return i1268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1271 = data
  i1270.name = i1271[0]
  request.r(i1271[1], i1271[2], 0, i1270, 'texture')
  i1270.aabb = i1271[3]
  i1270.vertices = i1271[4]
  i1270.triangles = i1271[5]
  i1270.textureRect = UnityEngine.Rect.MinMaxRect(i1271[6], i1271[7], i1271[8], i1271[9])
  i1270.packedRect = UnityEngine.Rect.MinMaxRect(i1271[10], i1271[11], i1271[12], i1271[13])
  i1270.border = new pc.Vec4( i1271[14], i1271[15], i1271[16], i1271[17] )
  i1270.transparency = i1271[18]
  i1270.bounds = i1271[19]
  i1270.pixelsPerUnit = i1271[20]
  i1270.textureWidth = i1271[21]
  i1270.textureHeight = i1271[22]
  i1270.nativeSize = new pc.Vec2( i1271[23], i1271[24] )
  i1270.pivot = new pc.Vec2( i1271[25], i1271[26] )
  i1270.textureRectOffset = new pc.Vec2( i1271[27], i1271[28] )
  return i1270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1273 = data
  i1272.name = i1273[0]
  return i1272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1275 = data
  i1274.name = i1275[0]
  i1274.wrapMode = i1275[1]
  i1274.isLooping = !!i1275[2]
  i1274.length = i1275[3]
  var i1277 = i1275[4]
  var i1276 = []
  for(var i = 0; i < i1277.length; i += 1) {
    i1276.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1277[i + 0]) );
  }
  i1274.curves = i1276
  var i1279 = i1275[5]
  var i1278 = []
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1279[i + 0]) );
  }
  i1274.events = i1278
  i1274.halfPrecision = !!i1275[6]
  i1274._frameRate = i1275[7]
  i1274.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1275[8], i1274.localBounds)
  i1274.hasMuscleCurves = !!i1275[9]
  var i1281 = i1275[10]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 1) {
    i1280.push( i1281[i + 0] );
  }
  i1274.clipMuscleConstant = i1280
  i1274.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1275[11], i1274.clipBindingConstant)
  return i1274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1284 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1285 = data
  i1284.path = i1285[0]
  i1284.hash = i1285[1]
  i1284.componentType = i1285[2]
  i1284.property = i1285[3]
  i1284.keys = i1285[4]
  var i1287 = i1285[5]
  var i1286 = []
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1287[i + 0]) );
  }
  i1284.objectReferenceKeys = i1286
  return i1284
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1290 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1291 = data
  i1290.time = i1291[0]
  request.r(i1291[1], i1291[2], 0, i1290, 'value')
  return i1290
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1295 = data
  i1294.functionName = i1295[0]
  i1294.floatParameter = i1295[1]
  i1294.intParameter = i1295[2]
  i1294.stringParameter = i1295[3]
  request.r(i1295[4], i1295[5], 0, i1294, 'objectReferenceParameter')
  i1294.time = i1295[6]
  return i1294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1297 = data
  i1296.center = new pc.Vec3( i1297[0], i1297[1], i1297[2] )
  i1296.extends = new pc.Vec3( i1297[3], i1297[4], i1297[5] )
  return i1296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1300 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1301 = data
  var i1303 = i1301[0]
  var i1302 = []
  for(var i = 0; i < i1303.length; i += 1) {
    i1302.push( i1303[i + 0] );
  }
  i1300.genericBindings = i1302
  var i1305 = i1301[1]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( i1305[i + 0] );
  }
  i1300.pptrCurveMapping = i1304
  return i1300
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i1306 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i1307 = data
  i1306.name = i1307[0]
  i1306.blendParameter = i1307[1]
  i1306.blendParameterY = i1307[2]
  i1306.blendType = i1307[3]
  var i1309 = i1307[4]
  var i1308 = []
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i1309[i + 0]) );
  }
  i1306.children = i1308
  i1306.useAutomaticThresholds = !!i1307[5]
  i1306.minThreshold = i1307[6]
  i1306.maxThreshold = i1307[7]
  return i1306
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i1312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i1313 = data
  request.r(i1313[0], i1313[1], 0, i1312, 'motion')
  i1312.threshold = i1313[2]
  i1312.position = new pc.Vec2( i1313[3], i1313[4] )
  i1312.timeScale = i1313[5]
  i1312.cycleOffset = i1313[6]
  i1312.directBlendParameter = i1313[7]
  i1312.mirror = !!i1313[8]
  return i1312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1315 = data
  i1314.name = i1315[0]
  var i1317 = i1315[1]
  var i1316 = []
  for(var i = 0; i < i1317.length; i += 1) {
    i1316.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1317[i + 0]) );
  }
  i1314.layers = i1316
  var i1319 = i1315[2]
  var i1318 = []
  for(var i = 0; i < i1319.length; i += 1) {
    i1318.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1319[i + 0]) );
  }
  i1314.parameters = i1318
  i1314.animationClips = i1315[3]
  i1314.avatarUnsupported = i1315[4]
  return i1314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1323 = data
  i1322.name = i1323[0]
  i1322.defaultWeight = i1323[1]
  i1322.blendingMode = i1323[2]
  i1322.avatarMask = i1323[3]
  i1322.syncedLayerIndex = i1323[4]
  i1322.syncedLayerAffectsTiming = !!i1323[5]
  i1322.syncedLayers = i1323[6]
  i1322.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1323[7], i1322.stateMachine)
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1325 = data
  i1324.id = i1325[0]
  i1324.name = i1325[1]
  i1324.path = i1325[2]
  var i1327 = i1325[3]
  var i1326 = []
  for(var i = 0; i < i1327.length; i += 1) {
    i1326.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1327[i + 0]) );
  }
  i1324.states = i1326
  var i1329 = i1325[4]
  var i1328 = []
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1329[i + 0]) );
  }
  i1324.machines = i1328
  var i1331 = i1325[5]
  var i1330 = []
  for(var i = 0; i < i1331.length; i += 1) {
    i1330.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1331[i + 0]) );
  }
  i1324.entryStateTransitions = i1330
  var i1333 = i1325[6]
  var i1332 = []
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1333[i + 0]) );
  }
  i1324.exitStateTransitions = i1332
  var i1335 = i1325[7]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1335[i + 0]) );
  }
  i1324.anyStateTransitions = i1334
  i1324.defaultStateId = i1325[8]
  return i1324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1339 = data
  i1338.id = i1339[0]
  i1338.name = i1339[1]
  i1338.cycleOffset = i1339[2]
  i1338.cycleOffsetParameter = i1339[3]
  i1338.cycleOffsetParameterActive = !!i1339[4]
  i1338.mirror = !!i1339[5]
  i1338.mirrorParameter = i1339[6]
  i1338.mirrorParameterActive = !!i1339[7]
  i1338.motionId = i1339[8]
  i1338.nameHash = i1339[9]
  i1338.fullPathHash = i1339[10]
  i1338.speed = i1339[11]
  i1338.speedParameter = i1339[12]
  i1338.speedParameterActive = !!i1339[13]
  i1338.tag = i1339[14]
  i1338.tagHash = i1339[15]
  i1338.writeDefaultValues = !!i1339[16]
  var i1341 = i1339[17]
  var i1340 = []
  for(var i = 0; i < i1341.length; i += 2) {
  request.r(i1341[i + 0], i1341[i + 1], 2, i1340, '')
  }
  i1338.behaviours = i1340
  var i1343 = i1339[18]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1343[i + 0]) );
  }
  i1338.transitions = i1342
  return i1338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1348 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1349 = data
  i1348.fullPath = i1349[0]
  i1348.canTransitionToSelf = !!i1349[1]
  i1348.duration = i1349[2]
  i1348.exitTime = i1349[3]
  i1348.hasExitTime = !!i1349[4]
  i1348.hasFixedDuration = !!i1349[5]
  i1348.interruptionSource = i1349[6]
  i1348.offset = i1349[7]
  i1348.orderedInterruption = !!i1349[8]
  i1348.destinationStateId = i1349[9]
  i1348.isExit = !!i1349[10]
  i1348.mute = !!i1349[11]
  i1348.solo = !!i1349[12]
  var i1351 = i1349[13]
  var i1350 = []
  for(var i = 0; i < i1351.length; i += 1) {
    i1350.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1351[i + 0]) );
  }
  i1348.conditions = i1350
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1357 = data
  i1356.destinationStateId = i1357[0]
  i1356.isExit = !!i1357[1]
  i1356.mute = !!i1357[2]
  i1356.solo = !!i1357[3]
  var i1359 = i1357[4]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1359[i + 0]) );
  }
  i1356.conditions = i1358
  return i1356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1363 = data
  i1362.mode = i1363[0]
  i1362.parameter = i1363[1]
  i1362.threshold = i1363[2]
  return i1362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1366 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1367 = data
  i1366.defaultBool = !!i1367[0]
  i1366.defaultFloat = i1367[1]
  i1366.defaultInt = i1367[2]
  i1366.name = i1367[3]
  i1366.nameHash = i1367[4]
  i1366.type = i1367[5]
  return i1366
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i1368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i1369 = data
  i1368.name = i1369[0]
  request.r(i1369[1], i1369[2], 0, i1368, '_runtimeAnimatorController')
  var i1371 = i1369[3]
  var i1370 = []
  for(var i = 0; i < i1371.length; i += 2) {
  request.r(i1371[i + 0], i1371[i + 1], 2, i1370, '')
  }
  i1368._originalAnimationClips = i1370
  var i1373 = i1369[4]
  var i1372 = []
  for(var i = 0; i < i1373.length; i += 2) {
  request.r(i1373[i + 0], i1373[i + 1], 2, i1372, '')
  }
  i1368._overrideAnimationClips = i1372
  var i1375 = i1369[5]
  var i1374 = []
  for(var i = 0; i < i1375.length; i += 2) {
  request.r(i1375[i + 0], i1375[i + 1], 2, i1374, '')
  }
  i1368._animationClips = i1374
  var i1377 = i1369[6]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( request.d('UnityEngine.AnimationClipPair', i1377[i + 0]) );
  }
  i1368._animationClipPairs = i1376
  return i1368
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i1382 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i1383 = data
  request.r(i1383[0], i1383[1], 0, i1382, 'originalClip')
  request.r(i1383[2], i1383[3], 0, i1382, 'overrideClip')
  return i1382
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1384 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1385 = data
  i1384.name = i1385[0]
  i1384.bytes64 = i1385[1]
  i1384.data = i1385[2]
  return i1384
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1386 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1387 = data
  i1386.normalStyle = i1387[0]
  i1386.normalSpacingOffset = i1387[1]
  i1386.boldStyle = i1387[2]
  i1386.boldSpacing = i1387[3]
  i1386.italicStyle = i1387[4]
  i1386.tabSize = i1387[5]
  request.r(i1387[6], i1387[7], 0, i1386, 'atlas')
  i1386.m_SourceFontFileGUID = i1387[8]
  i1386.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1387[9], i1386.m_CreationSettings)
  request.r(i1387[10], i1387[11], 0, i1386, 'm_SourceFontFile')
  i1386.m_SourceFontFilePath = i1387[12]
  i1386.m_AtlasPopulationMode = i1387[13]
  i1386.InternalDynamicOS = !!i1387[14]
  var i1389 = i1387[15]
  var i1388 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1389.length; i += 1) {
    i1388.add(request.d('UnityEngine.TextCore.Glyph', i1389[i + 0]));
  }
  i1386.m_GlyphTable = i1388
  var i1391 = i1387[16]
  var i1390 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1391.length; i += 1) {
    i1390.add(request.d('TMPro.TMP_Character', i1391[i + 0]));
  }
  i1386.m_CharacterTable = i1390
  var i1393 = i1387[17]
  var i1392 = []
  for(var i = 0; i < i1393.length; i += 2) {
  request.r(i1393[i + 0], i1393[i + 1], 2, i1392, '')
  }
  i1386.m_AtlasTextures = i1392
  i1386.m_AtlasTextureIndex = i1387[18]
  i1386.m_IsMultiAtlasTexturesEnabled = !!i1387[19]
  i1386.m_GetFontFeatures = !!i1387[20]
  i1386.m_ClearDynamicDataOnBuild = !!i1387[21]
  i1386.m_AtlasWidth = i1387[22]
  i1386.m_AtlasHeight = i1387[23]
  i1386.m_AtlasPadding = i1387[24]
  i1386.m_AtlasRenderMode = i1387[25]
  var i1395 = i1387[26]
  var i1394 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1395.length; i += 1) {
    i1394.add(request.d('UnityEngine.TextCore.GlyphRect', i1395[i + 0]));
  }
  i1386.m_UsedGlyphRects = i1394
  var i1397 = i1387[27]
  var i1396 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1397.length; i += 1) {
    i1396.add(request.d('UnityEngine.TextCore.GlyphRect', i1397[i + 0]));
  }
  i1386.m_FreeGlyphRects = i1396
  i1386.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1387[28], i1386.m_FontFeatureTable)
  i1386.m_ShouldReimportFontFeatures = !!i1387[29]
  var i1399 = i1387[30]
  var i1398 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1399.length; i += 2) {
  request.r(i1399[i + 0], i1399[i + 1], 1, i1398, '')
  }
  i1386.m_FallbackFontAssetTable = i1398
  var i1401 = i1387[31]
  var i1400 = []
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.push( request.d('TMPro.TMP_FontWeightPair', i1401[i + 0]) );
  }
  i1386.m_FontWeightTable = i1400
  var i1403 = i1387[32]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 1) {
    i1402.push( request.d('TMPro.TMP_FontWeightPair', i1403[i + 0]) );
  }
  i1386.fontWeights = i1402
  i1386.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1387[33], i1386.m_fontInfo)
  var i1405 = i1387[34]
  var i1404 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.add(request.d('TMPro.TMP_Glyph', i1405[i + 0]));
  }
  i1386.m_glyphInfoList = i1404
  i1386.m_KerningTable = request.d('TMPro.KerningTable', i1387[35], i1386.m_KerningTable)
  var i1407 = i1387[36]
  var i1406 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1407.length; i += 2) {
  request.r(i1407[i + 0], i1407[i + 1], 1, i1406, '')
  }
  i1386.fallbackFontAssets = i1406
  i1386.m_Version = i1387[37]
  i1386.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1387[38], i1386.m_FaceInfo)
  request.r(i1387[39], i1387[40], 0, i1386, 'm_Material')
  return i1386
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1408 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1409 = data
  i1408.sourceFontFileName = i1409[0]
  i1408.sourceFontFileGUID = i1409[1]
  i1408.faceIndex = i1409[2]
  i1408.pointSizeSamplingMode = i1409[3]
  i1408.pointSize = i1409[4]
  i1408.padding = i1409[5]
  i1408.paddingMode = i1409[6]
  i1408.packingMode = i1409[7]
  i1408.atlasWidth = i1409[8]
  i1408.atlasHeight = i1409[9]
  i1408.characterSetSelectionMode = i1409[10]
  i1408.characterSequence = i1409[11]
  i1408.referencedFontAssetGUID = i1409[12]
  i1408.referencedTextAssetGUID = i1409[13]
  i1408.fontStyle = i1409[14]
  i1408.fontStyleModifier = i1409[15]
  i1408.renderMode = i1409[16]
  i1408.includeFontFeatures = !!i1409[17]
  return i1408
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1412 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1413 = data
  i1412.m_Index = i1413[0]
  i1412.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1413[1], i1412.m_Metrics)
  i1412.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1413[2], i1412.m_GlyphRect)
  i1412.m_Scale = i1413[3]
  i1412.m_AtlasIndex = i1413[4]
  i1412.m_ClassDefinitionType = i1413[5]
  return i1412
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1414 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1415 = data
  i1414.m_Width = i1415[0]
  i1414.m_Height = i1415[1]
  i1414.m_HorizontalBearingX = i1415[2]
  i1414.m_HorizontalBearingY = i1415[3]
  i1414.m_HorizontalAdvance = i1415[4]
  return i1414
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1416 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1417 = data
  i1416.m_X = i1417[0]
  i1416.m_Y = i1417[1]
  i1416.m_Width = i1417[2]
  i1416.m_Height = i1417[3]
  return i1416
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1420 = root || request.c( 'TMPro.TMP_Character' )
  var i1421 = data
  i1420.m_ElementType = i1421[0]
  i1420.m_Unicode = i1421[1]
  i1420.m_GlyphIndex = i1421[2]
  i1420.m_Scale = i1421[3]
  return i1420
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1426 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1427 = data
  var i1429 = i1427[0]
  var i1428 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1429.length; i += 1) {
    i1428.add(request.d('TMPro.MultipleSubstitutionRecord', i1429[i + 0]));
  }
  i1426.m_MultipleSubstitutionRecords = i1428
  var i1431 = i1427[1]
  var i1430 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1431.length; i += 1) {
    i1430.add(request.d('TMPro.LigatureSubstitutionRecord', i1431[i + 0]));
  }
  i1426.m_LigatureSubstitutionRecords = i1430
  var i1433 = i1427[2]
  var i1432 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1433.length; i += 1) {
    i1432.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1433[i + 0]));
  }
  i1426.m_GlyphPairAdjustmentRecords = i1432
  var i1435 = i1427[3]
  var i1434 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1435.length; i += 1) {
    i1434.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1435[i + 0]));
  }
  i1426.m_MarkToBaseAdjustmentRecords = i1434
  var i1437 = i1427[4]
  var i1436 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1437[i + 0]));
  }
  i1426.m_MarkToMarkAdjustmentRecords = i1436
  return i1426
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1440 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1441 = data
  i1440.m_TargetGlyphID = i1441[0]
  i1440.m_SubstituteGlyphIDs = i1441[1]
  return i1440
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1444 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1445 = data
  i1444.m_ComponentGlyphIDs = i1445[0]
  i1444.m_LigatureGlyphID = i1445[1]
  return i1444
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1448 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1449 = data
  i1448.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1449[0], i1448.m_FirstAdjustmentRecord)
  i1448.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1449[1], i1448.m_SecondAdjustmentRecord)
  i1448.m_FeatureLookupFlags = i1449[2]
  return i1448
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1452 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1453 = data
  i1452.m_BaseGlyphID = i1453[0]
  i1452.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1453[1], i1452.m_BaseGlyphAnchorPoint)
  i1452.m_MarkGlyphID = i1453[2]
  i1452.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1453[3], i1452.m_MarkPositionAdjustment)
  return i1452
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1456 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1457 = data
  i1456.m_BaseMarkGlyphID = i1457[0]
  i1456.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1457[1], i1456.m_BaseMarkGlyphAnchorPoint)
  i1456.m_CombiningMarkGlyphID = i1457[2]
  i1456.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1457[3], i1456.m_CombiningMarkPositionAdjustment)
  return i1456
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1462 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1463 = data
  request.r(i1463[0], i1463[1], 0, i1462, 'regularTypeface')
  request.r(i1463[2], i1463[3], 0, i1462, 'italicTypeface')
  return i1462
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1464 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1465 = data
  i1464.Name = i1465[0]
  i1464.PointSize = i1465[1]
  i1464.Scale = i1465[2]
  i1464.CharacterCount = i1465[3]
  i1464.LineHeight = i1465[4]
  i1464.Baseline = i1465[5]
  i1464.Ascender = i1465[6]
  i1464.CapHeight = i1465[7]
  i1464.Descender = i1465[8]
  i1464.CenterLine = i1465[9]
  i1464.SuperscriptOffset = i1465[10]
  i1464.SubscriptOffset = i1465[11]
  i1464.SubSize = i1465[12]
  i1464.Underline = i1465[13]
  i1464.UnderlineThickness = i1465[14]
  i1464.strikethrough = i1465[15]
  i1464.strikethroughThickness = i1465[16]
  i1464.TabWidth = i1465[17]
  i1464.Padding = i1465[18]
  i1464.AtlasWidth = i1465[19]
  i1464.AtlasHeight = i1465[20]
  return i1464
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1468 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1469 = data
  i1468.id = i1469[0]
  i1468.x = i1469[1]
  i1468.y = i1469[2]
  i1468.width = i1469[3]
  i1468.height = i1469[4]
  i1468.xOffset = i1469[5]
  i1468.yOffset = i1469[6]
  i1468.xAdvance = i1469[7]
  i1468.scale = i1469[8]
  return i1468
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1470 = root || request.c( 'TMPro.KerningTable' )
  var i1471 = data
  var i1473 = i1471[0]
  var i1472 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1473.length; i += 1) {
    i1472.add(request.d('TMPro.KerningPair', i1473[i + 0]));
  }
  i1470.kerningPairs = i1472
  return i1470
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1476 = root || request.c( 'TMPro.KerningPair' )
  var i1477 = data
  i1476.xOffset = i1477[0]
  i1476.m_FirstGlyph = i1477[1]
  i1476.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1477[2], i1476.m_FirstGlyphAdjustments)
  i1476.m_SecondGlyph = i1477[3]
  i1476.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1477[4], i1476.m_SecondGlyphAdjustments)
  i1476.m_IgnoreSpacingAdjustments = !!i1477[5]
  return i1476
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1478 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1479 = data
  i1478.m_FaceIndex = i1479[0]
  i1478.m_FamilyName = i1479[1]
  i1478.m_StyleName = i1479[2]
  i1478.m_PointSize = i1479[3]
  i1478.m_Scale = i1479[4]
  i1478.m_UnitsPerEM = i1479[5]
  i1478.m_LineHeight = i1479[6]
  i1478.m_AscentLine = i1479[7]
  i1478.m_CapLine = i1479[8]
  i1478.m_MeanLine = i1479[9]
  i1478.m_Baseline = i1479[10]
  i1478.m_DescentLine = i1479[11]
  i1478.m_SuperscriptOffset = i1479[12]
  i1478.m_SuperscriptSize = i1479[13]
  i1478.m_SubscriptOffset = i1479[14]
  i1478.m_SubscriptSize = i1479[15]
  i1478.m_UnderlineOffset = i1479[16]
  i1478.m_UnderlineThickness = i1479[17]
  i1478.m_StrikethroughOffset = i1479[18]
  i1478.m_StrikethroughThickness = i1479[19]
  i1478.m_TabWidth = i1479[20]
  return i1478
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1480 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1481 = data
  request.r(i1481[0], i1481[1], 0, i1480, 'spriteSheet')
  var i1483 = i1481[2]
  var i1482 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1483.length; i += 1) {
    i1482.add(request.d('TMPro.TMP_Sprite', i1483[i + 0]));
  }
  i1480.spriteInfoList = i1482
  var i1485 = i1481[3]
  var i1484 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1485.length; i += 2) {
  request.r(i1485[i + 0], i1485[i + 1], 1, i1484, '')
  }
  i1480.fallbackSpriteAssets = i1484
  var i1487 = i1481[4]
  var i1486 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.add(request.d('TMPro.TMP_SpriteCharacter', i1487[i + 0]));
  }
  i1480.m_SpriteCharacterTable = i1486
  var i1489 = i1481[5]
  var i1488 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1489.length; i += 1) {
    i1488.add(request.d('TMPro.TMP_SpriteGlyph', i1489[i + 0]));
  }
  i1480.m_GlyphTable = i1488
  i1480.m_Version = i1481[6]
  i1480.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1481[7], i1480.m_FaceInfo)
  request.r(i1481[8], i1481[9], 0, i1480, 'm_Material')
  return i1480
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1492 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1493 = data
  i1492.name = i1493[0]
  i1492.hashCode = i1493[1]
  i1492.unicode = i1493[2]
  i1492.pivot = new pc.Vec2( i1493[3], i1493[4] )
  request.r(i1493[5], i1493[6], 0, i1492, 'sprite')
  i1492.id = i1493[7]
  i1492.x = i1493[8]
  i1492.y = i1493[9]
  i1492.width = i1493[10]
  i1492.height = i1493[11]
  i1492.xOffset = i1493[12]
  i1492.yOffset = i1493[13]
  i1492.xAdvance = i1493[14]
  i1492.scale = i1493[15]
  return i1492
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1498 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1499 = data
  i1498.m_Name = i1499[0]
  i1498.m_ElementType = i1499[1]
  i1498.m_Unicode = i1499[2]
  i1498.m_GlyphIndex = i1499[3]
  i1498.m_Scale = i1499[4]
  return i1498
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1502 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1503 = data
  request.r(i1503[0], i1503[1], 0, i1502, 'sprite')
  i1502.m_Index = i1503[2]
  i1502.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1503[3], i1502.m_Metrics)
  i1502.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1503[4], i1502.m_GlyphRect)
  i1502.m_Scale = i1503[5]
  i1502.m_AtlasIndex = i1503[6]
  i1502.m_ClassDefinitionType = i1503[7]
  return i1502
}

Deserializers["MCGH.Imported.SprunkiStoreConfigs"] = function (request, data, root) {
  var i1504 = root || request.c( 'MCGH.Imported.SprunkiStoreConfigs' )
  var i1505 = data
  var i1507 = i1505[0]
  var i1506 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.SprunkiStoreConfig')))
  for(var i = 0; i < i1507.length; i += 1) {
    i1506.add(request.d('MCGH.Imported.SprunkiStoreConfig', i1507[i + 0]));
  }
  i1504.Sprunki = i1506
  return i1504
}

Deserializers["MCGH.Imported.SprunkiStoreConfig"] = function (request, data, root) {
  var i1510 = root || request.c( 'MCGH.Imported.SprunkiStoreConfig' )
  var i1511 = data
  i1510.Id = i1511[0]
  i1510.RuLabel = i1511[1]
  i1510.EnLabel = i1511[2]
  i1510.Multiplier = i1511[3]
  i1510.Speed = i1511[4]
  i1510.Price = i1511[5]
  i1510.PriceRuLabel = i1511[6]
  i1510.PriceEnLabel = i1511[7]
  request.r(i1511[8], i1511[9], 0, i1510, 'Morph')
  return i1510
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1512 = root || request.c( 'TMPro.TMP_Settings' )
  var i1513 = data
  i1512.assetVersion = i1513[0]
  i1512.m_TextWrappingMode = i1513[1]
  i1512.m_enableKerning = !!i1513[2]
  var i1515 = i1513[3]
  var i1514 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1515.length; i += 1) {
    i1514.add(i1515[i + 0]);
  }
  i1512.m_ActiveFontFeatures = i1514
  i1512.m_enableExtraPadding = !!i1513[4]
  i1512.m_enableTintAllSprites = !!i1513[5]
  i1512.m_enableParseEscapeCharacters = !!i1513[6]
  i1512.m_EnableRaycastTarget = !!i1513[7]
  i1512.m_GetFontFeaturesAtRuntime = !!i1513[8]
  i1512.m_missingGlyphCharacter = i1513[9]
  i1512.m_ClearDynamicDataOnBuild = !!i1513[10]
  i1512.m_warningsDisabled = !!i1513[11]
  request.r(i1513[12], i1513[13], 0, i1512, 'm_defaultFontAsset')
  i1512.m_defaultFontAssetPath = i1513[14]
  i1512.m_defaultFontSize = i1513[15]
  i1512.m_defaultAutoSizeMinRatio = i1513[16]
  i1512.m_defaultAutoSizeMaxRatio = i1513[17]
  i1512.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1513[18], i1513[19] )
  i1512.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1513[20], i1513[21] )
  i1512.m_autoSizeTextContainer = !!i1513[22]
  i1512.m_IsTextObjectScaleStatic = !!i1513[23]
  var i1517 = i1513[24]
  var i1516 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1517.length; i += 2) {
  request.r(i1517[i + 0], i1517[i + 1], 1, i1516, '')
  }
  i1512.m_fallbackFontAssets = i1516
  i1512.m_matchMaterialPreset = !!i1513[25]
  i1512.m_HideSubTextObjects = !!i1513[26]
  request.r(i1513[27], i1513[28], 0, i1512, 'm_defaultSpriteAsset')
  i1512.m_defaultSpriteAssetPath = i1513[29]
  i1512.m_enableEmojiSupport = !!i1513[30]
  i1512.m_MissingCharacterSpriteUnicode = i1513[31]
  var i1519 = i1513[32]
  var i1518 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1519.length; i += 2) {
  request.r(i1519[i + 0], i1519[i + 1], 1, i1518, '')
  }
  i1512.m_EmojiFallbackTextAssets = i1518
  i1512.m_defaultColorGradientPresetsPath = i1513[33]
  request.r(i1513[34], i1513[35], 0, i1512, 'm_defaultStyleSheet')
  i1512.m_StyleSheetsResourcePath = i1513[36]
  request.r(i1513[37], i1513[38], 0, i1512, 'm_leadingCharacters')
  request.r(i1513[39], i1513[40], 0, i1512, 'm_followingCharacters')
  i1512.m_UseModernHangulLineBreakingRules = !!i1513[41]
  return i1512
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1522 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1523 = data
  var i1525 = i1523[0]
  var i1524 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1525.length; i += 1) {
    i1524.add(request.d('TMPro.TMP_Style', i1525[i + 0]));
  }
  i1522.m_StyleList = i1524
  return i1522
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1528 = root || request.c( 'TMPro.TMP_Style' )
  var i1529 = data
  i1528.m_Name = i1529[0]
  i1528.m_HashCode = i1529[1]
  i1528.m_OpeningDefinition = i1529[2]
  i1528.m_ClosingDefinition = i1529[3]
  i1528.m_OpeningTagArray = i1529[4]
  i1528.m_ClosingTagArray = i1529[5]
  return i1528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1531 = data
  var i1533 = i1531[0]
  var i1532 = []
  for(var i = 0; i < i1533.length; i += 1) {
    i1532.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1533[i + 0]) );
  }
  i1530.files = i1532
  i1530.componentToPrefabIds = i1531[1]
  return i1530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1537 = data
  i1536.path = i1537[0]
  request.r(i1537[1], i1537[2], 0, i1536, 'unityObject')
  return i1536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1539 = data
  var i1541 = i1539[0]
  var i1540 = []
  for(var i = 0; i < i1541.length; i += 1) {
    i1540.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1541[i + 0]) );
  }
  i1538.scriptsExecutionOrder = i1540
  var i1543 = i1539[1]
  var i1542 = []
  for(var i = 0; i < i1543.length; i += 1) {
    i1542.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1543[i + 0]) );
  }
  i1538.sortingLayers = i1542
  var i1545 = i1539[2]
  var i1544 = []
  for(var i = 0; i < i1545.length; i += 1) {
    i1544.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1545[i + 0]) );
  }
  i1538.cullingLayers = i1544
  i1538.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1539[3], i1538.timeSettings)
  i1538.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1539[4], i1538.physicsSettings)
  i1538.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1539[5], i1538.physics2DSettings)
  i1538.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1539[6], i1538.qualitySettings)
  i1538.enableRealtimeShadows = !!i1539[7]
  i1538.enableAutoInstancing = !!i1539[8]
  i1538.enableStaticBatching = !!i1539[9]
  i1538.enableDynamicBatching = !!i1539[10]
  i1538.usePreservativeDynamicBatching = !!i1539[11]
  i1538.lightmapEncodingQuality = i1539[12]
  i1538.desiredColorSpace = i1539[13]
  var i1547 = i1539[14]
  var i1546 = []
  for(var i = 0; i < i1547.length; i += 1) {
    i1546.push( i1547[i + 0] );
  }
  i1538.allTags = i1546
  return i1538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1551 = data
  i1550.name = i1551[0]
  i1550.value = i1551[1]
  return i1550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1555 = data
  i1554.id = i1555[0]
  i1554.name = i1555[1]
  i1554.value = i1555[2]
  return i1554
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1559 = data
  i1558.id = i1559[0]
  i1558.name = i1559[1]
  return i1558
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1560 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1561 = data
  i1560.fixedDeltaTime = i1561[0]
  i1560.maximumDeltaTime = i1561[1]
  i1560.timeScale = i1561[2]
  i1560.maximumParticleTimestep = i1561[3]
  return i1560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1563 = data
  i1562.gravity = new pc.Vec3( i1563[0], i1563[1], i1563[2] )
  i1562.defaultSolverIterations = i1563[3]
  i1562.bounceThreshold = i1563[4]
  i1562.autoSyncTransforms = !!i1563[5]
  i1562.autoSimulation = !!i1563[6]
  var i1565 = i1563[7]
  var i1564 = []
  for(var i = 0; i < i1565.length; i += 1) {
    i1564.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1565[i + 0]) );
  }
  i1562.collisionMatrix = i1564
  return i1562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1568 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1569 = data
  i1568.enabled = !!i1569[0]
  i1568.layerId = i1569[1]
  i1568.otherLayerId = i1569[2]
  return i1568
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1571 = data
  request.r(i1571[0], i1571[1], 0, i1570, 'material')
  i1570.gravity = new pc.Vec2( i1571[2], i1571[3] )
  i1570.positionIterations = i1571[4]
  i1570.velocityIterations = i1571[5]
  i1570.velocityThreshold = i1571[6]
  i1570.maxLinearCorrection = i1571[7]
  i1570.maxAngularCorrection = i1571[8]
  i1570.maxTranslationSpeed = i1571[9]
  i1570.maxRotationSpeed = i1571[10]
  i1570.baumgarteScale = i1571[11]
  i1570.baumgarteTOIScale = i1571[12]
  i1570.timeToSleep = i1571[13]
  i1570.linearSleepTolerance = i1571[14]
  i1570.angularSleepTolerance = i1571[15]
  i1570.defaultContactOffset = i1571[16]
  i1570.autoSimulation = !!i1571[17]
  i1570.queriesHitTriggers = !!i1571[18]
  i1570.queriesStartInColliders = !!i1571[19]
  i1570.callbacksOnDisable = !!i1571[20]
  i1570.reuseCollisionCallbacks = !!i1571[21]
  i1570.autoSyncTransforms = !!i1571[22]
  var i1573 = i1571[23]
  var i1572 = []
  for(var i = 0; i < i1573.length; i += 1) {
    i1572.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1573[i + 0]) );
  }
  i1570.collisionMatrix = i1572
  return i1570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1577 = data
  i1576.enabled = !!i1577[0]
  i1576.layerId = i1577[1]
  i1576.otherLayerId = i1577[2]
  return i1576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1579 = data
  var i1581 = i1579[0]
  var i1580 = []
  for(var i = 0; i < i1581.length; i += 1) {
    i1580.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1581[i + 0]) );
  }
  i1578.qualityLevels = i1580
  var i1583 = i1579[1]
  var i1582 = []
  for(var i = 0; i < i1583.length; i += 1) {
    i1582.push( i1583[i + 0] );
  }
  i1578.names = i1582
  i1578.shadows = i1579[2]
  i1578.anisotropicFiltering = i1579[3]
  i1578.antiAliasing = i1579[4]
  i1578.lodBias = i1579[5]
  i1578.shadowCascades = i1579[6]
  i1578.shadowDistance = i1579[7]
  i1578.shadowmaskMode = i1579[8]
  i1578.shadowProjection = i1579[9]
  i1578.shadowResolution = i1579[10]
  i1578.softParticles = !!i1579[11]
  i1578.softVegetation = !!i1579[12]
  i1578.activeColorSpace = i1579[13]
  i1578.desiredColorSpace = i1579[14]
  i1578.masterTextureLimit = i1579[15]
  i1578.maxQueuedFrames = i1579[16]
  i1578.particleRaycastBudget = i1579[17]
  i1578.pixelLightCount = i1579[18]
  i1578.realtimeReflectionProbes = !!i1579[19]
  i1578.shadowCascade2Split = i1579[20]
  i1578.shadowCascade4Split = new pc.Vec3( i1579[21], i1579[22], i1579[23] )
  i1578.streamingMipmapsActive = !!i1579[24]
  i1578.vSyncCount = i1579[25]
  i1578.asyncUploadBufferSize = i1579[26]
  i1578.asyncUploadTimeSlice = i1579[27]
  i1578.billboardsFaceCameraPosition = !!i1579[28]
  i1578.shadowNearPlaneOffset = i1579[29]
  i1578.streamingMipmapsMemoryBudget = i1579[30]
  i1578.maximumLODLevel = i1579[31]
  i1578.streamingMipmapsAddAllCameras = !!i1579[32]
  i1578.streamingMipmapsMaxLevelReduction = i1579[33]
  i1578.streamingMipmapsRenderersPerFrame = i1579[34]
  i1578.resolutionScalingFixedDPIFactor = i1579[35]
  i1578.streamingMipmapsMaxFileIORequests = i1579[36]
  i1578.currentQualityLevel = i1579[37]
  return i1578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixer"] = function (request, data, root) {
  var i1586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixer' )
  var i1587 = data
  var i1589 = i1587[0]
  var i1588 = []
  for(var i = 0; i < i1589.length; i += 1) {
    i1588.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup', i1589[i + 0]) );
  }
  i1586.groups = i1588
  var i1591 = i1587[1]
  var i1590 = []
  for(var i = 0; i < i1591.length; i += 1) {
    i1590.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot', i1591[i + 0]) );
  }
  i1586.snapshots = i1590
  return i1586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup"] = function (request, data, root) {
  var i1594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup' )
  var i1595 = data
  i1594.id = i1595[0]
  i1594.childGroupIds = i1595[1]
  i1594.name = i1595[2]
  return i1594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot"] = function (request, data, root) {
  var i1598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot' )
  var i1599 = data
  i1598.id = i1599[0]
  var i1601 = i1599[1]
  var i1600 = []
  for(var i = 0; i < i1601.length; i += 1) {
    i1600.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter', i1601[i + 0]) );
  }
  i1598.parameters = i1600
  return i1598
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter"] = function (request, data, root) {
  var i1604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter' )
  var i1605 = data
  i1604.name = i1605[0]
  i1604.value = i1605[1]
  return i1604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1606 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1607 = data
  i1606.name = i1607[0]
  var i1609 = i1607[1]
  var i1608 = []
  for(var i = 0; i < i1609.length; i += 1) {
    i1608.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1609[i + 0]) );
  }
  i1606.tos = i1608
  var i1611 = i1607[2]
  var i1610 = []
  for(var i = 0; i < i1611.length; i += 1) {
    i1610.push( i1611[i + 0] );
  }
  i1606.constant = i1610
  i1606.isValid = !!i1607[3]
  i1606.isHuman = !!i1607[4]
  i1606.hasRootMotion = !!i1607[5]
  return i1606
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1615 = data
  i1614.hash = i1615[0]
  i1614.path = i1615[1]
  return i1614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1619 = data
  i1618.weight = i1619[0]
  i1618.vertices = i1619[1]
  i1618.normals = i1619[2]
  i1618.tangents = i1619[3]
  return i1618
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1620 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1621 = data
  request.r(i1621[0], i1621[1], 0, i1620, 'm_ObjectArgument')
  i1620.m_ObjectArgumentAssemblyTypeName = i1621[2]
  i1620.m_IntArgument = i1621[3]
  i1620.m_FloatArgument = i1621[4]
  i1620.m_StringArgument = i1621[5]
  i1620.m_BoolArgument = !!i1621[6]
  return i1620
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1622 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1623 = data
  i1622.m_GlyphIndex = i1623[0]
  i1622.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1623[1], i1622.m_GlyphValueRecord)
  return i1622
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1624 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1625 = data
  i1624.m_XCoordinate = i1625[0]
  i1624.m_YCoordinate = i1625[1]
  return i1624
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1626 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1627 = data
  i1626.m_XPositionAdjustment = i1627[0]
  i1626.m_YPositionAdjustment = i1627[1]
  return i1626
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1628 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1629 = data
  i1628.xPlacement = i1629[0]
  i1628.yPlacement = i1629[1]
  i1628.xAdvance = i1629[2]
  i1628.yAdvance = i1629[3]
  return i1628
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1630 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1631 = data
  i1630.m_XPlacement = i1631[0]
  i1630.m_YPlacement = i1631[1]
  i1630.m_XAdvance = i1631[2]
  i1630.m_YAdvance = i1631[3]
  return i1630
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.LineRenderer":{"textureMode":0,"alignment":1,"widthCurve":2,"colorGradient":3,"positions":4,"positionCount":5,"widthMultiplier":6,"startWidth":7,"endWidth":8,"numCornerVertices":9,"numCapVertices":10,"useWorldSpace":11,"loop":12,"startColor":13,"endColor":17,"generateLightingData":21,"enabled":22,"sharedMaterial":23,"sharedMaterials":25,"receiveShadows":26,"shadowCastingMode":27,"sortingLayerID":28,"sortingOrder":29,"lightmapIndex":30,"lightmapSceneIndex":31,"lightmapScaleOffset":32,"lightProbeUsage":36,"reflectionProbeUsage":37},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixer":{"groups":0,"snapshots":1},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup":{"id":0,"childGroupIds":1,"name":2},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot":{"id":0,"parameters":1},"Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"61":[62],"63":[62],"64":[62],"65":[62],"66":[62],"67":[62],"68":[8],"69":[48],"70":[71],"72":[71],"73":[71],"74":[71],"75":[71],"76":[71],"77":[78],"79":[78],"80":[78],"81":[78],"82":[78],"83":[78],"84":[78],"85":[78],"86":[78],"87":[78],"88":[78],"89":[78],"90":[78],"91":[48],"92":[16],"93":[94],"95":[94],"21":[20],"96":[20],"97":[25,20],"98":[16],"99":[25,20],"100":[20],"101":[20],"102":[16,20],"26":[20,25],"103":[104],"105":[104],"106":[104],"107":[20],"108":[20],"24":[21],"35":[25,20],"109":[20],"23":[21],"110":[20],"50":[20],"111":[20],"112":[20],"113":[20],"114":[20],"115":[20],"116":[20],"117":[20],"34":[25,20],"118":[20],"119":[20],"120":[20],"121":[20],"122":[25,20],"123":[20],"124":[29],"125":[29],"30":[29],"126":[29],"127":[48],"128":[48]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.AudioSource","UnityEditor.Audio.AudioMixerGroupController","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.AnimatorOverrideController","UnityEngine.AudioClip","UnityEngine.MonoBehaviour","MCGH.Imported.SprunkiCharacterView","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.LineRenderer","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Light","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.UI.RawImage","UnityEngine.UI.Image","V01GameplayPointer","V01GameController","UnityEngine.UI.Shadow","UnityEngine.UI.Button","V01HuntUIEffect","V01HuntHUD","V01CardPopup","V01QuestIntro","V01Confetti","UnityEngine.CapsuleCollider","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.UI.GridLayoutGroup","UnityEngine.GameObject","V01HuntWorld","MCGH.Imported.SprunkiStoreConfigs","V01LunaController","V01LayoutController","UnityEditor.Animations.BlendTree","UnityEngine.AnimationClip","TMPro.TMP_Settings","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.Rigidbody","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "MCGH_V01";

Deserializers.lunaInitializationTime = "12/29/2026 10:01:32";

Deserializers.lunaDaysRunning = "1.0";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_TamNTM_MCGH_V04_NgocNDL";

Deserializers.lunaAppID = "0";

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

Deserializers.runtimeAnalysisExcludedMethodsCount = "4295";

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

Deserializers.buildID = "2a87df84-4bc6-4b8b-aba1-93b27b176e76";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

