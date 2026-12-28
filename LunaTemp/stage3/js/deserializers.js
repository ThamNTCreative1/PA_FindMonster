var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i3630 = root || request.c( 'UnityEngine.JointSpring' )
  var i3631 = data
  i3630.spring = i3631[0]
  i3630.damper = i3631[1]
  i3630.targetPosition = i3631[2]
  return i3630
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i3632 = root || request.c( 'UnityEngine.JointMotor' )
  var i3633 = data
  i3632.m_TargetVelocity = i3633[0]
  i3632.m_Force = i3633[1]
  i3632.m_FreeSpin = i3633[2]
  return i3632
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i3634 = root || request.c( 'UnityEngine.JointLimits' )
  var i3635 = data
  i3634.m_Min = i3635[0]
  i3634.m_Max = i3635[1]
  i3634.m_Bounciness = i3635[2]
  i3634.m_BounceMinVelocity = i3635[3]
  i3634.m_ContactDistance = i3635[4]
  i3634.minBounce = i3635[5]
  i3634.maxBounce = i3635[6]
  return i3634
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i3636 = root || request.c( 'UnityEngine.JointDrive' )
  var i3637 = data
  i3636.m_PositionSpring = i3637[0]
  i3636.m_PositionDamper = i3637[1]
  i3636.m_MaximumForce = i3637[2]
  i3636.m_UseAcceleration = i3637[3]
  return i3636
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i3638 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i3639 = data
  i3638.m_Spring = i3639[0]
  i3638.m_Damper = i3639[1]
  return i3638
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i3640 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i3641 = data
  i3640.m_Limit = i3641[0]
  i3640.m_Bounciness = i3641[1]
  i3640.m_ContactDistance = i3641[2]
  return i3640
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i3642 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i3643 = data
  i3642.m_ExtremumSlip = i3643[0]
  i3642.m_ExtremumValue = i3643[1]
  i3642.m_AsymptoteSlip = i3643[2]
  i3642.m_AsymptoteValue = i3643[3]
  i3642.m_Stiffness = i3643[4]
  return i3642
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i3644 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i3645 = data
  i3644.m_LowerAngle = i3645[0]
  i3644.m_UpperAngle = i3645[1]
  return i3644
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i3646 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i3647 = data
  i3646.m_MotorSpeed = i3647[0]
  i3646.m_MaximumMotorTorque = i3647[1]
  return i3646
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i3648 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i3649 = data
  i3648.m_DampingRatio = i3649[0]
  i3648.m_Frequency = i3649[1]
  i3648.m_Angle = i3649[2]
  return i3648
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i3650 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i3651 = data
  i3650.m_LowerTranslation = i3651[0]
  i3650.m_UpperTranslation = i3651[1]
  return i3650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i3652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i3653 = data
  i3652.name = i3653[0]
  i3652.width = i3653[1]
  i3652.height = i3653[2]
  i3652.mipmapCount = i3653[3]
  i3652.anisoLevel = i3653[4]
  i3652.filterMode = i3653[5]
  i3652.hdr = !!i3653[6]
  i3652.format = i3653[7]
  i3652.wrapMode = i3653[8]
  i3652.alphaIsTransparency = !!i3653[9]
  i3652.alphaSource = i3653[10]
  i3652.graphicsFormat = i3653[11]
  i3652.sRGBTexture = !!i3653[12]
  i3652.desiredColorSpace = i3653[13]
  i3652.wrapU = i3653[14]
  i3652.wrapV = i3653[15]
  return i3652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i3654 = root || new pc.UnityMaterial()
  var i3655 = data
  i3654.name = i3655[0]
  request.r(i3655[1], i3655[2], 0, i3654, 'shader')
  i3654.renderQueue = i3655[3]
  i3654.enableInstancing = !!i3655[4]
  var i3657 = i3655[5]
  var i3656 = []
  for(var i = 0; i < i3657.length; i += 1) {
    i3656.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i3657[i + 0]) );
  }
  i3654.floatParameters = i3656
  var i3659 = i3655[6]
  var i3658 = []
  for(var i = 0; i < i3659.length; i += 1) {
    i3658.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i3659[i + 0]) );
  }
  i3654.colorParameters = i3658
  var i3661 = i3655[7]
  var i3660 = []
  for(var i = 0; i < i3661.length; i += 1) {
    i3660.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i3661[i + 0]) );
  }
  i3654.vectorParameters = i3660
  var i3663 = i3655[8]
  var i3662 = []
  for(var i = 0; i < i3663.length; i += 1) {
    i3662.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i3663[i + 0]) );
  }
  i3654.textureParameters = i3662
  var i3665 = i3655[9]
  var i3664 = []
  for(var i = 0; i < i3665.length; i += 1) {
    i3664.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i3665[i + 0]) );
  }
  i3654.materialFlags = i3664
  return i3654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i3668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i3669 = data
  i3668.name = i3669[0]
  i3668.value = i3669[1]
  return i3668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i3672 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i3673 = data
  i3672.name = i3673[0]
  i3672.value = new pc.Color(i3673[1], i3673[2], i3673[3], i3673[4])
  return i3672
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i3676 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i3677 = data
  i3676.name = i3677[0]
  i3676.value = new pc.Vec4( i3677[1], i3677[2], i3677[3], i3677[4] )
  return i3676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i3680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i3681 = data
  i3680.name = i3681[0]
  request.r(i3681[1], i3681[2], 0, i3680, 'value')
  return i3680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i3684 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i3685 = data
  i3684.name = i3685[0]
  i3684.enabled = !!i3685[1]
  return i3684
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i3686 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i3687 = data
  i3686.name = i3687[0]
  i3686.halfPrecision = !!i3687[1]
  i3686.useSimplification = !!i3687[2]
  i3686.useUInt32IndexFormat = !!i3687[3]
  i3686.vertexCount = i3687[4]
  i3686.aabb = i3687[5]
  var i3689 = i3687[6]
  var i3688 = []
  for(var i = 0; i < i3689.length; i += 1) {
    i3688.push( !!i3689[i + 0] );
  }
  i3686.streams = i3688
  i3686.vertices = i3687[7]
  var i3691 = i3687[8]
  var i3690 = []
  for(var i = 0; i < i3691.length; i += 1) {
    i3690.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i3691[i + 0]) );
  }
  i3686.subMeshes = i3690
  var i3693 = i3687[9]
  var i3692 = []
  for(var i = 0; i < i3693.length; i += 16) {
    i3692.push( new pc.Mat4().setData(i3693[i + 0], i3693[i + 1], i3693[i + 2], i3693[i + 3],  i3693[i + 4], i3693[i + 5], i3693[i + 6], i3693[i + 7],  i3693[i + 8], i3693[i + 9], i3693[i + 10], i3693[i + 11],  i3693[i + 12], i3693[i + 13], i3693[i + 14], i3693[i + 15]) );
  }
  i3686.bindposes = i3692
  var i3695 = i3687[10]
  var i3694 = []
  for(var i = 0; i < i3695.length; i += 1) {
    i3694.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i3695[i + 0]) );
  }
  i3686.blendShapes = i3694
  return i3686
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i3700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i3701 = data
  i3700.triangles = i3701[0]
  return i3700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i3706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i3707 = data
  i3706.name = i3707[0]
  var i3709 = i3707[1]
  var i3708 = []
  for(var i = 0; i < i3709.length; i += 1) {
    i3708.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i3709[i + 0]) );
  }
  i3706.frames = i3708
  return i3706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i3710 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i3711 = data
  i3710.position = new pc.Vec3( i3711[0], i3711[1], i3711[2] )
  i3710.scale = new pc.Vec3( i3711[3], i3711[4], i3711[5] )
  i3710.rotation = new pc.Quat(i3711[6], i3711[7], i3711[8], i3711[9])
  return i3710
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i3712 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i3713 = data
  request.r(i3713[0], i3713[1], 0, i3712, 'sharedMesh')
  return i3712
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i3714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i3715 = data
  request.r(i3715[0], i3715[1], 0, i3714, 'additionalVertexStreams')
  i3714.enabled = !!i3715[2]
  request.r(i3715[3], i3715[4], 0, i3714, 'sharedMaterial')
  var i3717 = i3715[5]
  var i3716 = []
  for(var i = 0; i < i3717.length; i += 2) {
  request.r(i3717[i + 0], i3717[i + 1], 2, i3716, '')
  }
  i3714.sharedMaterials = i3716
  i3714.receiveShadows = !!i3715[6]
  i3714.shadowCastingMode = i3715[7]
  i3714.sortingLayerID = i3715[8]
  i3714.sortingOrder = i3715[9]
  i3714.lightmapIndex = i3715[10]
  i3714.lightmapSceneIndex = i3715[11]
  i3714.lightmapScaleOffset = new pc.Vec4( i3715[12], i3715[13], i3715[14], i3715[15] )
  i3714.lightProbeUsage = i3715[16]
  i3714.reflectionProbeUsage = i3715[17]
  return i3714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i3720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i3721 = data
  i3720.name = i3721[0]
  i3720.tagId = i3721[1]
  i3720.enabled = !!i3721[2]
  i3720.isStatic = !!i3721[3]
  i3720.layer = i3721[4]
  return i3720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i3722 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i3723 = data
  request.r(i3723[0], i3723[1], 0, i3722, 'sharedMesh')
  i3722.convex = !!i3723[2]
  i3722.enabled = !!i3723[3]
  i3722.isTrigger = !!i3723[4]
  request.r(i3723[5], i3723[6], 0, i3722, 'material')
  return i3722
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i3724 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i3725 = data
  i3724.center = new pc.Vec3( i3725[0], i3725[1], i3725[2] )
  i3724.size = new pc.Vec3( i3725[3], i3725[4], i3725[5] )
  i3724.enabled = !!i3725[6]
  i3724.isTrigger = !!i3725[7]
  request.r(i3725[8], i3725[9], 0, i3724, 'material')
  return i3724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i3726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i3727 = data
  i3726.center = new pc.Vec3( i3727[0], i3727[1], i3727[2] )
  i3726.radius = i3727[3]
  i3726.height = i3727[4]
  i3726.direction = i3727[5]
  i3726.enabled = !!i3727[6]
  i3726.isTrigger = !!i3727[7]
  request.r(i3727[8], i3727[9], 0, i3726, 'material')
  return i3726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SphereCollider"] = function (request, data, root) {
  var i3728 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SphereCollider' )
  var i3729 = data
  i3728.center = new pc.Vec3( i3729[0], i3729[1], i3729[2] )
  i3728.radius = i3729[3]
  i3728.enabled = !!i3729[4]
  i3728.isTrigger = !!i3729[5]
  request.r(i3729[6], i3729[7], 0, i3728, 'material')
  return i3728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i3730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i3731 = data
  i3730.mass = i3731[0]
  i3730.drag = i3731[1]
  i3730.angularDrag = i3731[2]
  i3730.useGravity = !!i3731[3]
  i3730.isKinematic = !!i3731[4]
  i3730.constraints = i3731[5]
  i3730.maxAngularVelocity = i3731[6]
  i3730.collisionDetectionMode = i3731[7]
  i3730.interpolation = i3731[8]
  return i3730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i3732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i3733 = data
  i3732.name = i3733[0]
  i3732.atlasId = i3733[1]
  i3732.mipmapCount = i3733[2]
  i3732.hdr = !!i3733[3]
  i3732.size = i3733[4]
  i3732.anisoLevel = i3733[5]
  i3732.filterMode = i3733[6]
  var i3735 = i3733[7]
  var i3734 = []
  for(var i = 0; i < i3735.length; i += 4) {
    i3734.push( UnityEngine.Rect.MinMaxRect(i3735[i + 0], i3735[i + 1], i3735[i + 2], i3735[i + 3]) );
  }
  i3732.rects = i3734
  i3732.wrapU = i3733[8]
  i3732.wrapV = i3733[9]
  return i3732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i3738 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i3739 = data
  i3738.name = i3739[0]
  i3738.index = i3739[1]
  i3738.startup = !!i3739[2]
  return i3738
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i3740 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i3741 = data
  request.r(i3741[0], i3741[1], 0, i3740, 'm_FirstSelected')
  i3740.m_sendNavigationEvents = !!i3741[2]
  i3740.m_DragThreshold = i3741[3]
  return i3740
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i3742 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i3743 = data
  i3742.m_HorizontalAxis = i3743[0]
  i3742.m_VerticalAxis = i3743[1]
  i3742.m_SubmitButton = i3743[2]
  i3742.m_CancelButton = i3743[3]
  i3742.m_InputActionsPerSecond = i3743[4]
  i3742.m_RepeatDelay = i3743[5]
  i3742.m_ForceModuleActive = !!i3743[6]
  i3742.m_SendPointerHoverToParent = !!i3743[7]
  return i3742
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i3744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i3745 = data
  i3744.type = i3745[0]
  i3744.color = new pc.Color(i3745[1], i3745[2], i3745[3], i3745[4])
  i3744.cullingMask = i3745[5]
  i3744.intensity = i3745[6]
  i3744.range = i3745[7]
  i3744.spotAngle = i3745[8]
  i3744.shadows = i3745[9]
  i3744.shadowNormalBias = i3745[10]
  i3744.shadowBias = i3745[11]
  i3744.shadowStrength = i3745[12]
  i3744.shadowResolution = i3745[13]
  i3744.lightmapBakeType = i3745[14]
  i3744.renderMode = i3745[15]
  request.r(i3745[16], i3745[17], 0, i3744, 'cookie')
  i3744.cookieSize = i3745[18]
  i3744.shadowNearPlane = i3745[19]
  i3744.occlusionMaskChannel = i3745[20]
  i3744.isBaked = !!i3745[21]
  i3744.mixedLightingMode = i3745[22]
  i3744.enabled = !!i3745[23]
  return i3744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i3746 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i3747 = data
  i3746.pivot = new pc.Vec2( i3747[0], i3747[1] )
  i3746.anchorMin = new pc.Vec2( i3747[2], i3747[3] )
  i3746.anchorMax = new pc.Vec2( i3747[4], i3747[5] )
  i3746.sizeDelta = new pc.Vec2( i3747[6], i3747[7] )
  i3746.anchoredPosition3D = new pc.Vec3( i3747[8], i3747[9], i3747[10] )
  i3746.rotation = new pc.Quat(i3747[11], i3747[12], i3747[13], i3747[14])
  i3746.scale = new pc.Vec3( i3747[15], i3747[16], i3747[17] )
  return i3746
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i3748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i3749 = data
  i3748.planeDistance = i3749[0]
  i3748.referencePixelsPerUnit = i3749[1]
  i3748.isFallbackOverlay = !!i3749[2]
  i3748.renderMode = i3749[3]
  i3748.renderOrder = i3749[4]
  i3748.sortingLayerName = i3749[5]
  i3748.sortingOrder = i3749[6]
  i3748.scaleFactor = i3749[7]
  request.r(i3749[8], i3749[9], 0, i3748, 'worldCamera')
  i3748.overrideSorting = !!i3749[10]
  i3748.pixelPerfect = !!i3749[11]
  i3748.targetDisplay = i3749[12]
  i3748.overridePixelPerfect = !!i3749[13]
  i3748.enabled = !!i3749[14]
  return i3748
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i3750 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i3751 = data
  i3750.m_UiScaleMode = i3751[0]
  i3750.m_ReferencePixelsPerUnit = i3751[1]
  i3750.m_ScaleFactor = i3751[2]
  i3750.m_ReferenceResolution = new pc.Vec2( i3751[3], i3751[4] )
  i3750.m_ScreenMatchMode = i3751[5]
  i3750.m_MatchWidthOrHeight = i3751[6]
  i3750.m_PhysicalUnit = i3751[7]
  i3750.m_FallbackScreenDPI = i3751[8]
  i3750.m_DefaultSpriteDPI = i3751[9]
  i3750.m_DynamicPixelsPerUnit = i3751[10]
  i3750.m_PresetInfoIsWorld = !!i3751[11]
  return i3750
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i3752 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i3753 = data
  i3752.m_IgnoreReversedGraphics = !!i3753[0]
  i3752.m_BlockingObjects = i3753[1]
  i3752.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i3753[2] )
  return i3752
}

Deserializers["Playable.ResponsiveCanvasScaler"] = function (request, data, root) {
  var i3754 = root || request.c( 'Playable.ResponsiveCanvasScaler' )
  var i3755 = data
  i3754._referenceResolution = new pc.Vec2( i3755[0], i3755[1] )
  i3754._portraitMatch = i3755[2]
  i3754._landscapeMatch = i3755[3]
  i3754._squareMatch = i3755[4]
  i3754._portraitAspectThreshold = i3755[5]
  i3754._landscapeAspectThreshold = i3755[6]
  i3754._aspectEpsilon = i3755[7]
  return i3754
}

Deserializers["Joystick"] = function (request, data, root) {
  var i3756 = root || request.c( 'Joystick' )
  var i3757 = data
  request.r(i3757[0], i3757[1], 0, i3756, 'background')
  request.r(i3757[2], i3757[3], 0, i3756, 'joy')
  i3756.deadZone = i3757[4]
  return i3756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i3758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i3759 = data
  i3758.cullTransparentMesh = !!i3759[0]
  return i3758
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i3760 = root || request.c( 'UnityEngine.UI.Image' )
  var i3761 = data
  request.r(i3761[0], i3761[1], 0, i3760, 'm_Sprite')
  i3760.m_Type = i3761[2]
  i3760.m_PreserveAspect = !!i3761[3]
  i3760.m_FillCenter = !!i3761[4]
  i3760.m_FillMethod = i3761[5]
  i3760.m_FillAmount = i3761[6]
  i3760.m_FillClockwise = !!i3761[7]
  i3760.m_FillOrigin = i3761[8]
  i3760.m_UseSpriteMesh = !!i3761[9]
  i3760.m_PixelsPerUnitMultiplier = i3761[10]
  request.r(i3761[11], i3761[12], 0, i3760, 'm_Material')
  i3760.m_Maskable = !!i3761[13]
  i3760.m_Color = new pc.Color(i3761[14], i3761[15], i3761[16], i3761[17])
  i3760.m_RaycastTarget = !!i3761[18]
  i3760.m_RaycastPadding = new pc.Vec4( i3761[19], i3761[20], i3761[21], i3761[22] )
  return i3760
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i3762 = root || request.c( 'JumpButton' )
  var i3763 = data
  request.r(i3763[0], i3763[1], 0, i3762, 'button')
  return i3762
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i3764 = root || request.c( 'UnityEngine.UI.Button' )
  var i3765 = data
  i3764.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i3765[0], i3764.m_OnClick)
  i3764.m_Navigation = request.d('UnityEngine.UI.Navigation', i3765[1], i3764.m_Navigation)
  i3764.m_Transition = i3765[2]
  i3764.m_Colors = request.d('UnityEngine.UI.ColorBlock', i3765[3], i3764.m_Colors)
  i3764.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i3765[4], i3764.m_SpriteState)
  i3764.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i3765[5], i3764.m_AnimationTriggers)
  i3764.m_Interactable = !!i3765[6]
  request.r(i3765[7], i3765[8], 0, i3764, 'm_TargetGraphic')
  return i3764
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i3766 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i3767 = data
  i3766.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3767[0], i3766.m_PersistentCalls)
  return i3766
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i3768 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i3769 = data
  var i3771 = i3769[0]
  var i3770 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i3771.length; i += 1) {
    i3770.add(request.d('UnityEngine.Events.PersistentCall', i3771[i + 0]));
  }
  i3768.m_Calls = i3770
  return i3768
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i3774 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i3775 = data
  request.r(i3775[0], i3775[1], 0, i3774, 'm_Target')
  i3774.m_TargetAssemblyTypeName = i3775[2]
  i3774.m_MethodName = i3775[3]
  i3774.m_Mode = i3775[4]
  i3774.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i3775[5], i3774.m_Arguments)
  i3774.m_CallState = i3775[6]
  return i3774
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i3776 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i3777 = data
  i3776.m_Mode = i3777[0]
  i3776.m_WrapAround = !!i3777[1]
  request.r(i3777[2], i3777[3], 0, i3776, 'm_SelectOnUp')
  request.r(i3777[4], i3777[5], 0, i3776, 'm_SelectOnDown')
  request.r(i3777[6], i3777[7], 0, i3776, 'm_SelectOnLeft')
  request.r(i3777[8], i3777[9], 0, i3776, 'm_SelectOnRight')
  return i3776
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i3778 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i3779 = data
  i3778.m_NormalColor = new pc.Color(i3779[0], i3779[1], i3779[2], i3779[3])
  i3778.m_HighlightedColor = new pc.Color(i3779[4], i3779[5], i3779[6], i3779[7])
  i3778.m_PressedColor = new pc.Color(i3779[8], i3779[9], i3779[10], i3779[11])
  i3778.m_SelectedColor = new pc.Color(i3779[12], i3779[13], i3779[14], i3779[15])
  i3778.m_DisabledColor = new pc.Color(i3779[16], i3779[17], i3779[18], i3779[19])
  i3778.m_ColorMultiplier = i3779[20]
  i3778.m_FadeDuration = i3779[21]
  return i3778
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i3780 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i3781 = data
  request.r(i3781[0], i3781[1], 0, i3780, 'm_HighlightedSprite')
  request.r(i3781[2], i3781[3], 0, i3780, 'm_PressedSprite')
  request.r(i3781[4], i3781[5], 0, i3780, 'm_SelectedSprite')
  request.r(i3781[6], i3781[7], 0, i3780, 'm_DisabledSprite')
  return i3780
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i3782 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i3783 = data
  i3782.m_NormalTrigger = i3783[0]
  i3782.m_HighlightedTrigger = i3783[1]
  i3782.m_PressedTrigger = i3783[2]
  i3782.m_SelectedTrigger = i3783[3]
  i3782.m_DisabledTrigger = i3783[4]
  return i3782
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i3784 = root || request.c( 'UnityEngine.UI.Mask' )
  var i3785 = data
  i3784.m_ShowMaskGraphic = !!i3785[0]
  return i3784
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i3786 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i3787 = data
  i3786.m_hasFontAssetChanged = !!i3787[0]
  request.r(i3787[1], i3787[2], 0, i3786, 'm_baseMaterial')
  i3786.m_maskOffset = new pc.Vec4( i3787[3], i3787[4], i3787[5], i3787[6] )
  i3786.m_text = i3787[7]
  i3786.m_isRightToLeft = !!i3787[8]
  request.r(i3787[9], i3787[10], 0, i3786, 'm_fontAsset')
  request.r(i3787[11], i3787[12], 0, i3786, 'm_sharedMaterial')
  var i3789 = i3787[13]
  var i3788 = []
  for(var i = 0; i < i3789.length; i += 2) {
  request.r(i3789[i + 0], i3789[i + 1], 2, i3788, '')
  }
  i3786.m_fontSharedMaterials = i3788
  request.r(i3787[14], i3787[15], 0, i3786, 'm_fontMaterial')
  var i3791 = i3787[16]
  var i3790 = []
  for(var i = 0; i < i3791.length; i += 2) {
  request.r(i3791[i + 0], i3791[i + 1], 2, i3790, '')
  }
  i3786.m_fontMaterials = i3790
  i3786.m_fontColor32 = UnityEngine.Color32.ConstructColor(i3787[17], i3787[18], i3787[19], i3787[20])
  i3786.m_fontColor = new pc.Color(i3787[21], i3787[22], i3787[23], i3787[24])
  i3786.m_enableVertexGradient = !!i3787[25]
  i3786.m_colorMode = i3787[26]
  i3786.m_fontColorGradient = request.d('TMPro.VertexGradient', i3787[27], i3786.m_fontColorGradient)
  request.r(i3787[28], i3787[29], 0, i3786, 'm_fontColorGradientPreset')
  request.r(i3787[30], i3787[31], 0, i3786, 'm_spriteAsset')
  i3786.m_tintAllSprites = !!i3787[32]
  request.r(i3787[33], i3787[34], 0, i3786, 'm_StyleSheet')
  i3786.m_TextStyleHashCode = i3787[35]
  i3786.m_overrideHtmlColors = !!i3787[36]
  i3786.m_faceColor = UnityEngine.Color32.ConstructColor(i3787[37], i3787[38], i3787[39], i3787[40])
  i3786.m_fontSize = i3787[41]
  i3786.m_fontSizeBase = i3787[42]
  i3786.m_fontWeight = i3787[43]
  i3786.m_enableAutoSizing = !!i3787[44]
  i3786.m_fontSizeMin = i3787[45]
  i3786.m_fontSizeMax = i3787[46]
  i3786.m_fontStyle = i3787[47]
  i3786.m_HorizontalAlignment = i3787[48]
  i3786.m_VerticalAlignment = i3787[49]
  i3786.m_textAlignment = i3787[50]
  i3786.m_characterSpacing = i3787[51]
  i3786.m_wordSpacing = i3787[52]
  i3786.m_lineSpacing = i3787[53]
  i3786.m_lineSpacingMax = i3787[54]
  i3786.m_paragraphSpacing = i3787[55]
  i3786.m_charWidthMaxAdj = i3787[56]
  i3786.m_TextWrappingMode = i3787[57]
  i3786.m_wordWrappingRatios = i3787[58]
  i3786.m_overflowMode = i3787[59]
  request.r(i3787[60], i3787[61], 0, i3786, 'm_linkedTextComponent')
  request.r(i3787[62], i3787[63], 0, i3786, 'parentLinkedComponent')
  i3786.m_enableKerning = !!i3787[64]
  var i3793 = i3787[65]
  var i3792 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3793.length; i += 1) {
    i3792.add(i3793[i + 0]);
  }
  i3786.m_ActiveFontFeatures = i3792
  i3786.m_enableExtraPadding = !!i3787[66]
  i3786.checkPaddingRequired = !!i3787[67]
  i3786.m_isRichText = !!i3787[68]
  i3786.m_parseCtrlCharacters = !!i3787[69]
  i3786.m_isOrthographic = !!i3787[70]
  i3786.m_isCullingEnabled = !!i3787[71]
  i3786.m_horizontalMapping = i3787[72]
  i3786.m_verticalMapping = i3787[73]
  i3786.m_uvLineOffset = i3787[74]
  i3786.m_geometrySortingOrder = i3787[75]
  i3786.m_IsTextObjectScaleStatic = !!i3787[76]
  i3786.m_VertexBufferAutoSizeReduction = !!i3787[77]
  i3786.m_useMaxVisibleDescender = !!i3787[78]
  i3786.m_pageToDisplay = i3787[79]
  i3786.m_margin = new pc.Vec4( i3787[80], i3787[81], i3787[82], i3787[83] )
  i3786.m_isUsingLegacyAnimationComponent = !!i3787[84]
  i3786.m_isVolumetricText = !!i3787[85]
  request.r(i3787[86], i3787[87], 0, i3786, 'm_Material')
  i3786.m_EmojiFallbackSupport = !!i3787[88]
  i3786.m_Maskable = !!i3787[89]
  i3786.m_Color = new pc.Color(i3787[90], i3787[91], i3787[92], i3787[93])
  i3786.m_RaycastTarget = !!i3787[94]
  i3786.m_RaycastPadding = new pc.Vec4( i3787[95], i3787[96], i3787[97], i3787[98] )
  return i3786
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i3794 = root || request.c( 'TMPro.VertexGradient' )
  var i3795 = data
  i3794.topLeft = new pc.Color(i3795[0], i3795[1], i3795[2], i3795[3])
  i3794.topRight = new pc.Color(i3795[4], i3795[5], i3795[6], i3795[7])
  i3794.bottomLeft = new pc.Color(i3795[8], i3795[9], i3795[10], i3795[11])
  i3794.bottomRight = new pc.Color(i3795[12], i3795[13], i3795[14], i3795[15])
  return i3794
}

Deserializers["TutController"] = function (request, data, root) {
  var i3798 = root || request.c( 'TutController' )
  var i3799 = data
  request.r(i3799[0], i3799[1], 0, i3798, 'tutScene')
  request.r(i3799[2], i3799[3], 0, i3798, 'startTut')
  request.r(i3799[4], i3799[5], 0, i3798, 'playTut')
  request.r(i3799[6], i3799[7], 0, i3798, 'farTut')
  request.r(i3799[8], i3799[9], 0, i3798, 'failTut')
  return i3798
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i3800 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i3801 = data
  i3800.targetIsSelf = !!i3801[0]
  request.r(i3801[1], i3801[2], 0, i3800, 'targetGO')
  i3800.tweenTargetIsTargetGO = !!i3801[3]
  i3800.delay = i3801[4]
  i3800.duration = i3801[5]
  i3800.easeType = i3801[6]
  i3800.easeCurve = new pc.AnimationCurve( { keys_flow: i3801[7] } )
  i3800.loopType = i3801[8]
  i3800.loops = i3801[9]
  i3800.id = i3801[10]
  i3800.isRelative = !!i3801[11]
  i3800.isFrom = !!i3801[12]
  i3800.isIndependentUpdate = !!i3801[13]
  i3800.autoKill = !!i3801[14]
  i3800.autoGenerate = !!i3801[15]
  i3800.isActive = !!i3801[16]
  i3800.isValid = !!i3801[17]
  request.r(i3801[18], i3801[19], 0, i3800, 'target')
  i3800.animationType = i3801[20]
  i3800.targetType = i3801[21]
  i3800.forcedTargetType = i3801[22]
  i3800.autoPlay = !!i3801[23]
  i3800.useTargetAsV3 = !!i3801[24]
  i3800.endValueFloat = i3801[25]
  i3800.endValueV3 = new pc.Vec3( i3801[26], i3801[27], i3801[28] )
  i3800.endValueV2 = new pc.Vec2( i3801[29], i3801[30] )
  i3800.endValueColor = new pc.Color(i3801[31], i3801[32], i3801[33], i3801[34])
  i3800.endValueString = i3801[35]
  i3800.endValueRect = UnityEngine.Rect.MinMaxRect(i3801[36], i3801[37], i3801[38], i3801[39])
  request.r(i3801[40], i3801[41], 0, i3800, 'endValueTransform')
  i3800.optionalBool0 = !!i3801[42]
  i3800.optionalBool1 = !!i3801[43]
  i3800.optionalFloat0 = i3801[44]
  i3800.optionalInt0 = i3801[45]
  i3800.optionalRotationMode = i3801[46]
  i3800.optionalScrambleMode = i3801[47]
  i3800.optionalShakeRandomnessMode = i3801[48]
  i3800.optionalString = i3801[49]
  i3800.updateType = i3801[50]
  i3800.isSpeedBased = !!i3801[51]
  i3800.hasOnStart = !!i3801[52]
  i3800.hasOnPlay = !!i3801[53]
  i3800.hasOnUpdate = !!i3801[54]
  i3800.hasOnStepComplete = !!i3801[55]
  i3800.hasOnComplete = !!i3801[56]
  i3800.hasOnTweenCreated = !!i3801[57]
  i3800.hasOnRewind = !!i3801[58]
  i3800.onStart = request.d('UnityEngine.Events.UnityEvent', i3801[59], i3800.onStart)
  i3800.onPlay = request.d('UnityEngine.Events.UnityEvent', i3801[60], i3800.onPlay)
  i3800.onUpdate = request.d('UnityEngine.Events.UnityEvent', i3801[61], i3800.onUpdate)
  i3800.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i3801[62], i3800.onStepComplete)
  i3800.onComplete = request.d('UnityEngine.Events.UnityEvent', i3801[63], i3800.onComplete)
  i3800.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i3801[64], i3800.onTweenCreated)
  i3800.onRewind = request.d('UnityEngine.Events.UnityEvent', i3801[65], i3800.onRewind)
  return i3800
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i3802 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i3803 = data
  i3802.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i3803[0], i3802.m_PersistentCalls)
  return i3802
}

Deserializers["HideOnPointer"] = function (request, data, root) {
  var i3804 = root || request.c( 'HideOnPointer' )
  var i3805 = data
  i3804.OnPointerDownEvent = request.d('System.Action', i3805[0], i3804.OnPointerDownEvent)
  return i3804
}

Deserializers["System.Action"] = function (request, data, root) {
  var i3806 = root || request.c( 'System.Action' )
  var i3807 = data
  return i3806
}

Deserializers["CharacterMotor"] = function (request, data, root) {
  var i3808 = root || request.c( 'CharacterMotor' )
  var i3809 = data
  request.r(i3809[0], i3809[1], 0, i3808, 'characterInput')
  request.r(i3809[2], i3809[3], 0, i3808, 'cameraYawTransform')
  request.r(i3809[4], i3809[5], 0, i3808, '_arrow')
  i3808.moveSpeed = i3809[6]
  i3808.jumpHeight = i3809[7]
  request.r(i3809[8], i3809[9], 0, i3808, 'groundChecker')
  i3808.gravity = i3809[10]
  i3808.enableStepClimb = !!i3809[11]
  i3808.stepLayers = UnityEngine.LayerMask.FromIntegerValue( i3809[12] )
  i3808.maxStepHeight = i3809[13]
  i3808.stepCheckDistance = i3809[14]
  i3808.stepUpSpeed = i3809[15]
  i3808.stepUpAcceleration = i3809[16]
  i3808.minimumStepFacing = i3809[17]
  request.r(i3809[18], i3809[19], 0, i3808, 'controller')
  i3808.autoRun = !!i3809[20]
  return i3808
}

Deserializers["CharacterRotation"] = function (request, data, root) {
  var i3810 = root || request.c( 'CharacterRotation' )
  var i3811 = data
  request.r(i3811[0], i3811[1], 0, i3810, 'motor')
  i3810.rotationSpeed = i3811[2]
  return i3810
}

Deserializers["CharacterAnimation"] = function (request, data, root) {
  var i3812 = root || request.c( 'CharacterAnimation' )
  var i3813 = data
  request.r(i3813[0], i3813[1], 0, i3812, 'animator')
  request.r(i3813[2], i3813[3], 0, i3812, 'motor')
  i3812.speedChangeRate = i3813[4]
  i3812.groundedGraceTime = i3813[5]
  return i3812
}

Deserializers["CharacterCollect"] = function (request, data, root) {
  var i3814 = root || request.c( 'CharacterCollect' )
  var i3815 = data
  request.r(i3815[0], i3815[1], 0, i3814, 'motor')
  request.r(i3815[2], i3815[3], 0, i3814, 'avatar')
  return i3814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i3816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i3817 = data
  request.r(i3817[0], i3817[1], 0, i3816, 'animatorController')
  request.r(i3817[2], i3817[3], 0, i3816, 'avatar')
  i3816.updateMode = i3817[4]
  i3816.hasTransformHierarchy = !!i3817[5]
  i3816.applyRootMotion = !!i3817[6]
  var i3819 = i3817[7]
  var i3818 = []
  for(var i = 0; i < i3819.length; i += 2) {
  request.r(i3819[i + 0], i3819[i + 1], 2, i3818, '')
  }
  i3816.humanBones = i3818
  i3816.enabled = !!i3817[8]
  return i3816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i3822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i3823 = data
  request.r(i3823[0], i3823[1], 0, i3822, 'clip')
  request.r(i3823[2], i3823[3], 0, i3822, 'outputAudioMixerGroup')
  i3822.playOnAwake = !!i3823[4]
  i3822.loop = !!i3823[5]
  i3822.time = i3823[6]
  i3822.volume = i3823[7]
  i3822.pitch = i3823[8]
  i3822.enabled = !!i3823[9]
  return i3822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i3824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i3825 = data
  request.r(i3825[0], i3825[1], 0, i3824, 'sharedMesh')
  var i3827 = i3825[2]
  var i3826 = []
  for(var i = 0; i < i3827.length; i += 2) {
  request.r(i3827[i + 0], i3827[i + 1], 2, i3826, '')
  }
  i3824.bones = i3826
  i3824.updateWhenOffscreen = !!i3825[3]
  i3824.localBounds = i3825[4]
  request.r(i3825[5], i3825[6], 0, i3824, 'rootBone')
  var i3829 = i3825[7]
  var i3828 = []
  for(var i = 0; i < i3829.length; i += 1) {
    i3828.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i3829[i + 0]) );
  }
  i3824.blendShapesWeights = i3828
  i3824.enabled = !!i3825[8]
  request.r(i3825[9], i3825[10], 0, i3824, 'sharedMaterial')
  var i3831 = i3825[11]
  var i3830 = []
  for(var i = 0; i < i3831.length; i += 2) {
  request.r(i3831[i + 0], i3831[i + 1], 2, i3830, '')
  }
  i3824.sharedMaterials = i3830
  i3824.receiveShadows = !!i3825[12]
  i3824.shadowCastingMode = i3825[13]
  i3824.sortingLayerID = i3825[14]
  i3824.sortingOrder = i3825[15]
  i3824.lightmapIndex = i3825[16]
  i3824.lightmapSceneIndex = i3825[17]
  i3824.lightmapScaleOffset = new pc.Vec4( i3825[18], i3825[19], i3825[20], i3825[21] )
  i3824.lightProbeUsage = i3825[22]
  i3824.reflectionProbeUsage = i3825[23]
  return i3824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i3834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i3835 = data
  i3834.weight = i3835[0]
  return i3834
}

Deserializers["GroundChecker"] = function (request, data, root) {
  var i3836 = root || request.c( 'GroundChecker' )
  var i3837 = data
  request.r(i3837[0], i3837[1], 0, i3836, 'groundPoint')
  i3836.checkRadius = i3837[2]
  i3836.groundLayer = UnityEngine.LayerMask.FromIntegerValue( i3837[3] )
  return i3836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i3838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i3839 = data
  i3838.color = new pc.Color(i3839[0], i3839[1], i3839[2], i3839[3])
  request.r(i3839[4], i3839[5], 0, i3838, 'sprite')
  i3838.flipX = !!i3839[6]
  i3838.flipY = !!i3839[7]
  i3838.drawMode = i3839[8]
  i3838.size = new pc.Vec2( i3839[9], i3839[10] )
  i3838.tileMode = i3839[11]
  i3838.adaptiveModeThreshold = i3839[12]
  i3838.maskInteraction = i3839[13]
  i3838.spriteSortPoint = i3839[14]
  i3838.enabled = !!i3839[15]
  request.r(i3839[16], i3839[17], 0, i3838, 'sharedMaterial')
  var i3841 = i3839[18]
  var i3840 = []
  for(var i = 0; i < i3841.length; i += 2) {
  request.r(i3841[i + 0], i3841[i + 1], 2, i3840, '')
  }
  i3838.sharedMaterials = i3840
  i3838.receiveShadows = !!i3839[19]
  i3838.shadowCastingMode = i3839[20]
  i3838.sortingLayerID = i3839[21]
  i3838.sortingOrder = i3839[22]
  i3838.lightmapIndex = i3839[23]
  i3838.lightmapSceneIndex = i3839[24]
  i3838.lightmapScaleOffset = new pc.Vec4( i3839[25], i3839[26], i3839[27], i3839[28] )
  i3838.lightProbeUsage = i3839[29]
  i3838.reflectionProbeUsage = i3839[30]
  return i3838
}

Deserializers["CameraFollow"] = function (request, data, root) {
  var i3842 = root || request.c( 'CameraFollow' )
  var i3843 = data
  request.r(i3843[0], i3843[1], 0, i3842, 'target')
  i3842.smoothTime = i3843[2]
  return i3842
}

Deserializers["CameraLook"] = function (request, data, root) {
  var i3844 = root || request.c( 'CameraLook' )
  var i3845 = data
  request.r(i3845[0], i3845[1], 0, i3844, 'input')
  request.r(i3845[2], i3845[3], 0, i3844, 'yawPivot')
  request.r(i3845[4], i3845[5], 0, i3844, 'pitchPivot')
  i3844.minPitch = i3845[6]
  i3844.maxPitch = i3845[7]
  i3844.yaw = i3845[8]
  i3844.pitch = i3845[9]
  i3844.defaltYaw = i3845[10]
  i3844.defaltPitch = i3845[11]
  return i3844
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i3846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i3847 = data
  i3846.aspect = i3847[0]
  i3846.orthographic = !!i3847[1]
  i3846.orthographicSize = i3847[2]
  i3846.backgroundColor = new pc.Color(i3847[3], i3847[4], i3847[5], i3847[6])
  i3846.nearClipPlane = i3847[7]
  i3846.farClipPlane = i3847[8]
  i3846.fieldOfView = i3847[9]
  i3846.depth = i3847[10]
  i3846.clearFlags = i3847[11]
  i3846.cullingMask = i3847[12]
  i3846.rect = i3847[13]
  request.r(i3847[14], i3847[15], 0, i3846, 'targetTexture')
  i3846.usePhysicalProperties = !!i3847[16]
  i3846.focalLength = i3847[17]
  i3846.sensorSize = new pc.Vec2( i3847[18], i3847[19] )
  i3846.lensShift = new pc.Vec2( i3847[20], i3847[21] )
  i3846.gateFit = i3847[22]
  i3846.commandBufferCount = i3847[23]
  i3846.cameraType = i3847[24]
  i3846.enabled = !!i3847[25]
  return i3846
}

Deserializers["CharacterInput"] = function (request, data, root) {
  var i3848 = root || request.c( 'CharacterInput' )
  var i3849 = data
  request.r(i3849[0], i3849[1], 0, i3848, 'joystick')
  request.r(i3849[2], i3849[3], 0, i3848, 'jumpButton')
  return i3848
}

Deserializers["InputManager"] = function (request, data, root) {
  var i3850 = root || request.c( 'InputManager' )
  var i3851 = data
  request.r(i3851[0], i3851[1], 0, i3850, 'worldCamera')
  i3850.interactLayer = UnityEngine.LayerMask.FromIntegerValue( i3851[2] )
  i3850.touchSensitivity = i3851[3]
  i3850.mouseSensitivity = i3851[4]
  i3850.dragThreshold = i3851[5]
  return i3850
}

Deserializers["GameController"] = function (request, data, root) {
  var i3852 = root || request.c( 'GameController' )
  var i3853 = data
  i3852.timeToShowComplete = i3853[0]
  i3852.timeToShowHint = i3853[1]
  i3852.currentProgress = i3853[2]
  i3852.target = i3853[3]
  request.r(i3853[4], i3853[5], 0, i3852, 'progressText')
  request.r(i3853[6], i3853[7], 0, i3852, 'collectText')
  request.r(i3853[8], i3853[9], 0, i3852, 'completeScene')
  request.r(i3853[10], i3853[11], 0, i3852, 'luna')
  var i3855 = i3853[12]
  var i3854 = new (System.Collections.Generic.List$1(Bridge.ns('Gift')))
  for(var i = 0; i < i3855.length; i += 2) {
  request.r(i3855[i + 0], i3855[i + 1], 1, i3854, '')
  }
  i3852.gifts = i3854
  request.r(i3853[13], i3853[14], 0, i3852, 'collect')
  request.r(i3853[15], i3853[16], 0, i3852, 'tut')
  request.r(i3853[17], i3853[18], 0, i3852, 'posWar')
  return i3852
}

Deserializers["AudioController"] = function (request, data, root) {
  var i3858 = root || request.c( 'AudioController' )
  var i3859 = data
  request.r(i3859[0], i3859[1], 0, i3858, 'musicSource')
  request.r(i3859[2], i3859[3], 0, i3858, 'poolParent')
  i3858.startSize = i3859[4]
  return i3858
}

Deserializers["LunaController"] = function (request, data, root) {
  var i3860 = root || request.c( 'LunaController' )
  var i3861 = data
  i3860.LimitTimePlay = !!i3861[0]
  i3860.TimePlay = i3861[1]
  var i3863 = i3861[2]
  var i3862 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i3863.length; i += 2) {
  request.r(i3863[i + 0], i3863[i + 1], 1, i3862, '')
  }
  i3860.images = i3862
  request.r(i3861[3], i3861[4], 0, i3860, 'CTA')
  request.r(i3861[5], i3861[6], 0, i3860, 'endCardButton')
  return i3860
}

Deserializers["Gift"] = function (request, data, root) {
  var i3866 = root || request.c( 'Gift' )
  var i3867 = data
  i3866.collectDone = !!i3867[0]
  var i3869 = i3867[1]
  var i3868 = new (System.Collections.Generic.List$1(Bridge.ns('Hint')))
  for(var i = 0; i < i3869.length; i += 2) {
  request.r(i3869[i + 0], i3869[i + 1], 1, i3868, '')
  }
  i3866.hints = i3868
  request.r(i3867[2], i3867[3], 0, i3866, 'collectSound')
  request.r(i3867[4], i3867[5], 0, i3866, 'collectEffect')
  request.r(i3867[6], i3867[7], 0, i3866, 'arrow')
  return i3866
}

Deserializers["SoundHint"] = function (request, data, root) {
  var i3872 = root || request.c( 'SoundHint' )
  var i3873 = data
  request.r(i3873[0], i3873[1], 0, i3872, 'Sound')
  request.r(i3873[2], i3873[3], 0, i3872, 'Source')
  return i3872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i3874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i3875 = data
  i3874.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i3875[0], i3874.main)
  i3874.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i3875[1], i3874.colorBySpeed)
  i3874.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i3875[2], i3874.colorOverLifetime)
  i3874.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i3875[3], i3874.emission)
  i3874.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i3875[4], i3874.rotationBySpeed)
  i3874.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i3875[5], i3874.rotationOverLifetime)
  i3874.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i3875[6], i3874.shape)
  i3874.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i3875[7], i3874.sizeBySpeed)
  i3874.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i3875[8], i3874.sizeOverLifetime)
  i3874.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i3875[9], i3874.textureSheetAnimation)
  i3874.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i3875[10], i3874.velocityOverLifetime)
  i3874.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i3875[11], i3874.noise)
  i3874.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i3875[12], i3874.inheritVelocity)
  i3874.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i3875[13], i3874.forceOverLifetime)
  i3874.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i3875[14], i3874.limitVelocityOverLifetime)
  i3874.useAutoRandomSeed = !!i3875[15]
  i3874.randomSeed = i3875[16]
  return i3874
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i3876 = root || new pc.ParticleSystemMain()
  var i3877 = data
  i3876.duration = i3877[0]
  i3876.loop = !!i3877[1]
  i3876.prewarm = !!i3877[2]
  i3876.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[3], i3876.startDelay)
  i3876.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[4], i3876.startLifetime)
  i3876.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[5], i3876.startSpeed)
  i3876.startSize3D = !!i3877[6]
  i3876.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[7], i3876.startSizeX)
  i3876.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[8], i3876.startSizeY)
  i3876.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[9], i3876.startSizeZ)
  i3876.startRotation3D = !!i3877[10]
  i3876.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[11], i3876.startRotationX)
  i3876.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[12], i3876.startRotationY)
  i3876.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[13], i3876.startRotationZ)
  i3876.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3877[14], i3876.startColor)
  i3876.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3877[15], i3876.gravityModifier)
  i3876.simulationSpace = i3877[16]
  request.r(i3877[17], i3877[18], 0, i3876, 'customSimulationSpace')
  i3876.simulationSpeed = i3877[19]
  i3876.useUnscaledTime = !!i3877[20]
  i3876.scalingMode = i3877[21]
  i3876.playOnAwake = !!i3877[22]
  i3876.maxParticles = i3877[23]
  i3876.emitterVelocityMode = i3877[24]
  i3876.stopAction = i3877[25]
  return i3876
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i3878 = root || new pc.MinMaxCurve()
  var i3879 = data
  i3878.mode = i3879[0]
  i3878.curveMin = new pc.AnimationCurve( { keys_flow: i3879[1] } )
  i3878.curveMax = new pc.AnimationCurve( { keys_flow: i3879[2] } )
  i3878.curveMultiplier = i3879[3]
  i3878.constantMin = i3879[4]
  i3878.constantMax = i3879[5]
  return i3878
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i3880 = root || new pc.MinMaxGradient()
  var i3881 = data
  i3880.mode = i3881[0]
  i3880.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3881[1], i3880.gradientMin)
  i3880.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i3881[2], i3880.gradientMax)
  i3880.colorMin = new pc.Color(i3881[3], i3881[4], i3881[5], i3881[6])
  i3880.colorMax = new pc.Color(i3881[7], i3881[8], i3881[9], i3881[10])
  return i3880
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i3882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i3883 = data
  i3882.mode = i3883[0]
  var i3885 = i3883[1]
  var i3884 = []
  for(var i = 0; i < i3885.length; i += 1) {
    i3884.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i3885[i + 0]) );
  }
  i3882.colorKeys = i3884
  var i3887 = i3883[2]
  var i3886 = []
  for(var i = 0; i < i3887.length; i += 1) {
    i3886.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i3887[i + 0]) );
  }
  i3882.alphaKeys = i3886
  return i3882
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i3890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i3891 = data
  i3890.color = new pc.Color(i3891[0], i3891[1], i3891[2], i3891[3])
  i3890.time = i3891[4]
  return i3890
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i3894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i3895 = data
  i3894.alpha = i3895[0]
  i3894.time = i3895[1]
  return i3894
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i3896 = root || new pc.ParticleSystemColorBySpeed()
  var i3897 = data
  i3896.enabled = !!i3897[0]
  i3896.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3897[1], i3896.color)
  i3896.range = new pc.Vec2( i3897[2], i3897[3] )
  return i3896
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i3898 = root || new pc.ParticleSystemColorOverLifetime()
  var i3899 = data
  i3898.enabled = !!i3899[0]
  i3898.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i3899[1], i3898.color)
  return i3898
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i3900 = root || new pc.ParticleSystemEmitter()
  var i3901 = data
  i3900.enabled = !!i3901[0]
  i3900.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3901[1], i3900.rateOverTime)
  i3900.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3901[2], i3900.rateOverDistance)
  var i3903 = i3901[3]
  var i3902 = []
  for(var i = 0; i < i3903.length; i += 1) {
    i3902.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i3903[i + 0]) );
  }
  i3900.bursts = i3902
  return i3900
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i3906 = root || new pc.ParticleSystemBurst()
  var i3907 = data
  i3906.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3907[0], i3906.count)
  i3906.cycleCount = i3907[1]
  i3906.minCount = i3907[2]
  i3906.maxCount = i3907[3]
  i3906.repeatInterval = i3907[4]
  i3906.time = i3907[5]
  return i3906
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i3908 = root || new pc.ParticleSystemRotationBySpeed()
  var i3909 = data
  i3908.enabled = !!i3909[0]
  i3908.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3909[1], i3908.x)
  i3908.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3909[2], i3908.y)
  i3908.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3909[3], i3908.z)
  i3908.separateAxes = !!i3909[4]
  i3908.range = new pc.Vec2( i3909[5], i3909[6] )
  return i3908
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i3910 = root || new pc.ParticleSystemRotationOverLifetime()
  var i3911 = data
  i3910.enabled = !!i3911[0]
  i3910.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3911[1], i3910.x)
  i3910.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3911[2], i3910.y)
  i3910.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3911[3], i3910.z)
  i3910.separateAxes = !!i3911[4]
  return i3910
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i3912 = root || new pc.ParticleSystemShape()
  var i3913 = data
  i3912.enabled = !!i3913[0]
  i3912.shapeType = i3913[1]
  i3912.randomDirectionAmount = i3913[2]
  i3912.sphericalDirectionAmount = i3913[3]
  i3912.randomPositionAmount = i3913[4]
  i3912.alignToDirection = !!i3913[5]
  i3912.radius = i3913[6]
  i3912.radiusMode = i3913[7]
  i3912.radiusSpread = i3913[8]
  i3912.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3913[9], i3912.radiusSpeed)
  i3912.radiusThickness = i3913[10]
  i3912.angle = i3913[11]
  i3912.length = i3913[12]
  i3912.boxThickness = new pc.Vec3( i3913[13], i3913[14], i3913[15] )
  i3912.meshShapeType = i3913[16]
  request.r(i3913[17], i3913[18], 0, i3912, 'mesh')
  request.r(i3913[19], i3913[20], 0, i3912, 'meshRenderer')
  request.r(i3913[21], i3913[22], 0, i3912, 'skinnedMeshRenderer')
  i3912.useMeshMaterialIndex = !!i3913[23]
  i3912.meshMaterialIndex = i3913[24]
  i3912.useMeshColors = !!i3913[25]
  i3912.normalOffset = i3913[26]
  i3912.arc = i3913[27]
  i3912.arcMode = i3913[28]
  i3912.arcSpread = i3913[29]
  i3912.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3913[30], i3912.arcSpeed)
  i3912.donutRadius = i3913[31]
  i3912.position = new pc.Vec3( i3913[32], i3913[33], i3913[34] )
  i3912.rotation = new pc.Vec3( i3913[35], i3913[36], i3913[37] )
  i3912.scale = new pc.Vec3( i3913[38], i3913[39], i3913[40] )
  return i3912
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i3914 = root || new pc.ParticleSystemSizeBySpeed()
  var i3915 = data
  i3914.enabled = !!i3915[0]
  i3914.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3915[1], i3914.x)
  i3914.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3915[2], i3914.y)
  i3914.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3915[3], i3914.z)
  i3914.separateAxes = !!i3915[4]
  i3914.range = new pc.Vec2( i3915[5], i3915[6] )
  return i3914
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i3916 = root || new pc.ParticleSystemSizeOverLifetime()
  var i3917 = data
  i3916.enabled = !!i3917[0]
  i3916.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3917[1], i3916.x)
  i3916.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3917[2], i3916.y)
  i3916.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3917[3], i3916.z)
  i3916.separateAxes = !!i3917[4]
  return i3916
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i3918 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i3919 = data
  i3918.enabled = !!i3919[0]
  i3918.mode = i3919[1]
  i3918.animation = i3919[2]
  i3918.numTilesX = i3919[3]
  i3918.numTilesY = i3919[4]
  i3918.useRandomRow = !!i3919[5]
  i3918.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3919[6], i3918.frameOverTime)
  i3918.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3919[7], i3918.startFrame)
  i3918.cycleCount = i3919[8]
  i3918.rowIndex = i3919[9]
  i3918.flipU = i3919[10]
  i3918.flipV = i3919[11]
  i3918.spriteCount = i3919[12]
  var i3921 = i3919[13]
  var i3920 = []
  for(var i = 0; i < i3921.length; i += 2) {
  request.r(i3921[i + 0], i3921[i + 1], 2, i3920, '')
  }
  i3918.sprites = i3920
  return i3918
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i3924 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i3925 = data
  i3924.enabled = !!i3925[0]
  i3924.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[1], i3924.x)
  i3924.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[2], i3924.y)
  i3924.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[3], i3924.z)
  i3924.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[4], i3924.radial)
  i3924.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[5], i3924.speedModifier)
  i3924.space = i3925[6]
  i3924.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[7], i3924.orbitalX)
  i3924.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[8], i3924.orbitalY)
  i3924.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[9], i3924.orbitalZ)
  i3924.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[10], i3924.orbitalOffsetX)
  i3924.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[11], i3924.orbitalOffsetY)
  i3924.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3925[12], i3924.orbitalOffsetZ)
  return i3924
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i3926 = root || new pc.ParticleSystemNoise()
  var i3927 = data
  i3926.enabled = !!i3927[0]
  i3926.separateAxes = !!i3927[1]
  i3926.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[2], i3926.strengthX)
  i3926.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[3], i3926.strengthY)
  i3926.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[4], i3926.strengthZ)
  i3926.frequency = i3927[5]
  i3926.damping = !!i3927[6]
  i3926.octaveCount = i3927[7]
  i3926.octaveMultiplier = i3927[8]
  i3926.octaveScale = i3927[9]
  i3926.quality = i3927[10]
  i3926.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[11], i3926.scrollSpeed)
  i3926.scrollSpeedMultiplier = i3927[12]
  i3926.remapEnabled = !!i3927[13]
  i3926.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[14], i3926.remapX)
  i3926.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[15], i3926.remapY)
  i3926.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[16], i3926.remapZ)
  i3926.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[17], i3926.positionAmount)
  i3926.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[18], i3926.rotationAmount)
  i3926.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3927[19], i3926.sizeAmount)
  return i3926
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i3928 = root || new pc.ParticleSystemInheritVelocity()
  var i3929 = data
  i3928.enabled = !!i3929[0]
  i3928.mode = i3929[1]
  i3928.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3929[2], i3928.curve)
  return i3928
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i3930 = root || new pc.ParticleSystemForceOverLifetime()
  var i3931 = data
  i3930.enabled = !!i3931[0]
  i3930.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3931[1], i3930.x)
  i3930.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3931[2], i3930.y)
  i3930.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3931[3], i3930.z)
  i3930.space = i3931[4]
  i3930.randomized = !!i3931[5]
  return i3930
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i3932 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i3933 = data
  i3932.enabled = !!i3933[0]
  i3932.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3933[1], i3932.limit)
  i3932.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3933[2], i3932.limitX)
  i3932.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3933[3], i3932.limitY)
  i3932.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3933[4], i3932.limitZ)
  i3932.dampen = i3933[5]
  i3932.separateAxes = !!i3933[6]
  i3932.space = i3933[7]
  i3932.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i3933[8], i3932.drag)
  i3932.multiplyDragByParticleSize = !!i3933[9]
  i3932.multiplyDragByParticleVelocity = !!i3933[10]
  return i3932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i3934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i3935 = data
  request.r(i3935[0], i3935[1], 0, i3934, 'mesh')
  i3934.meshCount = i3935[2]
  i3934.activeVertexStreamsCount = i3935[3]
  i3934.alignment = i3935[4]
  i3934.renderMode = i3935[5]
  i3934.sortMode = i3935[6]
  i3934.lengthScale = i3935[7]
  i3934.velocityScale = i3935[8]
  i3934.cameraVelocityScale = i3935[9]
  i3934.normalDirection = i3935[10]
  i3934.sortingFudge = i3935[11]
  i3934.minParticleSize = i3935[12]
  i3934.maxParticleSize = i3935[13]
  i3934.pivot = new pc.Vec3( i3935[14], i3935[15], i3935[16] )
  request.r(i3935[17], i3935[18], 0, i3934, 'trailMaterial')
  i3934.applyActiveColorSpace = !!i3935[19]
  i3934.enabled = !!i3935[20]
  request.r(i3935[21], i3935[22], 0, i3934, 'sharedMaterial')
  var i3937 = i3935[23]
  var i3936 = []
  for(var i = 0; i < i3937.length; i += 2) {
  request.r(i3937[i + 0], i3937[i + 1], 2, i3936, '')
  }
  i3934.sharedMaterials = i3936
  i3934.receiveShadows = !!i3935[24]
  i3934.shadowCastingMode = i3935[25]
  i3934.sortingLayerID = i3935[26]
  i3934.sortingOrder = i3935[27]
  i3934.lightmapIndex = i3935[28]
  i3934.lightmapSceneIndex = i3935[29]
  i3934.lightmapScaleOffset = new pc.Vec4( i3935[30], i3935[31], i3935[32], i3935[33] )
  i3934.lightProbeUsage = i3935[34]
  i3934.reflectionProbeUsage = i3935[35]
  return i3934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i3938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i3939 = data
  i3938.ambientIntensity = i3939[0]
  i3938.reflectionIntensity = i3939[1]
  i3938.ambientMode = i3939[2]
  i3938.ambientLight = new pc.Color(i3939[3], i3939[4], i3939[5], i3939[6])
  i3938.ambientSkyColor = new pc.Color(i3939[7], i3939[8], i3939[9], i3939[10])
  i3938.ambientGroundColor = new pc.Color(i3939[11], i3939[12], i3939[13], i3939[14])
  i3938.ambientEquatorColor = new pc.Color(i3939[15], i3939[16], i3939[17], i3939[18])
  i3938.fogColor = new pc.Color(i3939[19], i3939[20], i3939[21], i3939[22])
  i3938.fogEndDistance = i3939[23]
  i3938.fogStartDistance = i3939[24]
  i3938.fogDensity = i3939[25]
  i3938.fog = !!i3939[26]
  request.r(i3939[27], i3939[28], 0, i3938, 'skybox')
  i3938.fogMode = i3939[29]
  var i3941 = i3939[30]
  var i3940 = []
  for(var i = 0; i < i3941.length; i += 1) {
    i3940.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i3941[i + 0]) );
  }
  i3938.lightmaps = i3940
  i3938.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i3939[31], i3938.lightProbes)
  i3938.lightmapsMode = i3939[32]
  i3938.mixedBakeMode = i3939[33]
  i3938.environmentLightingMode = i3939[34]
  i3938.ambientProbe = new pc.SphericalHarmonicsL2(i3939[35])
  request.r(i3939[36], i3939[37], 0, i3938, 'customReflection')
  request.r(i3939[38], i3939[39], 0, i3938, 'defaultReflection')
  i3938.defaultReflectionMode = i3939[40]
  i3938.defaultReflectionResolution = i3939[41]
  i3938.sunLightObjectId = i3939[42]
  i3938.pixelLightCount = i3939[43]
  i3938.defaultReflectionHDR = !!i3939[44]
  i3938.hasLightDataAsset = !!i3939[45]
  i3938.hasManualGenerate = !!i3939[46]
  return i3938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i3944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i3945 = data
  request.r(i3945[0], i3945[1], 0, i3944, 'lightmapColor')
  request.r(i3945[2], i3945[3], 0, i3944, 'lightmapDirection')
  request.r(i3945[4], i3945[5], 0, i3944, 'shadowMask')
  return i3944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i3946 = root || new UnityEngine.LightProbes()
  var i3947 = data
  return i3946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i3954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i3955 = data
  var i3957 = i3955[0]
  var i3956 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i3957.length; i += 1) {
    i3956.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i3957[i + 0]));
  }
  i3954.ShaderCompilationErrors = i3956
  i3954.name = i3955[1]
  i3954.guid = i3955[2]
  var i3959 = i3955[3]
  var i3958 = []
  for(var i = 0; i < i3959.length; i += 1) {
    i3958.push( i3959[i + 0] );
  }
  i3954.shaderDefinedKeywords = i3958
  var i3961 = i3955[4]
  var i3960 = []
  for(var i = 0; i < i3961.length; i += 1) {
    i3960.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i3961[i + 0]) );
  }
  i3954.passes = i3960
  var i3963 = i3955[5]
  var i3962 = []
  for(var i = 0; i < i3963.length; i += 1) {
    i3962.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i3963[i + 0]) );
  }
  i3954.usePasses = i3962
  var i3965 = i3955[6]
  var i3964 = []
  for(var i = 0; i < i3965.length; i += 1) {
    i3964.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i3965[i + 0]) );
  }
  i3954.defaultParameterValues = i3964
  request.r(i3955[7], i3955[8], 0, i3954, 'unityFallbackShader')
  i3954.readDepth = !!i3955[9]
  i3954.hasDepthOnlyPass = !!i3955[10]
  i3954.isCreatedByShaderGraph = !!i3955[11]
  i3954.disableBatching = !!i3955[12]
  i3954.compiled = !!i3955[13]
  return i3954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i3968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i3969 = data
  i3968.shaderName = i3969[0]
  i3968.errorMessage = i3969[1]
  return i3968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i3974 = root || new pc.UnityShaderPass()
  var i3975 = data
  i3974.id = i3975[0]
  i3974.subShaderIndex = i3975[1]
  i3974.name = i3975[2]
  i3974.passType = i3975[3]
  i3974.grabPassTextureName = i3975[4]
  i3974.usePass = !!i3975[5]
  i3974.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[6], i3974.zTest)
  i3974.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[7], i3974.zWrite)
  i3974.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[8], i3974.culling)
  i3974.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3975[9], i3974.blending)
  i3974.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i3975[10], i3974.alphaBlending)
  i3974.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[11], i3974.colorWriteMask)
  i3974.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[12], i3974.offsetUnits)
  i3974.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[13], i3974.offsetFactor)
  i3974.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[14], i3974.stencilRef)
  i3974.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[15], i3974.stencilReadMask)
  i3974.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3975[16], i3974.stencilWriteMask)
  i3974.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3975[17], i3974.stencilOp)
  i3974.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3975[18], i3974.stencilOpFront)
  i3974.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i3975[19], i3974.stencilOpBack)
  var i3977 = i3975[20]
  var i3976 = []
  for(var i = 0; i < i3977.length; i += 1) {
    i3976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i3977[i + 0]) );
  }
  i3974.tags = i3976
  var i3979 = i3975[21]
  var i3978 = []
  for(var i = 0; i < i3979.length; i += 1) {
    i3978.push( i3979[i + 0] );
  }
  i3974.passDefinedKeywords = i3978
  var i3981 = i3975[22]
  var i3980 = []
  for(var i = 0; i < i3981.length; i += 1) {
    i3980.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i3981[i + 0]) );
  }
  i3974.passDefinedKeywordGroups = i3980
  var i3983 = i3975[23]
  var i3982 = []
  for(var i = 0; i < i3983.length; i += 1) {
    i3982.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3983[i + 0]) );
  }
  i3974.variants = i3982
  var i3985 = i3975[24]
  var i3984 = []
  for(var i = 0; i < i3985.length; i += 1) {
    i3984.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i3985[i + 0]) );
  }
  i3974.excludedVariants = i3984
  i3974.hasDepthReader = !!i3975[25]
  return i3974
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i3986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i3987 = data
  i3986.val = i3987[0]
  i3986.name = i3987[1]
  return i3986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i3988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i3989 = data
  i3988.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3989[0], i3988.src)
  i3988.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3989[1], i3988.dst)
  i3988.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3989[2], i3988.op)
  return i3988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i3990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i3991 = data
  i3990.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3991[0], i3990.pass)
  i3990.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3991[1], i3990.fail)
  i3990.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3991[2], i3990.zFail)
  i3990.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i3991[3], i3990.comp)
  return i3990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i3994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i3995 = data
  i3994.name = i3995[0]
  i3994.value = i3995[1]
  return i3994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i3998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i3999 = data
  var i4001 = i3999[0]
  var i4000 = []
  for(var i = 0; i < i4001.length; i += 1) {
    i4000.push( i4001[i + 0] );
  }
  i3998.keywords = i4000
  i3998.hasDiscard = !!i3999[1]
  return i3998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i4004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i4005 = data
  i4004.passId = i4005[0]
  i4004.subShaderIndex = i4005[1]
  var i4007 = i4005[2]
  var i4006 = []
  for(var i = 0; i < i4007.length; i += 1) {
    i4006.push( i4007[i + 0] );
  }
  i4004.keywords = i4006
  i4004.vertexProgram = i4005[3]
  i4004.fragmentProgram = i4005[4]
  i4004.exportedForWebGl2 = !!i4005[5]
  i4004.readDepth = !!i4005[6]
  return i4004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i4010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i4011 = data
  request.r(i4011[0], i4011[1], 0, i4010, 'shader')
  i4010.pass = i4011[2]
  return i4010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i4014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i4015 = data
  i4014.name = i4015[0]
  i4014.type = i4015[1]
  i4014.value = new pc.Vec4( i4015[2], i4015[3], i4015[4], i4015[5] )
  i4014.textureValue = i4015[6]
  i4014.shaderPropertyFlag = i4015[7]
  return i4014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i4016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i4017 = data
  i4016.name = i4017[0]
  request.r(i4017[1], i4017[2], 0, i4016, 'texture')
  i4016.aabb = i4017[3]
  i4016.vertices = i4017[4]
  i4016.triangles = i4017[5]
  i4016.textureRect = UnityEngine.Rect.MinMaxRect(i4017[6], i4017[7], i4017[8], i4017[9])
  i4016.packedRect = UnityEngine.Rect.MinMaxRect(i4017[10], i4017[11], i4017[12], i4017[13])
  i4016.border = new pc.Vec4( i4017[14], i4017[15], i4017[16], i4017[17] )
  i4016.transparency = i4017[18]
  i4016.bounds = i4017[19]
  i4016.pixelsPerUnit = i4017[20]
  i4016.textureWidth = i4017[21]
  i4016.textureHeight = i4017[22]
  i4016.nativeSize = new pc.Vec2( i4017[23], i4017[24] )
  i4016.pivot = new pc.Vec2( i4017[25], i4017[26] )
  i4016.textureRectOffset = new pc.Vec2( i4017[27], i4017[28] )
  return i4016
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i4018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i4019 = data
  i4018.name = i4019[0]
  return i4018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i4020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i4021 = data
  i4020.name = i4021[0]
  i4020.wrapMode = i4021[1]
  i4020.isLooping = !!i4021[2]
  i4020.length = i4021[3]
  var i4023 = i4021[4]
  var i4022 = []
  for(var i = 0; i < i4023.length; i += 1) {
    i4022.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i4023[i + 0]) );
  }
  i4020.curves = i4022
  var i4025 = i4021[5]
  var i4024 = []
  for(var i = 0; i < i4025.length; i += 1) {
    i4024.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i4025[i + 0]) );
  }
  i4020.events = i4024
  i4020.halfPrecision = !!i4021[6]
  i4020._frameRate = i4021[7]
  i4020.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i4021[8], i4020.localBounds)
  i4020.hasMuscleCurves = !!i4021[9]
  var i4027 = i4021[10]
  var i4026 = []
  for(var i = 0; i < i4027.length; i += 1) {
    i4026.push( i4027[i + 0] );
  }
  i4020.clipMuscleConstant = i4026
  i4020.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i4021[11], i4020.clipBindingConstant)
  return i4020
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i4030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i4031 = data
  i4030.path = i4031[0]
  i4030.hash = i4031[1]
  i4030.componentType = i4031[2]
  i4030.property = i4031[3]
  i4030.keys = i4031[4]
  var i4033 = i4031[5]
  var i4032 = []
  for(var i = 0; i < i4033.length; i += 1) {
    i4032.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i4033[i + 0]) );
  }
  i4030.objectReferenceKeys = i4032
  return i4030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i4036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i4037 = data
  i4036.time = i4037[0]
  request.r(i4037[1], i4037[2], 0, i4036, 'value')
  return i4036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i4040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i4041 = data
  i4040.functionName = i4041[0]
  i4040.floatParameter = i4041[1]
  i4040.intParameter = i4041[2]
  i4040.stringParameter = i4041[3]
  request.r(i4041[4], i4041[5], 0, i4040, 'objectReferenceParameter')
  i4040.time = i4041[6]
  return i4040
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i4042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i4043 = data
  i4042.center = new pc.Vec3( i4043[0], i4043[1], i4043[2] )
  i4042.extends = new pc.Vec3( i4043[3], i4043[4], i4043[5] )
  return i4042
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i4046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i4047 = data
  var i4049 = i4047[0]
  var i4048 = []
  for(var i = 0; i < i4049.length; i += 1) {
    i4048.push( i4049[i + 0] );
  }
  i4046.genericBindings = i4048
  var i4051 = i4047[1]
  var i4050 = []
  for(var i = 0; i < i4051.length; i += 1) {
    i4050.push( i4051[i + 0] );
  }
  i4046.pptrCurveMapping = i4050
  return i4046
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i4052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i4053 = data
  i4052.name = i4053[0]
  i4052.blendParameter = i4053[1]
  i4052.blendParameterY = i4053[2]
  i4052.blendType = i4053[3]
  var i4055 = i4053[4]
  var i4054 = []
  for(var i = 0; i < i4055.length; i += 1) {
    i4054.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i4055[i + 0]) );
  }
  i4052.children = i4054
  i4052.useAutomaticThresholds = !!i4053[5]
  i4052.minThreshold = i4053[6]
  i4052.maxThreshold = i4053[7]
  return i4052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i4058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i4059 = data
  request.r(i4059[0], i4059[1], 0, i4058, 'motion')
  i4058.threshold = i4059[2]
  i4058.position = new pc.Vec2( i4059[3], i4059[4] )
  i4058.timeScale = i4059[5]
  i4058.cycleOffset = i4059[6]
  i4058.directBlendParameter = i4059[7]
  i4058.mirror = !!i4059[8]
  return i4058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i4060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i4061 = data
  i4060.name = i4061[0]
  var i4063 = i4061[1]
  var i4062 = []
  for(var i = 0; i < i4063.length; i += 1) {
    i4062.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i4063[i + 0]) );
  }
  i4060.layers = i4062
  var i4065 = i4061[2]
  var i4064 = []
  for(var i = 0; i < i4065.length; i += 1) {
    i4064.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i4065[i + 0]) );
  }
  i4060.parameters = i4064
  i4060.animationClips = i4061[3]
  i4060.avatarUnsupported = i4061[4]
  return i4060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i4068 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i4069 = data
  i4068.name = i4069[0]
  i4068.defaultWeight = i4069[1]
  i4068.blendingMode = i4069[2]
  i4068.avatarMask = i4069[3]
  i4068.syncedLayerIndex = i4069[4]
  i4068.syncedLayerAffectsTiming = !!i4069[5]
  i4068.syncedLayers = i4069[6]
  i4068.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i4069[7], i4068.stateMachine)
  return i4068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i4070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i4071 = data
  i4070.id = i4071[0]
  i4070.name = i4071[1]
  i4070.path = i4071[2]
  var i4073 = i4071[3]
  var i4072 = []
  for(var i = 0; i < i4073.length; i += 1) {
    i4072.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i4073[i + 0]) );
  }
  i4070.states = i4072
  var i4075 = i4071[4]
  var i4074 = []
  for(var i = 0; i < i4075.length; i += 1) {
    i4074.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i4075[i + 0]) );
  }
  i4070.machines = i4074
  var i4077 = i4071[5]
  var i4076 = []
  for(var i = 0; i < i4077.length; i += 1) {
    i4076.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i4077[i + 0]) );
  }
  i4070.entryStateTransitions = i4076
  var i4079 = i4071[6]
  var i4078 = []
  for(var i = 0; i < i4079.length; i += 1) {
    i4078.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i4079[i + 0]) );
  }
  i4070.exitStateTransitions = i4078
  var i4081 = i4071[7]
  var i4080 = []
  for(var i = 0; i < i4081.length; i += 1) {
    i4080.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i4081[i + 0]) );
  }
  i4070.anyStateTransitions = i4080
  i4070.defaultStateId = i4071[8]
  return i4070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i4084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i4085 = data
  i4084.id = i4085[0]
  i4084.name = i4085[1]
  i4084.cycleOffset = i4085[2]
  i4084.cycleOffsetParameter = i4085[3]
  i4084.cycleOffsetParameterActive = !!i4085[4]
  i4084.mirror = !!i4085[5]
  i4084.mirrorParameter = i4085[6]
  i4084.mirrorParameterActive = !!i4085[7]
  i4084.motionId = i4085[8]
  i4084.nameHash = i4085[9]
  i4084.fullPathHash = i4085[10]
  i4084.speed = i4085[11]
  i4084.speedParameter = i4085[12]
  i4084.speedParameterActive = !!i4085[13]
  i4084.tag = i4085[14]
  i4084.tagHash = i4085[15]
  i4084.writeDefaultValues = !!i4085[16]
  var i4087 = i4085[17]
  var i4086 = []
  for(var i = 0; i < i4087.length; i += 2) {
  request.r(i4087[i + 0], i4087[i + 1], 2, i4086, '')
  }
  i4084.behaviours = i4086
  var i4089 = i4085[18]
  var i4088 = []
  for(var i = 0; i < i4089.length; i += 1) {
    i4088.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i4089[i + 0]) );
  }
  i4084.transitions = i4088
  return i4084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i4094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i4095 = data
  i4094.fullPath = i4095[0]
  i4094.canTransitionToSelf = !!i4095[1]
  i4094.duration = i4095[2]
  i4094.exitTime = i4095[3]
  i4094.hasExitTime = !!i4095[4]
  i4094.hasFixedDuration = !!i4095[5]
  i4094.interruptionSource = i4095[6]
  i4094.offset = i4095[7]
  i4094.orderedInterruption = !!i4095[8]
  i4094.destinationStateId = i4095[9]
  i4094.isExit = !!i4095[10]
  i4094.mute = !!i4095[11]
  i4094.solo = !!i4095[12]
  var i4097 = i4095[13]
  var i4096 = []
  for(var i = 0; i < i4097.length; i += 1) {
    i4096.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i4097[i + 0]) );
  }
  i4094.conditions = i4096
  return i4094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i4100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i4101 = data
  i4100.mode = i4101[0]
  i4100.parameter = i4101[1]
  i4100.threshold = i4101[2]
  return i4100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i4106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i4107 = data
  i4106.destinationStateId = i4107[0]
  i4106.isExit = !!i4107[1]
  i4106.mute = !!i4107[2]
  i4106.solo = !!i4107[3]
  var i4109 = i4107[4]
  var i4108 = []
  for(var i = 0; i < i4109.length; i += 1) {
    i4108.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i4109[i + 0]) );
  }
  i4106.conditions = i4108
  return i4106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i4112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i4113 = data
  i4112.defaultBool = !!i4113[0]
  i4112.defaultFloat = i4113[1]
  i4112.defaultInt = i4113[2]
  i4112.name = i4113[3]
  i4112.nameHash = i4113[4]
  i4112.type = i4113[5]
  return i4112
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i4114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i4115 = data
  i4114.name = i4115[0]
  request.r(i4115[1], i4115[2], 0, i4114, '_runtimeAnimatorController')
  var i4117 = i4115[3]
  var i4116 = []
  for(var i = 0; i < i4117.length; i += 2) {
  request.r(i4117[i + 0], i4117[i + 1], 2, i4116, '')
  }
  i4114._originalAnimationClips = i4116
  var i4119 = i4115[4]
  var i4118 = []
  for(var i = 0; i < i4119.length; i += 2) {
  request.r(i4119[i + 0], i4119[i + 1], 2, i4118, '')
  }
  i4114._overrideAnimationClips = i4118
  var i4121 = i4115[5]
  var i4120 = []
  for(var i = 0; i < i4121.length; i += 2) {
  request.r(i4121[i + 0], i4121[i + 1], 2, i4120, '')
  }
  i4114._animationClips = i4120
  var i4123 = i4115[6]
  var i4122 = []
  for(var i = 0; i < i4123.length; i += 1) {
    i4122.push( request.d('UnityEngine.AnimationClipPair', i4123[i + 0]) );
  }
  i4114._animationClipPairs = i4122
  return i4114
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i4128 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i4129 = data
  request.r(i4129[0], i4129[1], 0, i4128, 'originalClip')
  request.r(i4129[2], i4129[3], 0, i4128, 'overrideClip')
  return i4128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i4130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i4131 = data
  i4130.name = i4131[0]
  i4130.bytes64 = i4131[1]
  i4130.data = i4131[2]
  return i4130
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i4132 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i4133 = data
  i4132.normalStyle = i4133[0]
  i4132.normalSpacingOffset = i4133[1]
  i4132.boldStyle = i4133[2]
  i4132.boldSpacing = i4133[3]
  i4132.italicStyle = i4133[4]
  i4132.tabSize = i4133[5]
  request.r(i4133[6], i4133[7], 0, i4132, 'atlas')
  i4132.m_SourceFontFileGUID = i4133[8]
  i4132.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i4133[9], i4132.m_CreationSettings)
  request.r(i4133[10], i4133[11], 0, i4132, 'm_SourceFontFile')
  i4132.m_SourceFontFilePath = i4133[12]
  i4132.m_AtlasPopulationMode = i4133[13]
  i4132.InternalDynamicOS = !!i4133[14]
  var i4135 = i4133[15]
  var i4134 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i4135.length; i += 1) {
    i4134.add(request.d('UnityEngine.TextCore.Glyph', i4135[i + 0]));
  }
  i4132.m_GlyphTable = i4134
  var i4137 = i4133[16]
  var i4136 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i4137.length; i += 1) {
    i4136.add(request.d('TMPro.TMP_Character', i4137[i + 0]));
  }
  i4132.m_CharacterTable = i4136
  var i4139 = i4133[17]
  var i4138 = []
  for(var i = 0; i < i4139.length; i += 2) {
  request.r(i4139[i + 0], i4139[i + 1], 2, i4138, '')
  }
  i4132.m_AtlasTextures = i4138
  i4132.m_AtlasTextureIndex = i4133[18]
  i4132.m_IsMultiAtlasTexturesEnabled = !!i4133[19]
  i4132.m_GetFontFeatures = !!i4133[20]
  i4132.m_ClearDynamicDataOnBuild = !!i4133[21]
  i4132.m_AtlasWidth = i4133[22]
  i4132.m_AtlasHeight = i4133[23]
  i4132.m_AtlasPadding = i4133[24]
  i4132.m_AtlasRenderMode = i4133[25]
  var i4141 = i4133[26]
  var i4140 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i4141.length; i += 1) {
    i4140.add(request.d('UnityEngine.TextCore.GlyphRect', i4141[i + 0]));
  }
  i4132.m_UsedGlyphRects = i4140
  var i4143 = i4133[27]
  var i4142 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i4143.length; i += 1) {
    i4142.add(request.d('UnityEngine.TextCore.GlyphRect', i4143[i + 0]));
  }
  i4132.m_FreeGlyphRects = i4142
  i4132.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i4133[28], i4132.m_FontFeatureTable)
  i4132.m_ShouldReimportFontFeatures = !!i4133[29]
  var i4145 = i4133[30]
  var i4144 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4145.length; i += 2) {
  request.r(i4145[i + 0], i4145[i + 1], 1, i4144, '')
  }
  i4132.m_FallbackFontAssetTable = i4144
  var i4147 = i4133[31]
  var i4146 = []
  for(var i = 0; i < i4147.length; i += 1) {
    i4146.push( request.d('TMPro.TMP_FontWeightPair', i4147[i + 0]) );
  }
  i4132.m_FontWeightTable = i4146
  var i4149 = i4133[32]
  var i4148 = []
  for(var i = 0; i < i4149.length; i += 1) {
    i4148.push( request.d('TMPro.TMP_FontWeightPair', i4149[i + 0]) );
  }
  i4132.fontWeights = i4148
  i4132.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i4133[33], i4132.m_fontInfo)
  var i4151 = i4133[34]
  var i4150 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i4151.length; i += 1) {
    i4150.add(request.d('TMPro.TMP_Glyph', i4151[i + 0]));
  }
  i4132.m_glyphInfoList = i4150
  i4132.m_KerningTable = request.d('TMPro.KerningTable', i4133[35], i4132.m_KerningTable)
  var i4153 = i4133[36]
  var i4152 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4153.length; i += 2) {
  request.r(i4153[i + 0], i4153[i + 1], 1, i4152, '')
  }
  i4132.fallbackFontAssets = i4152
  i4132.m_Version = i4133[37]
  i4132.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i4133[38], i4132.m_FaceInfo)
  request.r(i4133[39], i4133[40], 0, i4132, 'm_Material')
  return i4132
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i4154 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i4155 = data
  i4154.sourceFontFileName = i4155[0]
  i4154.sourceFontFileGUID = i4155[1]
  i4154.faceIndex = i4155[2]
  i4154.pointSizeSamplingMode = i4155[3]
  i4154.pointSize = i4155[4]
  i4154.padding = i4155[5]
  i4154.paddingMode = i4155[6]
  i4154.packingMode = i4155[7]
  i4154.atlasWidth = i4155[8]
  i4154.atlasHeight = i4155[9]
  i4154.characterSetSelectionMode = i4155[10]
  i4154.characterSequence = i4155[11]
  i4154.referencedFontAssetGUID = i4155[12]
  i4154.referencedTextAssetGUID = i4155[13]
  i4154.fontStyle = i4155[14]
  i4154.fontStyleModifier = i4155[15]
  i4154.renderMode = i4155[16]
  i4154.includeFontFeatures = !!i4155[17]
  return i4154
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i4158 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i4159 = data
  i4158.m_Index = i4159[0]
  i4158.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i4159[1], i4158.m_Metrics)
  i4158.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i4159[2], i4158.m_GlyphRect)
  i4158.m_Scale = i4159[3]
  i4158.m_AtlasIndex = i4159[4]
  i4158.m_ClassDefinitionType = i4159[5]
  return i4158
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i4160 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i4161 = data
  i4160.m_Width = i4161[0]
  i4160.m_Height = i4161[1]
  i4160.m_HorizontalBearingX = i4161[2]
  i4160.m_HorizontalBearingY = i4161[3]
  i4160.m_HorizontalAdvance = i4161[4]
  return i4160
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i4162 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i4163 = data
  i4162.m_X = i4163[0]
  i4162.m_Y = i4163[1]
  i4162.m_Width = i4163[2]
  i4162.m_Height = i4163[3]
  return i4162
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i4166 = root || request.c( 'TMPro.TMP_Character' )
  var i4167 = data
  i4166.m_ElementType = i4167[0]
  i4166.m_Unicode = i4167[1]
  i4166.m_GlyphIndex = i4167[2]
  i4166.m_Scale = i4167[3]
  return i4166
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i4172 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i4173 = data
  var i4175 = i4173[0]
  var i4174 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i4175.length; i += 1) {
    i4174.add(request.d('TMPro.MultipleSubstitutionRecord', i4175[i + 0]));
  }
  i4172.m_MultipleSubstitutionRecords = i4174
  var i4177 = i4173[1]
  var i4176 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i4177.length; i += 1) {
    i4176.add(request.d('TMPro.LigatureSubstitutionRecord', i4177[i + 0]));
  }
  i4172.m_LigatureSubstitutionRecords = i4176
  var i4179 = i4173[2]
  var i4178 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i4179.length; i += 1) {
    i4178.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i4179[i + 0]));
  }
  i4172.m_GlyphPairAdjustmentRecords = i4178
  var i4181 = i4173[3]
  var i4180 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i4181.length; i += 1) {
    i4180.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i4181[i + 0]));
  }
  i4172.m_MarkToBaseAdjustmentRecords = i4180
  var i4183 = i4173[4]
  var i4182 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i4183.length; i += 1) {
    i4182.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i4183[i + 0]));
  }
  i4172.m_MarkToMarkAdjustmentRecords = i4182
  return i4172
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i4186 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i4187 = data
  i4186.m_TargetGlyphID = i4187[0]
  i4186.m_SubstituteGlyphIDs = i4187[1]
  return i4186
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i4190 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i4191 = data
  i4190.m_ComponentGlyphIDs = i4191[0]
  i4190.m_LigatureGlyphID = i4191[1]
  return i4190
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i4194 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i4195 = data
  i4194.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i4195[0], i4194.m_FirstAdjustmentRecord)
  i4194.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i4195[1], i4194.m_SecondAdjustmentRecord)
  i4194.m_FeatureLookupFlags = i4195[2]
  return i4194
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i4198 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i4199 = data
  i4198.m_BaseGlyphID = i4199[0]
  i4198.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i4199[1], i4198.m_BaseGlyphAnchorPoint)
  i4198.m_MarkGlyphID = i4199[2]
  i4198.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i4199[3], i4198.m_MarkPositionAdjustment)
  return i4198
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i4202 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i4203 = data
  i4202.m_BaseMarkGlyphID = i4203[0]
  i4202.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i4203[1], i4202.m_BaseMarkGlyphAnchorPoint)
  i4202.m_CombiningMarkGlyphID = i4203[2]
  i4202.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i4203[3], i4202.m_CombiningMarkPositionAdjustment)
  return i4202
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i4208 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i4209 = data
  request.r(i4209[0], i4209[1], 0, i4208, 'regularTypeface')
  request.r(i4209[2], i4209[3], 0, i4208, 'italicTypeface')
  return i4208
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i4210 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i4211 = data
  i4210.Name = i4211[0]
  i4210.PointSize = i4211[1]
  i4210.Scale = i4211[2]
  i4210.CharacterCount = i4211[3]
  i4210.LineHeight = i4211[4]
  i4210.Baseline = i4211[5]
  i4210.Ascender = i4211[6]
  i4210.CapHeight = i4211[7]
  i4210.Descender = i4211[8]
  i4210.CenterLine = i4211[9]
  i4210.SuperscriptOffset = i4211[10]
  i4210.SubscriptOffset = i4211[11]
  i4210.SubSize = i4211[12]
  i4210.Underline = i4211[13]
  i4210.UnderlineThickness = i4211[14]
  i4210.strikethrough = i4211[15]
  i4210.strikethroughThickness = i4211[16]
  i4210.TabWidth = i4211[17]
  i4210.Padding = i4211[18]
  i4210.AtlasWidth = i4211[19]
  i4210.AtlasHeight = i4211[20]
  return i4210
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i4214 = root || request.c( 'TMPro.TMP_Glyph' )
  var i4215 = data
  i4214.id = i4215[0]
  i4214.x = i4215[1]
  i4214.y = i4215[2]
  i4214.width = i4215[3]
  i4214.height = i4215[4]
  i4214.xOffset = i4215[5]
  i4214.yOffset = i4215[6]
  i4214.xAdvance = i4215[7]
  i4214.scale = i4215[8]
  return i4214
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i4216 = root || request.c( 'TMPro.KerningTable' )
  var i4217 = data
  var i4219 = i4217[0]
  var i4218 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i4219.length; i += 1) {
    i4218.add(request.d('TMPro.KerningPair', i4219[i + 0]));
  }
  i4216.kerningPairs = i4218
  return i4216
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i4222 = root || request.c( 'TMPro.KerningPair' )
  var i4223 = data
  i4222.xOffset = i4223[0]
  i4222.m_FirstGlyph = i4223[1]
  i4222.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i4223[2], i4222.m_FirstGlyphAdjustments)
  i4222.m_SecondGlyph = i4223[3]
  i4222.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i4223[4], i4222.m_SecondGlyphAdjustments)
  i4222.m_IgnoreSpacingAdjustments = !!i4223[5]
  return i4222
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i4224 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i4225 = data
  i4224.m_FaceIndex = i4225[0]
  i4224.m_FamilyName = i4225[1]
  i4224.m_StyleName = i4225[2]
  i4224.m_PointSize = i4225[3]
  i4224.m_Scale = i4225[4]
  i4224.m_UnitsPerEM = i4225[5]
  i4224.m_LineHeight = i4225[6]
  i4224.m_AscentLine = i4225[7]
  i4224.m_CapLine = i4225[8]
  i4224.m_MeanLine = i4225[9]
  i4224.m_Baseline = i4225[10]
  i4224.m_DescentLine = i4225[11]
  i4224.m_SuperscriptOffset = i4225[12]
  i4224.m_SuperscriptSize = i4225[13]
  i4224.m_SubscriptOffset = i4225[14]
  i4224.m_SubscriptSize = i4225[15]
  i4224.m_UnderlineOffset = i4225[16]
  i4224.m_UnderlineThickness = i4225[17]
  i4224.m_StrikethroughOffset = i4225[18]
  i4224.m_StrikethroughThickness = i4225[19]
  i4224.m_TabWidth = i4225[20]
  return i4224
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i4226 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i4227 = data
  i4226.useSafeMode = !!i4227[0]
  i4226.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i4227[1], i4226.safeModeOptions)
  i4226.timeScale = i4227[2]
  i4226.unscaledTimeScale = i4227[3]
  i4226.useSmoothDeltaTime = !!i4227[4]
  i4226.maxSmoothUnscaledTime = i4227[5]
  i4226.rewindCallbackMode = i4227[6]
  i4226.showUnityEditorReport = !!i4227[7]
  i4226.logBehaviour = i4227[8]
  i4226.drawGizmos = !!i4227[9]
  i4226.defaultRecyclable = !!i4227[10]
  i4226.defaultAutoPlay = i4227[11]
  i4226.defaultUpdateType = i4227[12]
  i4226.defaultTimeScaleIndependent = !!i4227[13]
  i4226.defaultEaseType = i4227[14]
  i4226.defaultEaseOvershootOrAmplitude = i4227[15]
  i4226.defaultEasePeriod = i4227[16]
  i4226.defaultAutoKill = !!i4227[17]
  i4226.defaultLoopType = i4227[18]
  i4226.debugMode = !!i4227[19]
  i4226.debugStoreTargetId = !!i4227[20]
  i4226.showPreviewPanel = !!i4227[21]
  i4226.storeSettingsLocation = i4227[22]
  i4226.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i4227[23], i4226.modules)
  i4226.createASMDEF = !!i4227[24]
  i4226.showPlayingTweens = !!i4227[25]
  i4226.showPausedTweens = !!i4227[26]
  return i4226
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i4228 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i4229 = data
  i4228.logBehaviour = i4229[0]
  i4228.nestedTweenFailureBehaviour = i4229[1]
  return i4228
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i4230 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i4231 = data
  i4230.showPanel = !!i4231[0]
  i4230.audioEnabled = !!i4231[1]
  i4230.physicsEnabled = !!i4231[2]
  i4230.physics2DEnabled = !!i4231[3]
  i4230.spriteEnabled = !!i4231[4]
  i4230.uiEnabled = !!i4231[5]
  i4230.textMeshProEnabled = !!i4231[6]
  i4230.tk2DEnabled = !!i4231[7]
  i4230.deAudioEnabled = !!i4231[8]
  i4230.deUnityExtendedEnabled = !!i4231[9]
  i4230.epoOutlineEnabled = !!i4231[10]
  return i4230
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i4232 = root || request.c( 'TMPro.TMP_Settings' )
  var i4233 = data
  i4232.assetVersion = i4233[0]
  i4232.m_TextWrappingMode = i4233[1]
  i4232.m_enableKerning = !!i4233[2]
  var i4235 = i4233[3]
  var i4234 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i4235.length; i += 1) {
    i4234.add(i4235[i + 0]);
  }
  i4232.m_ActiveFontFeatures = i4234
  i4232.m_enableExtraPadding = !!i4233[4]
  i4232.m_enableTintAllSprites = !!i4233[5]
  i4232.m_enableParseEscapeCharacters = !!i4233[6]
  i4232.m_EnableRaycastTarget = !!i4233[7]
  i4232.m_GetFontFeaturesAtRuntime = !!i4233[8]
  i4232.m_missingGlyphCharacter = i4233[9]
  i4232.m_ClearDynamicDataOnBuild = !!i4233[10]
  i4232.m_warningsDisabled = !!i4233[11]
  request.r(i4233[12], i4233[13], 0, i4232, 'm_defaultFontAsset')
  i4232.m_defaultFontAssetPath = i4233[14]
  i4232.m_defaultFontSize = i4233[15]
  i4232.m_defaultAutoSizeMinRatio = i4233[16]
  i4232.m_defaultAutoSizeMaxRatio = i4233[17]
  i4232.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i4233[18], i4233[19] )
  i4232.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i4233[20], i4233[21] )
  i4232.m_autoSizeTextContainer = !!i4233[22]
  i4232.m_IsTextObjectScaleStatic = !!i4233[23]
  var i4237 = i4233[24]
  var i4236 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i4237.length; i += 2) {
  request.r(i4237[i + 0], i4237[i + 1], 1, i4236, '')
  }
  i4232.m_fallbackFontAssets = i4236
  i4232.m_matchMaterialPreset = !!i4233[25]
  i4232.m_HideSubTextObjects = !!i4233[26]
  request.r(i4233[27], i4233[28], 0, i4232, 'm_defaultSpriteAsset')
  i4232.m_defaultSpriteAssetPath = i4233[29]
  i4232.m_enableEmojiSupport = !!i4233[30]
  i4232.m_MissingCharacterSpriteUnicode = i4233[31]
  var i4239 = i4233[32]
  var i4238 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i4239.length; i += 2) {
  request.r(i4239[i + 0], i4239[i + 1], 1, i4238, '')
  }
  i4232.m_EmojiFallbackTextAssets = i4238
  i4232.m_defaultColorGradientPresetsPath = i4233[33]
  request.r(i4233[34], i4233[35], 0, i4232, 'm_defaultStyleSheet')
  i4232.m_StyleSheetsResourcePath = i4233[36]
  request.r(i4233[37], i4233[38], 0, i4232, 'm_leadingCharacters')
  request.r(i4233[39], i4233[40], 0, i4232, 'm_followingCharacters')
  i4232.m_UseModernHangulLineBreakingRules = !!i4233[41]
  return i4232
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i4242 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i4243 = data
  request.r(i4243[0], i4243[1], 0, i4242, 'spriteSheet')
  var i4245 = i4243[2]
  var i4244 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i4245.length; i += 1) {
    i4244.add(request.d('TMPro.TMP_Sprite', i4245[i + 0]));
  }
  i4242.spriteInfoList = i4244
  var i4247 = i4243[3]
  var i4246 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i4247.length; i += 2) {
  request.r(i4247[i + 0], i4247[i + 1], 1, i4246, '')
  }
  i4242.fallbackSpriteAssets = i4246
  var i4249 = i4243[4]
  var i4248 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i4249.length; i += 1) {
    i4248.add(request.d('TMPro.TMP_SpriteCharacter', i4249[i + 0]));
  }
  i4242.m_SpriteCharacterTable = i4248
  var i4251 = i4243[5]
  var i4250 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i4251.length; i += 1) {
    i4250.add(request.d('TMPro.TMP_SpriteGlyph', i4251[i + 0]));
  }
  i4242.m_GlyphTable = i4250
  i4242.m_Version = i4243[6]
  i4242.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i4243[7], i4242.m_FaceInfo)
  request.r(i4243[8], i4243[9], 0, i4242, 'm_Material')
  return i4242
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i4254 = root || request.c( 'TMPro.TMP_Sprite' )
  var i4255 = data
  i4254.name = i4255[0]
  i4254.hashCode = i4255[1]
  i4254.unicode = i4255[2]
  i4254.pivot = new pc.Vec2( i4255[3], i4255[4] )
  request.r(i4255[5], i4255[6], 0, i4254, 'sprite')
  i4254.id = i4255[7]
  i4254.x = i4255[8]
  i4254.y = i4255[9]
  i4254.width = i4255[10]
  i4254.height = i4255[11]
  i4254.xOffset = i4255[12]
  i4254.yOffset = i4255[13]
  i4254.xAdvance = i4255[14]
  i4254.scale = i4255[15]
  return i4254
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i4260 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i4261 = data
  i4260.m_Name = i4261[0]
  i4260.m_ElementType = i4261[1]
  i4260.m_Unicode = i4261[2]
  i4260.m_GlyphIndex = i4261[3]
  i4260.m_Scale = i4261[4]
  return i4260
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i4264 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i4265 = data
  request.r(i4265[0], i4265[1], 0, i4264, 'sprite')
  i4264.m_Index = i4265[2]
  i4264.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i4265[3], i4264.m_Metrics)
  i4264.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i4265[4], i4264.m_GlyphRect)
  i4264.m_Scale = i4265[5]
  i4264.m_AtlasIndex = i4265[6]
  i4264.m_ClassDefinitionType = i4265[7]
  return i4264
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i4266 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i4267 = data
  var i4269 = i4267[0]
  var i4268 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i4269.length; i += 1) {
    i4268.add(request.d('TMPro.TMP_Style', i4269[i + 0]));
  }
  i4266.m_StyleList = i4268
  return i4266
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i4272 = root || request.c( 'TMPro.TMP_Style' )
  var i4273 = data
  i4272.m_Name = i4273[0]
  i4272.m_HashCode = i4273[1]
  i4272.m_OpeningDefinition = i4273[2]
  i4272.m_ClosingDefinition = i4273[3]
  i4272.m_OpeningTagArray = i4273[4]
  i4272.m_ClosingTagArray = i4273[5]
  return i4272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i4274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i4275 = data
  var i4277 = i4275[0]
  var i4276 = []
  for(var i = 0; i < i4277.length; i += 1) {
    i4276.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i4277[i + 0]) );
  }
  i4274.files = i4276
  i4274.componentToPrefabIds = i4275[1]
  return i4274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i4280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i4281 = data
  i4280.path = i4281[0]
  request.r(i4281[1], i4281[2], 0, i4280, 'unityObject')
  return i4280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i4282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i4283 = data
  var i4285 = i4283[0]
  var i4284 = []
  for(var i = 0; i < i4285.length; i += 1) {
    i4284.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i4285[i + 0]) );
  }
  i4282.scriptsExecutionOrder = i4284
  var i4287 = i4283[1]
  var i4286 = []
  for(var i = 0; i < i4287.length; i += 1) {
    i4286.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i4287[i + 0]) );
  }
  i4282.sortingLayers = i4286
  var i4289 = i4283[2]
  var i4288 = []
  for(var i = 0; i < i4289.length; i += 1) {
    i4288.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i4289[i + 0]) );
  }
  i4282.cullingLayers = i4288
  i4282.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i4283[3], i4282.timeSettings)
  i4282.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i4283[4], i4282.physicsSettings)
  i4282.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i4283[5], i4282.physics2DSettings)
  i4282.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i4283[6], i4282.qualitySettings)
  i4282.enableRealtimeShadows = !!i4283[7]
  i4282.enableAutoInstancing = !!i4283[8]
  i4282.enableStaticBatching = !!i4283[9]
  i4282.enableDynamicBatching = !!i4283[10]
  i4282.usePreservativeDynamicBatching = !!i4283[11]
  i4282.lightmapEncodingQuality = i4283[12]
  i4282.desiredColorSpace = i4283[13]
  var i4291 = i4283[14]
  var i4290 = []
  for(var i = 0; i < i4291.length; i += 1) {
    i4290.push( i4291[i + 0] );
  }
  i4282.allTags = i4290
  return i4282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i4294 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i4295 = data
  i4294.name = i4295[0]
  i4294.value = i4295[1]
  return i4294
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i4298 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i4299 = data
  i4298.id = i4299[0]
  i4298.name = i4299[1]
  i4298.value = i4299[2]
  return i4298
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i4302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i4303 = data
  i4302.id = i4303[0]
  i4302.name = i4303[1]
  return i4302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i4304 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i4305 = data
  i4304.fixedDeltaTime = i4305[0]
  i4304.maximumDeltaTime = i4305[1]
  i4304.timeScale = i4305[2]
  i4304.maximumParticleTimestep = i4305[3]
  return i4304
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i4306 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i4307 = data
  i4306.gravity = new pc.Vec3( i4307[0], i4307[1], i4307[2] )
  i4306.defaultSolverIterations = i4307[3]
  i4306.bounceThreshold = i4307[4]
  i4306.autoSyncTransforms = !!i4307[5]
  i4306.autoSimulation = !!i4307[6]
  var i4309 = i4307[7]
  var i4308 = []
  for(var i = 0; i < i4309.length; i += 1) {
    i4308.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i4309[i + 0]) );
  }
  i4306.collisionMatrix = i4308
  return i4306
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i4312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i4313 = data
  i4312.enabled = !!i4313[0]
  i4312.layerId = i4313[1]
  i4312.otherLayerId = i4313[2]
  return i4312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i4314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i4315 = data
  request.r(i4315[0], i4315[1], 0, i4314, 'material')
  i4314.gravity = new pc.Vec2( i4315[2], i4315[3] )
  i4314.positionIterations = i4315[4]
  i4314.velocityIterations = i4315[5]
  i4314.velocityThreshold = i4315[6]
  i4314.maxLinearCorrection = i4315[7]
  i4314.maxAngularCorrection = i4315[8]
  i4314.maxTranslationSpeed = i4315[9]
  i4314.maxRotationSpeed = i4315[10]
  i4314.baumgarteScale = i4315[11]
  i4314.baumgarteTOIScale = i4315[12]
  i4314.timeToSleep = i4315[13]
  i4314.linearSleepTolerance = i4315[14]
  i4314.angularSleepTolerance = i4315[15]
  i4314.defaultContactOffset = i4315[16]
  i4314.autoSimulation = !!i4315[17]
  i4314.queriesHitTriggers = !!i4315[18]
  i4314.queriesStartInColliders = !!i4315[19]
  i4314.callbacksOnDisable = !!i4315[20]
  i4314.reuseCollisionCallbacks = !!i4315[21]
  i4314.autoSyncTransforms = !!i4315[22]
  var i4317 = i4315[23]
  var i4316 = []
  for(var i = 0; i < i4317.length; i += 1) {
    i4316.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i4317[i + 0]) );
  }
  i4314.collisionMatrix = i4316
  return i4314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i4320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i4321 = data
  i4320.enabled = !!i4321[0]
  i4320.layerId = i4321[1]
  i4320.otherLayerId = i4321[2]
  return i4320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i4322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i4323 = data
  var i4325 = i4323[0]
  var i4324 = []
  for(var i = 0; i < i4325.length; i += 1) {
    i4324.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i4325[i + 0]) );
  }
  i4322.qualityLevels = i4324
  var i4327 = i4323[1]
  var i4326 = []
  for(var i = 0; i < i4327.length; i += 1) {
    i4326.push( i4327[i + 0] );
  }
  i4322.names = i4326
  i4322.shadows = i4323[2]
  i4322.anisotropicFiltering = i4323[3]
  i4322.antiAliasing = i4323[4]
  i4322.lodBias = i4323[5]
  i4322.shadowCascades = i4323[6]
  i4322.shadowDistance = i4323[7]
  i4322.shadowmaskMode = i4323[8]
  i4322.shadowProjection = i4323[9]
  i4322.shadowResolution = i4323[10]
  i4322.softParticles = !!i4323[11]
  i4322.softVegetation = !!i4323[12]
  i4322.activeColorSpace = i4323[13]
  i4322.desiredColorSpace = i4323[14]
  i4322.masterTextureLimit = i4323[15]
  i4322.maxQueuedFrames = i4323[16]
  i4322.particleRaycastBudget = i4323[17]
  i4322.pixelLightCount = i4323[18]
  i4322.realtimeReflectionProbes = !!i4323[19]
  i4322.shadowCascade2Split = i4323[20]
  i4322.shadowCascade4Split = new pc.Vec3( i4323[21], i4323[22], i4323[23] )
  i4322.streamingMipmapsActive = !!i4323[24]
  i4322.vSyncCount = i4323[25]
  i4322.asyncUploadBufferSize = i4323[26]
  i4322.asyncUploadTimeSlice = i4323[27]
  i4322.billboardsFaceCameraPosition = !!i4323[28]
  i4322.shadowNearPlaneOffset = i4323[29]
  i4322.streamingMipmapsMemoryBudget = i4323[30]
  i4322.maximumLODLevel = i4323[31]
  i4322.streamingMipmapsAddAllCameras = !!i4323[32]
  i4322.streamingMipmapsMaxLevelReduction = i4323[33]
  i4322.streamingMipmapsRenderersPerFrame = i4323[34]
  i4322.resolutionScalingFixedDPIFactor = i4323[35]
  i4322.streamingMipmapsMaxFileIORequests = i4323[36]
  i4322.currentQualityLevel = i4323[37]
  return i4322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i4330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i4331 = data
  i4330.name = i4331[0]
  var i4333 = i4331[1]
  var i4332 = []
  for(var i = 0; i < i4333.length; i += 1) {
    i4332.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i4333[i + 0]) );
  }
  i4330.tos = i4332
  var i4335 = i4331[2]
  var i4334 = []
  for(var i = 0; i < i4335.length; i += 1) {
    i4334.push( i4335[i + 0] );
  }
  i4330.constant = i4334
  i4330.isValid = !!i4331[3]
  i4330.isHuman = !!i4331[4]
  i4330.hasRootMotion = !!i4331[5]
  return i4330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i4338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i4339 = data
  i4338.hash = i4339[0]
  i4338.path = i4339[1]
  return i4338
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i4342 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i4343 = data
  i4342.weight = i4343[0]
  i4342.vertices = i4343[1]
  i4342.normals = i4343[2]
  i4342.tangents = i4343[3]
  return i4342
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i4344 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i4345 = data
  request.r(i4345[0], i4345[1], 0, i4344, 'm_ObjectArgument')
  i4344.m_ObjectArgumentAssemblyTypeName = i4345[2]
  i4344.m_IntArgument = i4345[3]
  i4344.m_FloatArgument = i4345[4]
  i4344.m_StringArgument = i4345[5]
  i4344.m_BoolArgument = !!i4345[6]
  return i4344
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i4346 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i4347 = data
  i4346.m_GlyphIndex = i4347[0]
  i4346.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i4347[1], i4346.m_GlyphValueRecord)
  return i4346
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i4348 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i4349 = data
  i4348.m_XCoordinate = i4349[0]
  i4348.m_YCoordinate = i4349[1]
  return i4348
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i4350 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i4351 = data
  i4350.m_XPositionAdjustment = i4351[0]
  i4350.m_YPositionAdjustment = i4351[1]
  return i4350
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i4352 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i4353 = data
  i4352.xPlacement = i4353[0]
  i4352.yPlacement = i4353[1]
  i4352.xAdvance = i4353[2]
  i4352.yAdvance = i4353[3]
  return i4352
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i4354 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i4355 = data
  i4354.m_XPlacement = i4355[0]
  i4354.m_YPlacement = i4355[1]
  i4354.m_XAdvance = i4355[2]
  i4354.m_YAdvance = i4355[3]
  return i4354
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.SphereCollider":{"center":0,"radius":3,"enabled":4,"isTrigger":5,"material":6},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"68":[69],"70":[69],"71":[69],"72":[69],"73":[69],"74":[69],"75":[46],"76":[51],"77":[11],"78":[11],"79":[11],"80":[11],"81":[11],"82":[11],"83":[84],"85":[84],"86":[84],"87":[84],"88":[84],"89":[84],"90":[84],"91":[84],"92":[84],"93":[84],"94":[84],"95":[84],"96":[84],"97":[51],"98":[5],"99":[100],"101":[100],"18":[17],"22":[19],"102":[17],"103":[5,17],"30":[17,24],"104":[17],"105":[24,17],"106":[5],"107":[24,17],"108":[17],"109":[110],"111":[110],"112":[110],"113":[17],"114":[17],"20":[18],"25":[24,17],"115":[17],"19":[18],"116":[17],"117":[17],"118":[17],"119":[17],"120":[17],"121":[17],"122":[17],"29":[17],"123":[17],"124":[24,17],"125":[17],"126":[17],"127":[17],"128":[17],"129":[24,17],"130":[17],"131":[14],"132":[14],"15":[14],"133":[14],"134":[51],"135":[51]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.Material","UnityEngine.MeshCollider","UnityEngine.BoxCollider","UnityEngine.CapsuleCollider","UnityEngine.SphereCollider","UnityEngine.Rigidbody","UnityEngine.Cubemap","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Light","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.MonoBehaviour","Playable.ResponsiveCanvasScaler","Joystick","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","JumpButton","UnityEngine.UI.Button","UnityEngine.UI.Mask","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","TutController","HideOnPointer","DG.Tweening.DOTweenAnimation","CharacterMotor","CharacterInput","GroundChecker","CharacterRotation","CharacterAnimation","UnityEngine.Animator","CharacterCollect","UnityEngine.AnimatorOverrideController","UnityEngine.AudioSource","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.SkinnedMeshRenderer","UnityEngine.SpriteRenderer","CameraFollow","CameraLook","InputManager","UnityEngine.Camera","UnityEngine.AudioListener","GameController","LunaController","Gift","AudioController","UnityEngine.AudioClip","SoundHint","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","UnityEditor.Animations.BlendTree","UnityEngine.AnimationClip","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.60f1";

Deserializers.productName = "SBFM_V01";

Deserializers.lunaInitializationTime = "09/08/2026 04:34:02";

Deserializers.lunaDaysRunning = "108.3";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "FSAHM_V02_HoaiTT_HuyNQ";

Deserializers.lunaAppID = "42700";

Deserializers.projectId = "1cbfda1e906e7db4a9fd3c53e24fceff";

Deserializers.packagesInfo = "com.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "True";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1675";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4757";

Deserializers.runtimeAnalysisExcludedModules = "physics2d";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "True";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.3D-Project";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "2d97988a-24c6-4d27-a2fe-a5a7d42a1103";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

