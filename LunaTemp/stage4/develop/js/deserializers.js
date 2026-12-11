var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i744 = root || request.c( 'UnityEngine.JointSpring' )
  var i745 = data
  i744.spring = i745[0]
  i744.damper = i745[1]
  i744.targetPosition = i745[2]
  return i744
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i746 = root || request.c( 'UnityEngine.JointMotor' )
  var i747 = data
  i746.m_TargetVelocity = i747[0]
  i746.m_Force = i747[1]
  i746.m_FreeSpin = i747[2]
  return i746
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i748 = root || request.c( 'UnityEngine.JointLimits' )
  var i749 = data
  i748.m_Min = i749[0]
  i748.m_Max = i749[1]
  i748.m_Bounciness = i749[2]
  i748.m_BounceMinVelocity = i749[3]
  i748.m_ContactDistance = i749[4]
  i748.minBounce = i749[5]
  i748.maxBounce = i749[6]
  return i748
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i750 = root || request.c( 'UnityEngine.JointDrive' )
  var i751 = data
  i750.m_PositionSpring = i751[0]
  i750.m_PositionDamper = i751[1]
  i750.m_MaximumForce = i751[2]
  i750.m_UseAcceleration = i751[3]
  return i750
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i752 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i753 = data
  i752.m_Spring = i753[0]
  i752.m_Damper = i753[1]
  return i752
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i754 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i755 = data
  i754.m_Limit = i755[0]
  i754.m_Bounciness = i755[1]
  i754.m_ContactDistance = i755[2]
  return i754
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i756 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i757 = data
  i756.m_ExtremumSlip = i757[0]
  i756.m_ExtremumValue = i757[1]
  i756.m_AsymptoteSlip = i757[2]
  i756.m_AsymptoteValue = i757[3]
  i756.m_Stiffness = i757[4]
  return i756
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i758 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i759 = data
  i758.m_LowerAngle = i759[0]
  i758.m_UpperAngle = i759[1]
  return i758
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i761 = data
  i760.m_MotorSpeed = i761[0]
  i760.m_MaximumMotorTorque = i761[1]
  return i760
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i763 = data
  i762.m_DampingRatio = i763[0]
  i762.m_Frequency = i763[1]
  i762.m_Angle = i763[2]
  return i762
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i765 = data
  i764.m_LowerTranslation = i765[0]
  i764.m_UpperTranslation = i765[1]
  return i764
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i767 = data
  i766.name = i767[0]
  i766.width = i767[1]
  i766.height = i767[2]
  i766.mipmapCount = i767[3]
  i766.anisoLevel = i767[4]
  i766.filterMode = i767[5]
  i766.hdr = !!i767[6]
  i766.format = i767[7]
  i766.wrapMode = i767[8]
  i766.alphaIsTransparency = !!i767[9]
  i766.alphaSource = i767[10]
  i766.graphicsFormat = i767[11]
  i766.sRGBTexture = !!i767[12]
  i766.desiredColorSpace = i767[13]
  i766.wrapU = i767[14]
  i766.wrapV = i767[15]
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

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i801 = data
  i800.name = i801[0]
  i800.halfPrecision = !!i801[1]
  i800.useSimplification = !!i801[2]
  i800.useUInt32IndexFormat = !!i801[3]
  i800.vertexCount = i801[4]
  i800.aabb = i801[5]
  var i803 = i801[6]
  var i802 = []
  for(var i = 0; i < i803.length; i += 1) {
    i802.push( !!i803[i + 0] );
  }
  i800.streams = i802
  i800.vertices = i801[7]
  var i805 = i801[8]
  var i804 = []
  for(var i = 0; i < i805.length; i += 1) {
    i804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i805[i + 0]) );
  }
  i800.subMeshes = i804
  var i807 = i801[9]
  var i806 = []
  for(var i = 0; i < i807.length; i += 16) {
    i806.push( new pc.Mat4().setData(i807[i + 0], i807[i + 1], i807[i + 2], i807[i + 3],  i807[i + 4], i807[i + 5], i807[i + 6], i807[i + 7],  i807[i + 8], i807[i + 9], i807[i + 10], i807[i + 11],  i807[i + 12], i807[i + 13], i807[i + 14], i807[i + 15]) );
  }
  i800.bindposes = i806
  var i809 = i801[10]
  var i808 = []
  for(var i = 0; i < i809.length; i += 1) {
    i808.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i809[i + 0]) );
  }
  i800.blendShapes = i808
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i815 = data
  i814.triangles = i815[0]
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i821 = data
  i820.name = i821[0]
  var i823 = i821[1]
  var i822 = []
  for(var i = 0; i < i823.length; i += 1) {
    i822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i823[i + 0]) );
  }
  i820.frames = i822
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i824 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i825 = data
  i824.name = i825[0]
  i824.atlasId = i825[1]
  i824.mipmapCount = i825[2]
  i824.hdr = !!i825[3]
  i824.size = i825[4]
  i824.anisoLevel = i825[5]
  i824.filterMode = i825[6]
  var i827 = i825[7]
  var i826 = []
  for(var i = 0; i < i827.length; i += 4) {
    i826.push( UnityEngine.Rect.MinMaxRect(i827[i + 0], i827[i + 1], i827[i + 2], i827[i + 3]) );
  }
  i824.rects = i826
  i824.wrapU = i825[8]
  i824.wrapV = i825[9]
  return i824
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i831 = data
  i830.name = i831[0]
  i830.index = i831[1]
  i830.startup = !!i831[2]
  return i830
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i832 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i833 = data
  request.r(i833[0], i833[1], 0, i832, 'm_FirstSelected')
  i832.m_sendNavigationEvents = !!i833[2]
  i832.m_DragThreshold = i833[3]
  return i832
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i834 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i835 = data
  i834.m_HorizontalAxis = i835[0]
  i834.m_VerticalAxis = i835[1]
  i834.m_SubmitButton = i835[2]
  i834.m_CancelButton = i835[3]
  i834.m_InputActionsPerSecond = i835[4]
  i834.m_RepeatDelay = i835[5]
  i834.m_ForceModuleActive = !!i835[6]
  i834.m_SendPointerHoverToParent = !!i835[7]
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i837 = data
  i836.name = i837[0]
  i836.tagId = i837[1]
  i836.enabled = !!i837[2]
  i836.isStatic = !!i837[3]
  i836.layer = i837[4]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i839 = data
  i838.pivot = new pc.Vec2( i839[0], i839[1] )
  i838.anchorMin = new pc.Vec2( i839[2], i839[3] )
  i838.anchorMax = new pc.Vec2( i839[4], i839[5] )
  i838.sizeDelta = new pc.Vec2( i839[6], i839[7] )
  i838.anchoredPosition3D = new pc.Vec3( i839[8], i839[9], i839[10] )
  i838.rotation = new pc.Quat(i839[11], i839[12], i839[13], i839[14])
  i838.scale = new pc.Vec3( i839[15], i839[16], i839[17] )
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i841 = data
  i840.planeDistance = i841[0]
  i840.referencePixelsPerUnit = i841[1]
  i840.isFallbackOverlay = !!i841[2]
  i840.renderMode = i841[3]
  i840.renderOrder = i841[4]
  i840.sortingLayerName = i841[5]
  i840.sortingOrder = i841[6]
  i840.scaleFactor = i841[7]
  request.r(i841[8], i841[9], 0, i840, 'worldCamera')
  i840.overrideSorting = !!i841[10]
  i840.pixelPerfect = !!i841[11]
  i840.targetDisplay = i841[12]
  i840.overridePixelPerfect = !!i841[13]
  i840.enabled = !!i841[14]
  return i840
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i842 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i843 = data
  i842.m_UiScaleMode = i843[0]
  i842.m_ReferencePixelsPerUnit = i843[1]
  i842.m_ScaleFactor = i843[2]
  i842.m_ReferenceResolution = new pc.Vec2( i843[3], i843[4] )
  i842.m_ScreenMatchMode = i843[5]
  i842.m_MatchWidthOrHeight = i843[6]
  i842.m_PhysicalUnit = i843[7]
  i842.m_FallbackScreenDPI = i843[8]
  i842.m_DefaultSpriteDPI = i843[9]
  i842.m_DynamicPixelsPerUnit = i843[10]
  i842.m_PresetInfoIsWorld = !!i843[11]
  return i842
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i844 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i845 = data
  i844.m_IgnoreReversedGraphics = !!i845[0]
  i844.m_BlockingObjects = i845[1]
  i844.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i845[2] )
  return i844
}

Deserializers["Playable.ResponsiveCanvasScaler"] = function (request, data, root) {
  var i846 = root || request.c( 'Playable.ResponsiveCanvasScaler' )
  var i847 = data
  i846._referenceResolution = new pc.Vec2( i847[0], i847[1] )
  i846._portraitMatch = i847[2]
  i846._landscapeMatch = i847[3]
  i846._squareMatch = i847[4]
  i846._portraitAspectThreshold = i847[5]
  i846._landscapeAspectThreshold = i847[6]
  i846._aspectEpsilon = i847[7]
  return i846
}

Deserializers["Joystick"] = function (request, data, root) {
  var i848 = root || request.c( 'Joystick' )
  var i849 = data
  request.r(i849[0], i849[1], 0, i848, 'background')
  request.r(i849[2], i849[3], 0, i848, 'joy')
  i848.deadZone = i849[4]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i851 = data
  i850.cullTransparentMesh = !!i851[0]
  return i850
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i852 = root || request.c( 'UnityEngine.UI.Image' )
  var i853 = data
  request.r(i853[0], i853[1], 0, i852, 'm_Sprite')
  i852.m_Type = i853[2]
  i852.m_PreserveAspect = !!i853[3]
  i852.m_FillCenter = !!i853[4]
  i852.m_FillMethod = i853[5]
  i852.m_FillAmount = i853[6]
  i852.m_FillClockwise = !!i853[7]
  i852.m_FillOrigin = i853[8]
  i852.m_UseSpriteMesh = !!i853[9]
  i852.m_PixelsPerUnitMultiplier = i853[10]
  request.r(i853[11], i853[12], 0, i852, 'm_Material')
  i852.m_Maskable = !!i853[13]
  i852.m_Color = new pc.Color(i853[14], i853[15], i853[16], i853[17])
  i852.m_RaycastTarget = !!i853[18]
  i852.m_RaycastPadding = new pc.Vec4( i853[19], i853[20], i853[21], i853[22] )
  return i852
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i854 = root || request.c( 'UnityEngine.UI.Button' )
  var i855 = data
  i854.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i855[0], i854.m_OnClick)
  i854.m_Navigation = request.d('UnityEngine.UI.Navigation', i855[1], i854.m_Navigation)
  i854.m_Transition = i855[2]
  i854.m_Colors = request.d('UnityEngine.UI.ColorBlock', i855[3], i854.m_Colors)
  i854.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i855[4], i854.m_SpriteState)
  i854.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i855[5], i854.m_AnimationTriggers)
  i854.m_Interactable = !!i855[6]
  request.r(i855[7], i855[8], 0, i854, 'm_TargetGraphic')
  return i854
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i856 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i857 = data
  i856.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i857[0], i856.m_PersistentCalls)
  return i856
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i858 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i859 = data
  var i861 = i859[0]
  var i860 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i861.length; i += 1) {
    i860.add(request.d('UnityEngine.Events.PersistentCall', i861[i + 0]));
  }
  i858.m_Calls = i860
  return i858
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i864 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i865 = data
  request.r(i865[0], i865[1], 0, i864, 'm_Target')
  i864.m_TargetAssemblyTypeName = i865[2]
  i864.m_MethodName = i865[3]
  i864.m_Mode = i865[4]
  i864.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i865[5], i864.m_Arguments)
  i864.m_CallState = i865[6]
  return i864
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i866 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i867 = data
  i866.m_Mode = i867[0]
  i866.m_WrapAround = !!i867[1]
  request.r(i867[2], i867[3], 0, i866, 'm_SelectOnUp')
  request.r(i867[4], i867[5], 0, i866, 'm_SelectOnDown')
  request.r(i867[6], i867[7], 0, i866, 'm_SelectOnLeft')
  request.r(i867[8], i867[9], 0, i866, 'm_SelectOnRight')
  return i866
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i868 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i869 = data
  i868.m_NormalColor = new pc.Color(i869[0], i869[1], i869[2], i869[3])
  i868.m_HighlightedColor = new pc.Color(i869[4], i869[5], i869[6], i869[7])
  i868.m_PressedColor = new pc.Color(i869[8], i869[9], i869[10], i869[11])
  i868.m_SelectedColor = new pc.Color(i869[12], i869[13], i869[14], i869[15])
  i868.m_DisabledColor = new pc.Color(i869[16], i869[17], i869[18], i869[19])
  i868.m_ColorMultiplier = i869[20]
  i868.m_FadeDuration = i869[21]
  return i868
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i870 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i871 = data
  request.r(i871[0], i871[1], 0, i870, 'm_HighlightedSprite')
  request.r(i871[2], i871[3], 0, i870, 'm_PressedSprite')
  request.r(i871[4], i871[5], 0, i870, 'm_SelectedSprite')
  request.r(i871[6], i871[7], 0, i870, 'm_DisabledSprite')
  return i870
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i872 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i873 = data
  i872.m_NormalTrigger = i873[0]
  i872.m_HighlightedTrigger = i873[1]
  i872.m_PressedTrigger = i873[2]
  i872.m_SelectedTrigger = i873[3]
  i872.m_DisabledTrigger = i873[4]
  return i872
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i874 = root || request.c( 'JumpButton' )
  var i875 = data
  request.r(i875[0], i875[1], 0, i874, 'button')
  return i874
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i876 = root || request.c( 'UnityEngine.UI.Mask' )
  var i877 = data
  i876.m_ShowMaskGraphic = !!i877[0]
  return i876
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i878 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i879 = data
  i878.m_hasFontAssetChanged = !!i879[0]
  request.r(i879[1], i879[2], 0, i878, 'm_baseMaterial')
  i878.m_maskOffset = new pc.Vec4( i879[3], i879[4], i879[5], i879[6] )
  i878.m_text = i879[7]
  i878.m_isRightToLeft = !!i879[8]
  request.r(i879[9], i879[10], 0, i878, 'm_fontAsset')
  request.r(i879[11], i879[12], 0, i878, 'm_sharedMaterial')
  var i881 = i879[13]
  var i880 = []
  for(var i = 0; i < i881.length; i += 2) {
  request.r(i881[i + 0], i881[i + 1], 2, i880, '')
  }
  i878.m_fontSharedMaterials = i880
  request.r(i879[14], i879[15], 0, i878, 'm_fontMaterial')
  var i883 = i879[16]
  var i882 = []
  for(var i = 0; i < i883.length; i += 2) {
  request.r(i883[i + 0], i883[i + 1], 2, i882, '')
  }
  i878.m_fontMaterials = i882
  i878.m_fontColor32 = UnityEngine.Color32.ConstructColor(i879[17], i879[18], i879[19], i879[20])
  i878.m_fontColor = new pc.Color(i879[21], i879[22], i879[23], i879[24])
  i878.m_enableVertexGradient = !!i879[25]
  i878.m_colorMode = i879[26]
  i878.m_fontColorGradient = request.d('TMPro.VertexGradient', i879[27], i878.m_fontColorGradient)
  request.r(i879[28], i879[29], 0, i878, 'm_fontColorGradientPreset')
  request.r(i879[30], i879[31], 0, i878, 'm_spriteAsset')
  i878.m_tintAllSprites = !!i879[32]
  request.r(i879[33], i879[34], 0, i878, 'm_StyleSheet')
  i878.m_TextStyleHashCode = i879[35]
  i878.m_overrideHtmlColors = !!i879[36]
  i878.m_faceColor = UnityEngine.Color32.ConstructColor(i879[37], i879[38], i879[39], i879[40])
  i878.m_fontSize = i879[41]
  i878.m_fontSizeBase = i879[42]
  i878.m_fontWeight = i879[43]
  i878.m_enableAutoSizing = !!i879[44]
  i878.m_fontSizeMin = i879[45]
  i878.m_fontSizeMax = i879[46]
  i878.m_fontStyle = i879[47]
  i878.m_HorizontalAlignment = i879[48]
  i878.m_VerticalAlignment = i879[49]
  i878.m_textAlignment = i879[50]
  i878.m_characterSpacing = i879[51]
  i878.m_characterHorizontalScale = i879[52]
  i878.m_wordSpacing = i879[53]
  i878.m_lineSpacing = i879[54]
  i878.m_lineSpacingMax = i879[55]
  i878.m_paragraphSpacing = i879[56]
  i878.m_charWidthMaxAdj = i879[57]
  i878.m_TextWrappingMode = i879[58]
  i878.m_wordWrappingRatios = i879[59]
  i878.m_overflowMode = i879[60]
  request.r(i879[61], i879[62], 0, i878, 'm_linkedTextComponent')
  request.r(i879[63], i879[64], 0, i878, 'parentLinkedComponent')
  i878.m_enableKerning = !!i879[65]
  var i885 = i879[66]
  var i884 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i885.length; i += 1) {
    i884.add(i885[i + 0]);
  }
  i878.m_ActiveFontFeatures = i884
  i878.m_enableExtraPadding = !!i879[67]
  i878.checkPaddingRequired = !!i879[68]
  i878.m_isRichText = !!i879[69]
  i878.m_parseCtrlCharacters = !!i879[70]
  i878.m_isOrthographic = !!i879[71]
  i878.m_isCullingEnabled = !!i879[72]
  i878.m_horizontalMapping = i879[73]
  i878.m_verticalMapping = i879[74]
  i878.m_uvLineOffset = i879[75]
  i878.m_geometrySortingOrder = i879[76]
  i878.m_IsTextObjectScaleStatic = !!i879[77]
  i878.m_VertexBufferAutoSizeReduction = !!i879[78]
  i878.m_useMaxVisibleDescender = !!i879[79]
  i878.m_pageToDisplay = i879[80]
  i878.m_margin = new pc.Vec4( i879[81], i879[82], i879[83], i879[84] )
  i878.m_isUsingLegacyAnimationComponent = !!i879[85]
  i878.m_isVolumetricText = !!i879[86]
  request.r(i879[87], i879[88], 0, i878, 'm_Material')
  i878.m_EmojiFallbackSupport = !!i879[89]
  i878.m_Maskable = !!i879[90]
  i878.m_Color = new pc.Color(i879[91], i879[92], i879[93], i879[94])
  i878.m_RaycastTarget = !!i879[95]
  i878.m_RaycastPadding = new pc.Vec4( i879[96], i879[97], i879[98], i879[99] )
  return i878
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i888 = root || request.c( 'TMPro.VertexGradient' )
  var i889 = data
  i888.topLeft = new pc.Color(i889[0], i889[1], i889[2], i889[3])
  i888.topRight = new pc.Color(i889[4], i889[5], i889[6], i889[7])
  i888.bottomLeft = new pc.Color(i889[8], i889[9], i889[10], i889[11])
  i888.bottomRight = new pc.Color(i889[12], i889[13], i889[14], i889[15])
  return i888
}

Deserializers["TutController"] = function (request, data, root) {
  var i892 = root || request.c( 'TutController' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'tutScene')
  request.r(i893[2], i893[3], 0, i892, 'startTut')
  request.r(i893[4], i893[5], 0, i892, 'playTut')
  request.r(i893[6], i893[7], 0, i892, 'farTut')
  request.r(i893[8], i893[9], 0, i892, 'failTut')
  return i892
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i894 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i895 = data
  i894.targetIsSelf = !!i895[0]
  request.r(i895[1], i895[2], 0, i894, 'targetGO')
  i894.tweenTargetIsTargetGO = !!i895[3]
  i894.delay = i895[4]
  i894.duration = i895[5]
  i894.easeType = i895[6]
  i894.easeCurve = new pc.AnimationCurve( { keys_flow: i895[7] } )
  i894.loopType = i895[8]
  i894.loops = i895[9]
  i894.id = i895[10]
  i894.isRelative = !!i895[11]
  i894.isFrom = !!i895[12]
  i894.isIndependentUpdate = !!i895[13]
  i894.autoKill = !!i895[14]
  i894.autoGenerate = !!i895[15]
  i894.isActive = !!i895[16]
  i894.isValid = !!i895[17]
  request.r(i895[18], i895[19], 0, i894, 'target')
  i894.animationType = i895[20]
  i894.targetType = i895[21]
  i894.forcedTargetType = i895[22]
  i894.autoPlay = !!i895[23]
  i894.useTargetAsV3 = !!i895[24]
  i894.endValueFloat = i895[25]
  i894.endValueV3 = new pc.Vec3( i895[26], i895[27], i895[28] )
  i894.endValueV2 = new pc.Vec2( i895[29], i895[30] )
  i894.endValueColor = new pc.Color(i895[31], i895[32], i895[33], i895[34])
  i894.endValueString = i895[35]
  i894.endValueRect = UnityEngine.Rect.MinMaxRect(i895[36], i895[37], i895[38], i895[39])
  request.r(i895[40], i895[41], 0, i894, 'endValueTransform')
  i894.optionalBool0 = !!i895[42]
  i894.optionalBool1 = !!i895[43]
  i894.optionalFloat0 = i895[44]
  i894.optionalInt0 = i895[45]
  i894.optionalRotationMode = i895[46]
  i894.optionalScrambleMode = i895[47]
  i894.optionalShakeRandomnessMode = i895[48]
  i894.optionalString = i895[49]
  i894.updateType = i895[50]
  i894.isSpeedBased = !!i895[51]
  i894.hasOnStart = !!i895[52]
  i894.hasOnPlay = !!i895[53]
  i894.hasOnUpdate = !!i895[54]
  i894.hasOnStepComplete = !!i895[55]
  i894.hasOnComplete = !!i895[56]
  i894.hasOnTweenCreated = !!i895[57]
  i894.hasOnRewind = !!i895[58]
  i894.onStart = request.d('UnityEngine.Events.UnityEvent', i895[59], i894.onStart)
  i894.onPlay = request.d('UnityEngine.Events.UnityEvent', i895[60], i894.onPlay)
  i894.onUpdate = request.d('UnityEngine.Events.UnityEvent', i895[61], i894.onUpdate)
  i894.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i895[62], i894.onStepComplete)
  i894.onComplete = request.d('UnityEngine.Events.UnityEvent', i895[63], i894.onComplete)
  i894.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i895[64], i894.onTweenCreated)
  i894.onRewind = request.d('UnityEngine.Events.UnityEvent', i895[65], i894.onRewind)
  return i894
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i896 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i897 = data
  i896.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i897[0], i896.m_PersistentCalls)
  return i896
}

Deserializers["HideOnPointer"] = function (request, data, root) {
  var i898 = root || request.c( 'HideOnPointer' )
  var i899 = data
  i898.OnPointerDownEvent = request.d('System.Action', i899[0], i898.OnPointerDownEvent)
  return i898
}

Deserializers["System.Action"] = function (request, data, root) {
  var i900 = root || request.c( 'System.Action' )
  var i901 = data
  return i900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i903 = data
  i902.m_Alpha = i903[0]
  i902.m_Interactable = !!i903[1]
  i902.m_BlocksRaycasts = !!i903[2]
  i902.m_IgnoreParentGroups = !!i903[3]
  i902.enabled = !!i903[4]
  return i902
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i904 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i905 = data
  i904.m_StartCorner = i905[0]
  i904.m_StartAxis = i905[1]
  i904.m_CellSize = new pc.Vec2( i905[2], i905[3] )
  i904.m_Spacing = new pc.Vec2( i905[4], i905[5] )
  i904.m_Constraint = i905[6]
  i904.m_ConstraintCount = i905[7]
  i904.m_Padding = UnityEngine.RectOffset.FromPaddings(i905[8], i905[9], i905[10], i905[11])
  i904.m_ChildAlignment = i905[12]
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i907 = data
  i906.center = new pc.Vec3( i907[0], i907[1], i907[2] )
  i906.size = new pc.Vec3( i907[3], i907[4], i907[5] )
  i906.enabled = !!i907[6]
  i906.isTrigger = !!i907[7]
  request.r(i907[8], i907[9], 0, i906, 'material')
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i909 = data
  i908.mass = i909[0]
  i908.drag = i909[1]
  i908.angularDrag = i909[2]
  i908.useGravity = !!i909[3]
  i908.isKinematic = !!i909[4]
  i908.constraints = i909[5]
  i908.maxAngularVelocity = i909[6]
  i908.collisionDetectionMode = i909[7]
  i908.interpolation = i909[8]
  return i908
}

Deserializers["Gift"] = function (request, data, root) {
  var i910 = root || request.c( 'Gift' )
  var i911 = data
  i910.collectDone = !!i911[0]
  var i913 = i911[1]
  var i912 = new (System.Collections.Generic.List$1(Bridge.ns('Hint')))
  for(var i = 0; i < i913.length; i += 2) {
  request.r(i913[i + 0], i913[i + 1], 1, i912, '')
  }
  i910.hints = i912
  request.r(i911[2], i911[3], 0, i910, 'collectSound')
  request.r(i911[4], i911[5], 0, i910, 'collectEffect')
  request.r(i911[6], i911[7], 0, i910, 'arrow')
  i910.keepModelOnCollect = !!i911[8]
  request.r(i911[9], i911[10], 0, i910, 'checkmark')
  i910.idleBobHeight = i911[11]
  return i910
}

Deserializers["SoundHint"] = function (request, data, root) {
  var i916 = root || request.c( 'SoundHint' )
  var i917 = data
  request.r(i917[0], i917[1], 0, i916, 'Sound')
  request.r(i917[2], i917[3], 0, i916, 'Source')
  return i916
}

Deserializers["MonsterSelector"] = function (request, data, root) {
  var i918 = root || request.c( 'MonsterSelector' )
  var i919 = data
  i918.monsterIndex = i919[0]
  var i921 = i919[1]
  var i920 = []
  for(var i = 0; i < i921.length; i += 1) {
    i920.push( request.d('MonsterSelector+MonsterEntry', i921[i + 0]) );
  }
  i918.monsters = i920
  request.r(i919[2], i919[3], 0, i918, 'hudIcon')
  request.r(i919[4], i919[5], 0, i918, 'hudName')
  request.r(i919[6], i919[7], 0, i918, 'unlockIcon')
  i918.driveHud = !!i919[8]
  return i918
}

Deserializers["MonsterSelector+MonsterEntry"] = function (request, data, root) {
  var i924 = root || request.c( 'MonsterSelector+MonsterEntry' )
  var i925 = data
  i924.displayName = i925[0]
  request.r(i925[1], i925[2], 0, i924, 'model')
  request.r(i925[3], i925[4], 0, i924, 'icon')
  return i924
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

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i933 = data
  request.r(i933[0], i933[1], 0, i932, 'mesh')
  i932.meshCount = i933[2]
  i932.activeVertexStreamsCount = i933[3]
  i932.alignment = i933[4]
  i932.renderMode = i933[5]
  i932.sortMode = i933[6]
  i932.lengthScale = i933[7]
  i932.velocityScale = i933[8]
  i932.cameraVelocityScale = i933[9]
  i932.normalDirection = i933[10]
  i932.sortingFudge = i933[11]
  i932.minParticleSize = i933[12]
  i932.maxParticleSize = i933[13]
  i932.pivot = new pc.Vec3( i933[14], i933[15], i933[16] )
  request.r(i933[17], i933[18], 0, i932, 'trailMaterial')
  i932.applyActiveColorSpace = !!i933[19]
  i932.enabled = !!i933[20]
  request.r(i933[21], i933[22], 0, i932, 'sharedMaterial')
  var i935 = i933[23]
  var i934 = []
  for(var i = 0; i < i935.length; i += 2) {
  request.r(i935[i + 0], i935[i + 1], 2, i934, '')
  }
  i932.sharedMaterials = i934
  i932.receiveShadows = !!i933[24]
  i932.shadowCastingMode = i933[25]
  i932.sortingLayerID = i933[26]
  i932.sortingOrder = i933[27]
  i932.lightmapIndex = i933[28]
  i932.lightmapSceneIndex = i933[29]
  i932.lightmapScaleOffset = new pc.Vec4( i933[30], i933[31], i933[32], i933[33] )
  i932.lightProbeUsage = i933[34]
  i932.reflectionProbeUsage = i933[35]
  return i932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i936 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i937 = data
  i936.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i937[0], i936.main)
  i936.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i937[1], i936.colorBySpeed)
  i936.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i937[2], i936.colorOverLifetime)
  i936.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i937[3], i936.emission)
  i936.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i937[4], i936.rotationBySpeed)
  i936.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i937[5], i936.rotationOverLifetime)
  i936.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i937[6], i936.shape)
  i936.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i937[7], i936.sizeBySpeed)
  i936.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i937[8], i936.sizeOverLifetime)
  i936.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i937[9], i936.textureSheetAnimation)
  i936.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i937[10], i936.velocityOverLifetime)
  i936.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i937[11], i936.noise)
  i936.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i937[12], i936.inheritVelocity)
  i936.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i937[13], i936.forceOverLifetime)
  i936.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i937[14], i936.limitVelocityOverLifetime)
  i936.useAutoRandomSeed = !!i937[15]
  i936.randomSeed = i937[16]
  return i936
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i938 = root || new pc.ParticleSystemMain()
  var i939 = data
  i938.duration = i939[0]
  i938.loop = !!i939[1]
  i938.prewarm = !!i939[2]
  i938.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[3], i938.startDelay)
  i938.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[4], i938.startLifetime)
  i938.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[5], i938.startSpeed)
  i938.startSize3D = !!i939[6]
  i938.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[7], i938.startSizeX)
  i938.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[8], i938.startSizeY)
  i938.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[9], i938.startSizeZ)
  i938.startRotation3D = !!i939[10]
  i938.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[11], i938.startRotationX)
  i938.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[12], i938.startRotationY)
  i938.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[13], i938.startRotationZ)
  i938.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i939[14], i938.startColor)
  i938.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i939[15], i938.gravityModifier)
  i938.simulationSpace = i939[16]
  request.r(i939[17], i939[18], 0, i938, 'customSimulationSpace')
  i938.simulationSpeed = i939[19]
  i938.useUnscaledTime = !!i939[20]
  i938.scalingMode = i939[21]
  i938.playOnAwake = !!i939[22]
  i938.maxParticles = i939[23]
  i938.emitterVelocityMode = i939[24]
  i938.stopAction = i939[25]
  return i938
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i940 = root || new pc.MinMaxCurve()
  var i941 = data
  i940.mode = i941[0]
  i940.curveMin = new pc.AnimationCurve( { keys_flow: i941[1] } )
  i940.curveMax = new pc.AnimationCurve( { keys_flow: i941[2] } )
  i940.curveMultiplier = i941[3]
  i940.constantMin = i941[4]
  i940.constantMax = i941[5]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i942 = root || new pc.MinMaxGradient()
  var i943 = data
  i942.mode = i943[0]
  i942.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i943[1], i942.gradientMin)
  i942.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i943[2], i942.gradientMax)
  i942.colorMin = new pc.Color(i943[3], i943[4], i943[5], i943[6])
  i942.colorMax = new pc.Color(i943[7], i943[8], i943[9], i943[10])
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i945 = data
  i944.mode = i945[0]
  var i947 = i945[1]
  var i946 = []
  for(var i = 0; i < i947.length; i += 1) {
    i946.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i947[i + 0]) );
  }
  i944.colorKeys = i946
  var i949 = i945[2]
  var i948 = []
  for(var i = 0; i < i949.length; i += 1) {
    i948.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i949[i + 0]) );
  }
  i944.alphaKeys = i948
  return i944
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i950 = root || new pc.ParticleSystemColorBySpeed()
  var i951 = data
  i950.enabled = !!i951[0]
  i950.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i951[1], i950.color)
  i950.range = new pc.Vec2( i951[2], i951[3] )
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i955 = data
  i954.color = new pc.Color(i955[0], i955[1], i955[2], i955[3])
  i954.time = i955[4]
  return i954
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i959 = data
  i958.alpha = i959[0]
  i958.time = i959[1]
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i960 = root || new pc.ParticleSystemColorOverLifetime()
  var i961 = data
  i960.enabled = !!i961[0]
  i960.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i961[1], i960.color)
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i962 = root || new pc.ParticleSystemEmitter()
  var i963 = data
  i962.enabled = !!i963[0]
  i962.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[1], i962.rateOverTime)
  i962.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i963[2], i962.rateOverDistance)
  var i965 = i963[3]
  var i964 = []
  for(var i = 0; i < i965.length; i += 1) {
    i964.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i965[i + 0]) );
  }
  i962.bursts = i964
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i968 = root || new pc.ParticleSystemBurst()
  var i969 = data
  i968.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i969[0], i968.count)
  i968.cycleCount = i969[1]
  i968.minCount = i969[2]
  i968.maxCount = i969[3]
  i968.repeatInterval = i969[4]
  i968.time = i969[5]
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i970 = root || new pc.ParticleSystemRotationBySpeed()
  var i971 = data
  i970.enabled = !!i971[0]
  i970.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i971[1], i970.x)
  i970.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i971[2], i970.y)
  i970.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i971[3], i970.z)
  i970.separateAxes = !!i971[4]
  i970.range = new pc.Vec2( i971[5], i971[6] )
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i972 = root || new pc.ParticleSystemRotationOverLifetime()
  var i973 = data
  i972.enabled = !!i973[0]
  i972.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i973[1], i972.x)
  i972.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i973[2], i972.y)
  i972.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i973[3], i972.z)
  i972.separateAxes = !!i973[4]
  return i972
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i974 = root || new pc.ParticleSystemShape()
  var i975 = data
  i974.enabled = !!i975[0]
  i974.shapeType = i975[1]
  i974.randomDirectionAmount = i975[2]
  i974.sphericalDirectionAmount = i975[3]
  i974.randomPositionAmount = i975[4]
  i974.alignToDirection = !!i975[5]
  i974.radius = i975[6]
  i974.radiusMode = i975[7]
  i974.radiusSpread = i975[8]
  i974.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i975[9], i974.radiusSpeed)
  i974.radiusThickness = i975[10]
  i974.angle = i975[11]
  i974.length = i975[12]
  i974.boxThickness = new pc.Vec3( i975[13], i975[14], i975[15] )
  i974.meshShapeType = i975[16]
  request.r(i975[17], i975[18], 0, i974, 'mesh')
  request.r(i975[19], i975[20], 0, i974, 'meshRenderer')
  request.r(i975[21], i975[22], 0, i974, 'skinnedMeshRenderer')
  i974.useMeshMaterialIndex = !!i975[23]
  i974.meshMaterialIndex = i975[24]
  i974.useMeshColors = !!i975[25]
  i974.normalOffset = i975[26]
  i974.arc = i975[27]
  i974.arcMode = i975[28]
  i974.arcSpread = i975[29]
  i974.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i975[30], i974.arcSpeed)
  i974.donutRadius = i975[31]
  i974.position = new pc.Vec3( i975[32], i975[33], i975[34] )
  i974.rotation = new pc.Vec3( i975[35], i975[36], i975[37] )
  i974.scale = new pc.Vec3( i975[38], i975[39], i975[40] )
  return i974
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i976 = root || new pc.ParticleSystemSizeBySpeed()
  var i977 = data
  i976.enabled = !!i977[0]
  i976.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i977[1], i976.x)
  i976.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i977[2], i976.y)
  i976.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i977[3], i976.z)
  i976.separateAxes = !!i977[4]
  i976.range = new pc.Vec2( i977[5], i977[6] )
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i978 = root || new pc.ParticleSystemSizeOverLifetime()
  var i979 = data
  i978.enabled = !!i979[0]
  i978.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[1], i978.x)
  i978.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[2], i978.y)
  i978.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i979[3], i978.z)
  i978.separateAxes = !!i979[4]
  return i978
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i980 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i981 = data
  i980.enabled = !!i981[0]
  i980.mode = i981[1]
  i980.animation = i981[2]
  i980.numTilesX = i981[3]
  i980.numTilesY = i981[4]
  i980.useRandomRow = !!i981[5]
  i980.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i981[6], i980.frameOverTime)
  i980.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i981[7], i980.startFrame)
  i980.cycleCount = i981[8]
  i980.rowIndex = i981[9]
  i980.flipU = i981[10]
  i980.flipV = i981[11]
  i980.spriteCount = i981[12]
  var i983 = i981[13]
  var i982 = []
  for(var i = 0; i < i983.length; i += 2) {
  request.r(i983[i + 0], i983[i + 1], 2, i982, '')
  }
  i980.sprites = i982
  return i980
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i986 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i987 = data
  i986.enabled = !!i987[0]
  i986.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[1], i986.x)
  i986.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[2], i986.y)
  i986.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[3], i986.z)
  i986.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[4], i986.radial)
  i986.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[5], i986.speedModifier)
  i986.space = i987[6]
  i986.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[7], i986.orbitalX)
  i986.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[8], i986.orbitalY)
  i986.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[9], i986.orbitalZ)
  i986.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[10], i986.orbitalOffsetX)
  i986.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[11], i986.orbitalOffsetY)
  i986.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i987[12], i986.orbitalOffsetZ)
  return i986
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i988 = root || new pc.ParticleSystemNoise()
  var i989 = data
  i988.enabled = !!i989[0]
  i988.separateAxes = !!i989[1]
  i988.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[2], i988.strengthX)
  i988.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[3], i988.strengthY)
  i988.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[4], i988.strengthZ)
  i988.frequency = i989[5]
  i988.damping = !!i989[6]
  i988.octaveCount = i989[7]
  i988.octaveMultiplier = i989[8]
  i988.octaveScale = i989[9]
  i988.quality = i989[10]
  i988.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[11], i988.scrollSpeed)
  i988.scrollSpeedMultiplier = i989[12]
  i988.remapEnabled = !!i989[13]
  i988.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[14], i988.remapX)
  i988.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[15], i988.remapY)
  i988.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[16], i988.remapZ)
  i988.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[17], i988.positionAmount)
  i988.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[18], i988.rotationAmount)
  i988.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i989[19], i988.sizeAmount)
  return i988
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i990 = root || new pc.ParticleSystemInheritVelocity()
  var i991 = data
  i990.enabled = !!i991[0]
  i990.mode = i991[1]
  i990.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i991[2], i990.curve)
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i992 = root || new pc.ParticleSystemForceOverLifetime()
  var i993 = data
  i992.enabled = !!i993[0]
  i992.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i993[1], i992.x)
  i992.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i993[2], i992.y)
  i992.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i993[3], i992.z)
  i992.space = i993[4]
  i992.randomized = !!i993[5]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i994 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i995 = data
  i994.enabled = !!i995[0]
  i994.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[1], i994.limit)
  i994.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[2], i994.limitX)
  i994.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[3], i994.limitY)
  i994.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[4], i994.limitZ)
  i994.dampen = i995[5]
  i994.separateAxes = !!i995[6]
  i994.space = i995[7]
  i994.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i995[8], i994.drag)
  i994.multiplyDragByParticleSize = !!i995[9]
  i994.multiplyDragByParticleVelocity = !!i995[10]
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i997 = data
  i996.color = new pc.Color(i997[0], i997[1], i997[2], i997[3])
  request.r(i997[4], i997[5], 0, i996, 'sprite')
  i996.flipX = !!i997[6]
  i996.flipY = !!i997[7]
  i996.drawMode = i997[8]
  i996.size = new pc.Vec2( i997[9], i997[10] )
  i996.tileMode = i997[11]
  i996.adaptiveModeThreshold = i997[12]
  i996.maskInteraction = i997[13]
  i996.spriteSortPoint = i997[14]
  i996.enabled = !!i997[15]
  request.r(i997[16], i997[17], 0, i996, 'sharedMaterial')
  var i999 = i997[18]
  var i998 = []
  for(var i = 0; i < i999.length; i += 2) {
  request.r(i999[i + 0], i999[i + 1], 2, i998, '')
  }
  i996.sharedMaterials = i998
  i996.receiveShadows = !!i997[19]
  i996.shadowCastingMode = i997[20]
  i996.sortingLayerID = i997[21]
  i996.sortingOrder = i997[22]
  i996.lightmapIndex = i997[23]
  i996.lightmapSceneIndex = i997[24]
  i996.lightmapScaleOffset = new pc.Vec4( i997[25], i997[26], i997[27], i997[28] )
  i996.lightProbeUsage = i997[29]
  i996.reflectionProbeUsage = i997[30]
  return i996
}

Deserializers["CharacterMotor"] = function (request, data, root) {
  var i1000 = root || request.c( 'CharacterMotor' )
  var i1001 = data
  request.r(i1001[0], i1001[1], 0, i1000, 'characterInput')
  request.r(i1001[2], i1001[3], 0, i1000, 'cameraYawTransform')
  request.r(i1001[4], i1001[5], 0, i1000, '_arrow')
  i1000.moveSpeed = i1001[6]
  i1000.jumpHeight = i1001[7]
  request.r(i1001[8], i1001[9], 0, i1000, 'groundChecker')
  i1000.gravity = i1001[10]
  i1000.fallGravityMultiplier = i1001[11]
  i1000.maxFallSpeed = i1001[12]
  i1000.enableStepClimb = !!i1001[13]
  i1000.stepLayers = UnityEngine.LayerMask.FromIntegerValue( i1001[14] )
  i1000.maxStepHeight = i1001[15]
  i1000.stepCheckDistance = i1001[16]
  i1000.stepUpSpeed = i1001[17]
  i1000.stepUpAcceleration = i1001[18]
  i1000.minimumStepFacing = i1001[19]
  i1000.preventFallOff = !!i1001[20]
  i1000.edgeProbeDistance = i1001[21]
  i1000.maxDropDistance = i1001[22]
  i1000.freeDropHeight = i1001[23]
  i1000.minLandingNormalY = i1001[24]
  i1000.voidRespawnDepth = i1001[25]
  i1000.climbSpeed = i1001[26]
  i1000.ladderSnapStrength = i1001[27]
  request.r(i1001[28], i1001[29], 0, i1000, 'controller')
  i1000.autoRun = !!i1001[30]
  return i1000
}

Deserializers["CharacterRotation"] = function (request, data, root) {
  var i1002 = root || request.c( 'CharacterRotation' )
  var i1003 = data
  request.r(i1003[0], i1003[1], 0, i1002, 'motor')
  i1002.rotationSpeed = i1003[2]
  return i1002
}

Deserializers["CharacterAnimation"] = function (request, data, root) {
  var i1004 = root || request.c( 'CharacterAnimation' )
  var i1005 = data
  request.r(i1005[0], i1005[1], 0, i1004, 'animator')
  request.r(i1005[2], i1005[3], 0, i1004, 'motor')
  i1004.speedChangeRate = i1005[4]
  i1004.groundedGraceTime = i1005[5]
  i1004.jumpTakeoffTime = i1005[6]
  i1004.jumpApexTime = i1005[7]
  i1004.jumpLandReadyTime = i1005[8]
  i1004.jumpTimeSmoothing = i1005[9]
  return i1004
}

Deserializers["CharacterCollect"] = function (request, data, root) {
  var i1006 = root || request.c( 'CharacterCollect' )
  var i1007 = data
  request.r(i1007[0], i1007[1], 0, i1006, 'motor')
  request.r(i1007[2], i1007[3], 0, i1006, 'avatar')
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

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1011 = data
  request.r(i1011[0], i1011[1], 0, i1010, 'clip')
  request.r(i1011[2], i1011[3], 0, i1010, 'outputAudioMixerGroup')
  i1010.playOnAwake = !!i1011[4]
  i1010.loop = !!i1011[5]
  i1010.time = i1011[6]
  i1010.volume = i1011[7]
  i1010.pitch = i1011[8]
  i1010.enabled = !!i1011[9]
  return i1010
}

Deserializers["FootstepAudio"] = function (request, data, root) {
  var i1012 = root || request.c( 'FootstepAudio' )
  var i1013 = data
  request.r(i1013[0], i1013[1], 0, i1012, 'motor')
  request.r(i1013[2], i1013[3], 0, i1012, 'footstepClip')
  i1012.volume = i1013[4]
  i1012.pitchAtFullSpeed = i1013[5]
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1015 = data
  request.r(i1015[0], i1015[1], 0, i1014, 'animatorController')
  request.r(i1015[2], i1015[3], 0, i1014, 'avatar')
  i1014.updateMode = i1015[4]
  i1014.hasTransformHierarchy = !!i1015[5]
  i1014.applyRootMotion = !!i1015[6]
  var i1017 = i1015[7]
  var i1016 = []
  for(var i = 0; i < i1017.length; i += 2) {
  request.r(i1017[i + 0], i1017[i + 1], 2, i1016, '')
  }
  i1014.humanBones = i1016
  i1014.enabled = !!i1015[8]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i1020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i1021 = data
  request.r(i1021[0], i1021[1], 0, i1020, 'sharedMesh')
  var i1023 = i1021[2]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 2) {
  request.r(i1023[i + 0], i1023[i + 1], 2, i1022, '')
  }
  i1020.bones = i1022
  i1020.updateWhenOffscreen = !!i1021[3]
  i1020.localBounds = i1021[4]
  request.r(i1021[5], i1021[6], 0, i1020, 'rootBone')
  var i1025 = i1021[7]
  var i1024 = []
  for(var i = 0; i < i1025.length; i += 1) {
    i1024.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i1025[i + 0]) );
  }
  i1020.blendShapesWeights = i1024
  i1020.enabled = !!i1021[8]
  request.r(i1021[9], i1021[10], 0, i1020, 'sharedMaterial')
  var i1027 = i1021[11]
  var i1026 = []
  for(var i = 0; i < i1027.length; i += 2) {
  request.r(i1027[i + 0], i1027[i + 1], 2, i1026, '')
  }
  i1020.sharedMaterials = i1026
  i1020.receiveShadows = !!i1021[12]
  i1020.shadowCastingMode = i1021[13]
  i1020.sortingLayerID = i1021[14]
  i1020.sortingOrder = i1021[15]
  i1020.lightmapIndex = i1021[16]
  i1020.lightmapSceneIndex = i1021[17]
  i1020.lightmapScaleOffset = new pc.Vec4( i1021[18], i1021[19], i1021[20], i1021[21] )
  i1020.lightProbeUsage = i1021[22]
  i1020.reflectionProbeUsage = i1021[23]
  return i1020
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i1030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i1031 = data
  i1030.weight = i1031[0]
  return i1030
}

Deserializers["GroundChecker"] = function (request, data, root) {
  var i1032 = root || request.c( 'GroundChecker' )
  var i1033 = data
  request.r(i1033[0], i1033[1], 0, i1032, 'groundPoint')
  i1032.checkRadius = i1033[2]
  i1032.groundLayer = UnityEngine.LayerMask.FromIntegerValue( i1033[3] )
  return i1032
}

Deserializers["CameraFollow"] = function (request, data, root) {
  var i1034 = root || request.c( 'CameraFollow' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'target')
  i1034.smoothTime = i1035[2]
  return i1034
}

Deserializers["CameraLook"] = function (request, data, root) {
  var i1036 = root || request.c( 'CameraLook' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'input')
  request.r(i1037[2], i1037[3], 0, i1036, 'yawPivot')
  request.r(i1037[4], i1037[5], 0, i1036, 'pitchPivot')
  i1036.minPitch = i1037[6]
  i1036.maxPitch = i1037[7]
  i1036.yaw = i1037[8]
  i1036.pitch = i1037[9]
  i1036.defaltYaw = i1037[10]
  i1036.defaltPitch = i1037[11]
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1038 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1039 = data
  i1038.aspect = i1039[0]
  i1038.orthographic = !!i1039[1]
  i1038.orthographicSize = i1039[2]
  i1038.backgroundColor = new pc.Color(i1039[3], i1039[4], i1039[5], i1039[6])
  i1038.nearClipPlane = i1039[7]
  i1038.farClipPlane = i1039[8]
  i1038.fieldOfView = i1039[9]
  i1038.depth = i1039[10]
  i1038.clearFlags = i1039[11]
  i1038.cullingMask = i1039[12]
  i1038.rect = i1039[13]
  request.r(i1039[14], i1039[15], 0, i1038, 'targetTexture')
  i1038.usePhysicalProperties = !!i1039[16]
  i1038.focalLength = i1039[17]
  i1038.sensorSize = new pc.Vec2( i1039[18], i1039[19] )
  i1038.lensShift = new pc.Vec2( i1039[20], i1039[21] )
  i1038.gateFit = i1039[22]
  i1038.commandBufferCount = i1039[23]
  i1038.cameraType = i1039[24]
  i1038.enabled = !!i1039[25]
  return i1038
}

Deserializers["CameraCollision"] = function (request, data, root) {
  var i1040 = root || request.c( 'CameraCollision' )
  var i1041 = data
  i1040.obstacleLayers = UnityEngine.LayerMask.FromIntegerValue( i1041[0] )
  i1040.radius = i1041[1]
  i1040.minDistance = i1041[2]
  i1040.returnSpeed = i1041[3]
  return i1040
}

Deserializers["CharacterInput"] = function (request, data, root) {
  var i1042 = root || request.c( 'CharacterInput' )
  var i1043 = data
  request.r(i1043[0], i1043[1], 0, i1042, 'joystick')
  request.r(i1043[2], i1043[3], 0, i1042, 'jumpButton')
  return i1042
}

Deserializers["InputManager"] = function (request, data, root) {
  var i1044 = root || request.c( 'InputManager' )
  var i1045 = data
  request.r(i1045[0], i1045[1], 0, i1044, 'worldCamera')
  i1044.interactLayer = UnityEngine.LayerMask.FromIntegerValue( i1045[2] )
  i1044.touchSensitivity = i1045[3]
  i1044.mouseSensitivity = i1045[4]
  i1044.dragThreshold = i1045[5]
  return i1044
}

Deserializers["GameController"] = function (request, data, root) {
  var i1046 = root || request.c( 'GameController' )
  var i1047 = data
  i1046.timeToShowComplete = i1047[0]
  i1046.currentProgress = i1047[1]
  i1046.target = i1047[2]
  request.r(i1047[3], i1047[4], 0, i1046, 'progressText')
  request.r(i1047[5], i1047[6], 0, i1046, 'collectText')
  request.r(i1047[7], i1047[8], 0, i1046, '_cta')
  var i1049 = i1047[9]
  var i1048 = new (System.Collections.Generic.List$1(Bridge.ns('Gift')))
  for(var i = 0; i < i1049.length; i += 2) {
  request.r(i1049[i + 0], i1049[i + 1], 1, i1048, '')
  }
  i1046.gifts = i1048
  request.r(i1047[10], i1047[11], 0, i1046, 'collect')
  request.r(i1047[12], i1047[13], 0, i1046, 'tut')
  request.r(i1047[14], i1047[15], 0, i1046, 'playerSpawn')
  request.r(i1047[16], i1047[17], 0, i1046, 'giftSpawn')
  request.r(i1047[18], i1047[19], 0, i1046, 'failUI')
  request.r(i1047[20], i1047[21], 0, i1046, 'playerMotor')
  i1046.failHeight = i1047[22]
  i1046.failOnlyAfterClimb = !!i1047[23]
  i1046.alwaysFailDepth = i1047[24]
  request.r(i1047[25], i1047[26], 0, i1046, 'winSound')
  request.r(i1047[27], i1047[28], 0, i1046, 'loseSound')
  i1046.failByFallDistance = !!i1047[29]
  i1046.maxSafeFall = i1047[30]
  request.r(i1047[31], i1047[32], 0, i1046, 'winEffect')
  i1046.sequentialGifts = !!i1047[33]
  i1046.progressOffset = i1047[34]
  i1046.progressTotal = i1047[35]
  request.r(i1047[36], i1047[37], 0, i1046, 'progressFill')
  request.r(i1047[38], i1047[39], 0, i1046, 'collectionScreen')
  request.r(i1047[40], i1047[41], 0, i1046, 'unlockPanel')
  request.r(i1047[42], i1047[43], 0, i1046, 'unlockCTA')
  i1046.unlockAutoInstallDelay = i1047[44]
  return i1046
}

Deserializers["CollectionScreen"] = function (request, data, root) {
  var i1052 = root || request.c( 'CollectionScreen' )
  var i1053 = data
  var i1055 = i1053[0]
  var i1054 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i1055.length; i += 2) {
  request.r(i1055[i + 0], i1055[i + 1], 1, i1054, '')
  }
  i1052.allIcons = i1054
  var i1057 = i1053[1]
  var i1056 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSelector')))
  for(var i = 0; i < i1057.length; i += 2) {
  request.r(i1057[i + 0], i1057[i + 1], 1, i1056, '')
  }
  i1052.foundMorphs = i1056
  i1052.ownedBefore = i1053[2]
  request.r(i1053[3], i1053[4], 0, i1052, 'panel')
  request.r(i1053[5], i1053[6], 0, i1052, 'grid')
  request.r(i1053[7], i1053[8], 0, i1052, 'cellTemplate')
  request.r(i1053[9], i1053[10], 0, i1052, 'counterText')
  request.r(i1053[11], i1053[12], 0, i1052, 'title')
  i1052.lockedColor = new pc.Color(i1053[13], i1053[14], i1053[15], i1053[16])
  i1052.cellPopInterval = i1053[17]
  i1052.newRevealInterval = i1053[18]
  i1052.holdBeforeEndCard = i1053[19]
  i1052.landscapeColumns = i1053[20]
  i1052.landscapeCell = new pc.Vec2( i1053[21], i1053[22] )
  i1052.portraitColumns = i1053[23]
  i1052.portraitCell = new pc.Vec2( i1053[24], i1053[25] )
  return i1052
}

Deserializers["AudioController"] = function (request, data, root) {
  var i1062 = root || request.c( 'AudioController' )
  var i1063 = data
  request.r(i1063[0], i1063[1], 0, i1062, 'musicSource')
  request.r(i1063[2], i1063[3], 0, i1062, 'poolParent')
  i1062.startSize = i1063[4]
  i1062.sfxVolumeScale = i1063[5]
  return i1062
}

Deserializers["LunaController"] = function (request, data, root) {
  var i1064 = root || request.c( 'LunaController' )
  var i1065 = data
  i1064.LimitTimePlay = !!i1065[0]
  i1064.TimePlay = i1065[1]
  i1064.MonsterIndex = i1065[2]
  i1064.MonsterIndex2 = i1065[3]
  i1064.MonsterIndex3 = i1065[4]
  i1064.ClicksToStore = i1065[5]
  request.r(i1065[6], i1065[7], 0, i1064, 'monsterSelector')
  request.r(i1065[8], i1065[9], 0, i1064, 'monsterSelector2')
  request.r(i1065[10], i1065[11], 0, i1064, 'monsterSelector3')
  var i1067 = i1065[12]
  var i1066 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i1067.length; i += 2) {
  request.r(i1067[i + 0], i1067[i + 1], 1, i1066, '')
  }
  i1064.images = i1066
  request.r(i1065[13], i1065[14], 0, i1064, 'CTA')
  request.r(i1065[15], i1065[16], 0, i1064, 'clickOverlay')
  return i1064
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i1070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i1071 = data
  request.r(i1071[0], i1071[1], 0, i1070, 'sharedMesh')
  i1070.convex = !!i1071[2]
  i1070.enabled = !!i1071[3]
  i1070.isTrigger = !!i1071[4]
  request.r(i1071[5], i1071[6], 0, i1070, 'material')
  return i1070
}

Deserializers["AnimalWander"] = function (request, data, root) {
  var i1072 = root || request.c( 'AnimalWander' )
  var i1073 = data
  i1072.areaCenter = new pc.Vec3( i1073[0], i1073[1], i1073[2] )
  i1072.areaSize = new pc.Vec3( i1073[3], i1073[4], i1073[5] )
  i1072.speed = i1073[6]
  i1072.turnSpeed = i1073[7]
  i1072.minIdle = i1073[8]
  i1072.maxIdle = i1073[9]
  request.r(i1073[10], i1073[11], 0, i1072, 'model')
  i1072.bobHeight = i1073[12]
  i1072.bobSpeed = i1073[13]
  i1072.personalSpace = i1073[14]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i1075 = data
  i1074.type = i1075[0]
  i1074.color = new pc.Color(i1075[1], i1075[2], i1075[3], i1075[4])
  i1074.cullingMask = i1075[5]
  i1074.intensity = i1075[6]
  i1074.range = i1075[7]
  i1074.spotAngle = i1075[8]
  i1074.shadows = i1075[9]
  i1074.shadowNormalBias = i1075[10]
  i1074.shadowBias = i1075[11]
  i1074.shadowStrength = i1075[12]
  i1074.shadowResolution = i1075[13]
  i1074.lightmapBakeType = i1075[14]
  i1074.renderMode = i1075[15]
  request.r(i1075[16], i1075[17], 0, i1074, 'cookie')
  i1074.cookieSize = i1075[18]
  i1074.shadowNearPlane = i1075[19]
  i1074.occlusionMaskChannel = i1075[20]
  i1074.isBaked = !!i1075[21]
  i1074.mixedLightingMode = i1075[22]
  i1074.enabled = !!i1075[23]
  return i1074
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

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicMaterial"] = function (request, data, root) {
  var i1092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicMaterial' )
  var i1093 = data
  i1092.name = i1093[0]
  i1092.bounciness = i1093[1]
  i1092.dynamicFriction = i1093[2]
  i1092.staticFriction = i1093[3]
  i1092.frictionCombine = i1093[4]
  i1092.bounceCombine = i1093[5]
  return i1092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1095 = data
  var i1097 = i1095[0]
  var i1096 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1097[i + 0]));
  }
  i1094.ShaderCompilationErrors = i1096
  i1094.name = i1095[1]
  i1094.guid = i1095[2]
  var i1099 = i1095[3]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 1) {
    i1098.push( i1099[i + 0] );
  }
  i1094.shaderDefinedKeywords = i1098
  var i1101 = i1095[4]
  var i1100 = []
  for(var i = 0; i < i1101.length; i += 1) {
    i1100.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1101[i + 0]) );
  }
  i1094.passes = i1100
  var i1103 = i1095[5]
  var i1102 = []
  for(var i = 0; i < i1103.length; i += 1) {
    i1102.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1103[i + 0]) );
  }
  i1094.usePasses = i1102
  var i1105 = i1095[6]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 1) {
    i1104.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1105[i + 0]) );
  }
  i1094.defaultParameterValues = i1104
  request.r(i1095[7], i1095[8], 0, i1094, 'unityFallbackShader')
  i1094.readDepth = !!i1095[9]
  i1094.hasDepthOnlyPass = !!i1095[10]
  i1094.isCreatedByShaderGraph = !!i1095[11]
  i1094.disableBatching = !!i1095[12]
  i1094.compiled = !!i1095[13]
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1108 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1109 = data
  i1108.shaderName = i1109[0]
  i1108.errorMessage = i1109[1]
  return i1108
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1114 = root || new pc.UnityShaderPass()
  var i1115 = data
  i1114.id = i1115[0]
  i1114.subShaderIndex = i1115[1]
  i1114.name = i1115[2]
  i1114.passType = i1115[3]
  i1114.grabPassTextureName = i1115[4]
  i1114.usePass = !!i1115[5]
  i1114.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[6], i1114.zTest)
  i1114.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[7], i1114.zWrite)
  i1114.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[8], i1114.culling)
  i1114.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1115[9], i1114.blending)
  i1114.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1115[10], i1114.alphaBlending)
  i1114.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[11], i1114.colorWriteMask)
  i1114.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[12], i1114.offsetUnits)
  i1114.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[13], i1114.offsetFactor)
  i1114.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[14], i1114.stencilRef)
  i1114.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[15], i1114.stencilReadMask)
  i1114.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1115[16], i1114.stencilWriteMask)
  i1114.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1115[17], i1114.stencilOp)
  i1114.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1115[18], i1114.stencilOpFront)
  i1114.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1115[19], i1114.stencilOpBack)
  var i1117 = i1115[20]
  var i1116 = []
  for(var i = 0; i < i1117.length; i += 1) {
    i1116.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1117[i + 0]) );
  }
  i1114.tags = i1116
  var i1119 = i1115[21]
  var i1118 = []
  for(var i = 0; i < i1119.length; i += 1) {
    i1118.push( i1119[i + 0] );
  }
  i1114.passDefinedKeywords = i1118
  var i1121 = i1115[22]
  var i1120 = []
  for(var i = 0; i < i1121.length; i += 1) {
    i1120.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1121[i + 0]) );
  }
  i1114.passDefinedKeywordGroups = i1120
  var i1123 = i1115[23]
  var i1122 = []
  for(var i = 0; i < i1123.length; i += 1) {
    i1122.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1123[i + 0]) );
  }
  i1114.variants = i1122
  var i1125 = i1115[24]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 1) {
    i1124.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1125[i + 0]) );
  }
  i1114.excludedVariants = i1124
  i1114.hasDepthReader = !!i1115[25]
  return i1114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1126 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1127 = data
  i1126.val = i1127[0]
  i1126.name = i1127[1]
  return i1126
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1129 = data
  i1128.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1129[0], i1128.src)
  i1128.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1129[1], i1128.dst)
  i1128.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1129[2], i1128.op)
  return i1128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1131 = data
  i1130.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1131[0], i1130.pass)
  i1130.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1131[1], i1130.fail)
  i1130.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1131[2], i1130.zFail)
  i1130.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1131[3], i1130.comp)
  return i1130
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1135 = data
  i1134.name = i1135[0]
  i1134.value = i1135[1]
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1138 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1139 = data
  var i1141 = i1139[0]
  var i1140 = []
  for(var i = 0; i < i1141.length; i += 1) {
    i1140.push( i1141[i + 0] );
  }
  i1138.keywords = i1140
  i1138.hasDiscard = !!i1139[1]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1144 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1145 = data
  i1144.passId = i1145[0]
  i1144.subShaderIndex = i1145[1]
  var i1147 = i1145[2]
  var i1146 = []
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.push( i1147[i + 0] );
  }
  i1144.keywords = i1146
  i1144.vertexProgram = i1145[3]
  i1144.fragmentProgram = i1145[4]
  i1144.exportedForWebGl2 = !!i1145[5]
  i1144.readDepth = !!i1145[6]
  return i1144
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1150 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1151 = data
  request.r(i1151[0], i1151[1], 0, i1150, 'shader')
  i1150.pass = i1151[2]
  return i1150
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1155 = data
  i1154.name = i1155[0]
  i1154.type = i1155[1]
  i1154.value = new pc.Vec4( i1155[2], i1155[3], i1155[4], i1155[5] )
  i1154.textureValue = i1155[6]
  i1154.shaderPropertyFlag = i1155[7]
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1157 = data
  i1156.name = i1157[0]
  request.r(i1157[1], i1157[2], 0, i1156, 'texture')
  i1156.aabb = i1157[3]
  i1156.vertices = i1157[4]
  i1156.triangles = i1157[5]
  i1156.textureRect = UnityEngine.Rect.MinMaxRect(i1157[6], i1157[7], i1157[8], i1157[9])
  i1156.packedRect = UnityEngine.Rect.MinMaxRect(i1157[10], i1157[11], i1157[12], i1157[13])
  i1156.border = new pc.Vec4( i1157[14], i1157[15], i1157[16], i1157[17] )
  i1156.transparency = i1157[18]
  i1156.bounds = i1157[19]
  i1156.pixelsPerUnit = i1157[20]
  i1156.textureWidth = i1157[21]
  i1156.textureHeight = i1157[22]
  i1156.nativeSize = new pc.Vec2( i1157[23], i1157[24] )
  i1156.pivot = new pc.Vec2( i1157[25], i1157[26] )
  i1156.textureRectOffset = new pc.Vec2( i1157[27], i1157[28] )
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1158 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1159 = data
  i1158.name = i1159[0]
  return i1158
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1161 = data
  i1160.name = i1161[0]
  i1160.wrapMode = i1161[1]
  i1160.isLooping = !!i1161[2]
  i1160.length = i1161[3]
  var i1163 = i1161[4]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1163[i + 0]) );
  }
  i1160.curves = i1162
  var i1165 = i1161[5]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1165[i + 0]) );
  }
  i1160.events = i1164
  i1160.halfPrecision = !!i1161[6]
  i1160._frameRate = i1161[7]
  i1160.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1161[8], i1160.localBounds)
  i1160.hasMuscleCurves = !!i1161[9]
  var i1167 = i1161[10]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( i1167[i + 0] );
  }
  i1160.clipMuscleConstant = i1166
  i1160.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1161[11], i1160.clipBindingConstant)
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1171 = data
  i1170.path = i1171[0]
  i1170.hash = i1171[1]
  i1170.componentType = i1171[2]
  i1170.property = i1171[3]
  i1170.keys = i1171[4]
  var i1173 = i1171[5]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1173[i + 0]) );
  }
  i1170.objectReferenceKeys = i1172
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1177 = data
  i1176.time = i1177[0]
  request.r(i1177[1], i1177[2], 0, i1176, 'value')
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1181 = data
  i1180.functionName = i1181[0]
  i1180.floatParameter = i1181[1]
  i1180.intParameter = i1181[2]
  i1180.stringParameter = i1181[3]
  request.r(i1181[4], i1181[5], 0, i1180, 'objectReferenceParameter')
  i1180.time = i1181[6]
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1183 = data
  i1182.center = new pc.Vec3( i1183[0], i1183[1], i1183[2] )
  i1182.extends = new pc.Vec3( i1183[3], i1183[4], i1183[5] )
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1187 = data
  var i1189 = i1187[0]
  var i1188 = []
  for(var i = 0; i < i1189.length; i += 1) {
    i1188.push( i1189[i + 0] );
  }
  i1186.genericBindings = i1188
  var i1191 = i1187[1]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( i1191[i + 0] );
  }
  i1186.pptrCurveMapping = i1190
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1193 = data
  i1192.name = i1193[0]
  var i1195 = i1193[1]
  var i1194 = []
  for(var i = 0; i < i1195.length; i += 1) {
    i1194.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1195[i + 0]) );
  }
  i1192.layers = i1194
  var i1197 = i1193[2]
  var i1196 = []
  for(var i = 0; i < i1197.length; i += 1) {
    i1196.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1197[i + 0]) );
  }
  i1192.parameters = i1196
  i1192.animationClips = i1193[3]
  i1192.avatarUnsupported = i1193[4]
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1201 = data
  i1200.name = i1201[0]
  i1200.defaultWeight = i1201[1]
  i1200.blendingMode = i1201[2]
  i1200.avatarMask = i1201[3]
  i1200.syncedLayerIndex = i1201[4]
  i1200.syncedLayerAffectsTiming = !!i1201[5]
  i1200.syncedLayers = i1201[6]
  i1200.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1201[7], i1200.stateMachine)
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1203 = data
  i1202.id = i1203[0]
  i1202.name = i1203[1]
  i1202.path = i1203[2]
  var i1205 = i1203[3]
  var i1204 = []
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1205[i + 0]) );
  }
  i1202.states = i1204
  var i1207 = i1203[4]
  var i1206 = []
  for(var i = 0; i < i1207.length; i += 1) {
    i1206.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1207[i + 0]) );
  }
  i1202.machines = i1206
  var i1209 = i1203[5]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1209[i + 0]) );
  }
  i1202.entryStateTransitions = i1208
  var i1211 = i1203[6]
  var i1210 = []
  for(var i = 0; i < i1211.length; i += 1) {
    i1210.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1211[i + 0]) );
  }
  i1202.exitStateTransitions = i1210
  var i1213 = i1203[7]
  var i1212 = []
  for(var i = 0; i < i1213.length; i += 1) {
    i1212.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1213[i + 0]) );
  }
  i1202.anyStateTransitions = i1212
  i1202.defaultStateId = i1203[8]
  return i1202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1217 = data
  i1216.id = i1217[0]
  i1216.name = i1217[1]
  i1216.cycleOffset = i1217[2]
  i1216.cycleOffsetParameter = i1217[3]
  i1216.cycleOffsetParameterActive = !!i1217[4]
  i1216.mirror = !!i1217[5]
  i1216.mirrorParameter = i1217[6]
  i1216.mirrorParameterActive = !!i1217[7]
  i1216.motionId = i1217[8]
  i1216.nameHash = i1217[9]
  i1216.fullPathHash = i1217[10]
  i1216.speed = i1217[11]
  i1216.speedParameter = i1217[12]
  i1216.speedParameterActive = !!i1217[13]
  i1216.tag = i1217[14]
  i1216.tagHash = i1217[15]
  i1216.writeDefaultValues = !!i1217[16]
  var i1219 = i1217[17]
  var i1218 = []
  for(var i = 0; i < i1219.length; i += 2) {
  request.r(i1219[i + 0], i1219[i + 1], 2, i1218, '')
  }
  i1216.behaviours = i1218
  var i1221 = i1217[18]
  var i1220 = []
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1221[i + 0]) );
  }
  i1216.transitions = i1220
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1227 = data
  i1226.fullPath = i1227[0]
  i1226.canTransitionToSelf = !!i1227[1]
  i1226.duration = i1227[2]
  i1226.exitTime = i1227[3]
  i1226.hasExitTime = !!i1227[4]
  i1226.hasFixedDuration = !!i1227[5]
  i1226.interruptionSource = i1227[6]
  i1226.offset = i1227[7]
  i1226.orderedInterruption = !!i1227[8]
  i1226.destinationStateId = i1227[9]
  i1226.isExit = !!i1227[10]
  i1226.mute = !!i1227[11]
  i1226.solo = !!i1227[12]
  var i1229 = i1227[13]
  var i1228 = []
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1229[i + 0]) );
  }
  i1226.conditions = i1228
  return i1226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1232 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1233 = data
  i1232.mode = i1233[0]
  i1232.parameter = i1233[1]
  i1232.threshold = i1233[2]
  return i1232
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1239 = data
  i1238.destinationStateId = i1239[0]
  i1238.isExit = !!i1239[1]
  i1238.mute = !!i1239[2]
  i1238.solo = !!i1239[3]
  var i1241 = i1239[4]
  var i1240 = []
  for(var i = 0; i < i1241.length; i += 1) {
    i1240.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1241[i + 0]) );
  }
  i1238.conditions = i1240
  return i1238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1245 = data
  i1244.defaultBool = !!i1245[0]
  i1244.defaultFloat = i1245[1]
  i1244.defaultInt = i1245[2]
  i1244.name = i1245[3]
  i1244.nameHash = i1245[4]
  i1244.type = i1245[5]
  return i1244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i1247 = data
  i1246.name = i1247[0]
  request.r(i1247[1], i1247[2], 0, i1246, '_runtimeAnimatorController')
  var i1249 = i1247[3]
  var i1248 = []
  for(var i = 0; i < i1249.length; i += 2) {
  request.r(i1249[i + 0], i1249[i + 1], 2, i1248, '')
  }
  i1246._originalAnimationClips = i1248
  var i1251 = i1247[4]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 2) {
  request.r(i1251[i + 0], i1251[i + 1], 2, i1250, '')
  }
  i1246._overrideAnimationClips = i1250
  var i1253 = i1247[5]
  var i1252 = []
  for(var i = 0; i < i1253.length; i += 2) {
  request.r(i1253[i + 0], i1253[i + 1], 2, i1252, '')
  }
  i1246._animationClips = i1252
  var i1255 = i1247[6]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( request.d('UnityEngine.AnimationClipPair', i1255[i + 0]) );
  }
  i1246._animationClipPairs = i1254
  return i1246
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i1260 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i1261 = data
  request.r(i1261[0], i1261[1], 0, i1260, 'originalClip')
  request.r(i1261[2], i1261[3], 0, i1260, 'overrideClip')
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1262 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1263 = data
  i1262.name = i1263[0]
  i1262.bytes64 = i1263[1]
  i1262.data = i1263[2]
  return i1262
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1264 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1265 = data
  i1264.normalStyle = i1265[0]
  i1264.normalSpacingOffset = i1265[1]
  i1264.boldStyle = i1265[2]
  i1264.boldSpacing = i1265[3]
  i1264.italicStyle = i1265[4]
  i1264.tabSize = i1265[5]
  request.r(i1265[6], i1265[7], 0, i1264, 'atlas')
  i1264.m_SourceFontFileGUID = i1265[8]
  i1264.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1265[9], i1264.m_CreationSettings)
  request.r(i1265[10], i1265[11], 0, i1264, 'm_SourceFontFile')
  i1264.m_SourceFontFilePath = i1265[12]
  i1264.m_AtlasPopulationMode = i1265[13]
  i1264.InternalDynamicOS = !!i1265[14]
  var i1267 = i1265[15]
  var i1266 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1267.length; i += 1) {
    i1266.add(request.d('UnityEngine.TextCore.Glyph', i1267[i + 0]));
  }
  i1264.m_GlyphTable = i1266
  var i1269 = i1265[16]
  var i1268 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1269.length; i += 1) {
    i1268.add(request.d('TMPro.TMP_Character', i1269[i + 0]));
  }
  i1264.m_CharacterTable = i1268
  var i1271 = i1265[17]
  var i1270 = []
  for(var i = 0; i < i1271.length; i += 2) {
  request.r(i1271[i + 0], i1271[i + 1], 2, i1270, '')
  }
  i1264.m_AtlasTextures = i1270
  i1264.m_AtlasTextureIndex = i1265[18]
  i1264.m_IsMultiAtlasTexturesEnabled = !!i1265[19]
  i1264.m_GetFontFeatures = !!i1265[20]
  i1264.m_ClearDynamicDataOnBuild = !!i1265[21]
  i1264.m_AtlasWidth = i1265[22]
  i1264.m_AtlasHeight = i1265[23]
  i1264.m_AtlasPadding = i1265[24]
  i1264.m_AtlasRenderMode = i1265[25]
  var i1273 = i1265[26]
  var i1272 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1273.length; i += 1) {
    i1272.add(request.d('UnityEngine.TextCore.GlyphRect', i1273[i + 0]));
  }
  i1264.m_UsedGlyphRects = i1272
  var i1275 = i1265[27]
  var i1274 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.add(request.d('UnityEngine.TextCore.GlyphRect', i1275[i + 0]));
  }
  i1264.m_FreeGlyphRects = i1274
  i1264.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1265[28], i1264.m_FontFeatureTable)
  i1264.m_ShouldReimportFontFeatures = !!i1265[29]
  var i1277 = i1265[30]
  var i1276 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1277.length; i += 2) {
  request.r(i1277[i + 0], i1277[i + 1], 1, i1276, '')
  }
  i1264.m_FallbackFontAssetTable = i1276
  var i1279 = i1265[31]
  var i1278 = []
  for(var i = 0; i < i1279.length; i += 1) {
    i1278.push( request.d('TMPro.TMP_FontWeightPair', i1279[i + 0]) );
  }
  i1264.m_FontWeightTable = i1278
  var i1281 = i1265[32]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 1) {
    i1280.push( request.d('TMPro.TMP_FontWeightPair', i1281[i + 0]) );
  }
  i1264.fontWeights = i1280
  i1264.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1265[33], i1264.m_fontInfo)
  var i1283 = i1265[34]
  var i1282 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.add(request.d('TMPro.TMP_Glyph', i1283[i + 0]));
  }
  i1264.m_glyphInfoList = i1282
  i1264.m_KerningTable = request.d('TMPro.KerningTable', i1265[35], i1264.m_KerningTable)
  var i1285 = i1265[36]
  var i1284 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1285.length; i += 2) {
  request.r(i1285[i + 0], i1285[i + 1], 1, i1284, '')
  }
  i1264.fallbackFontAssets = i1284
  i1264.m_Version = i1265[37]
  i1264.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1265[38], i1264.m_FaceInfo)
  request.r(i1265[39], i1265[40], 0, i1264, 'm_Material')
  return i1264
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1286 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1287 = data
  i1286.sourceFontFileName = i1287[0]
  i1286.sourceFontFileGUID = i1287[1]
  i1286.faceIndex = i1287[2]
  i1286.pointSizeSamplingMode = i1287[3]
  i1286.pointSize = i1287[4]
  i1286.padding = i1287[5]
  i1286.paddingMode = i1287[6]
  i1286.packingMode = i1287[7]
  i1286.atlasWidth = i1287[8]
  i1286.atlasHeight = i1287[9]
  i1286.characterSetSelectionMode = i1287[10]
  i1286.characterSequence = i1287[11]
  i1286.referencedFontAssetGUID = i1287[12]
  i1286.referencedTextAssetGUID = i1287[13]
  i1286.fontStyle = i1287[14]
  i1286.fontStyleModifier = i1287[15]
  i1286.renderMode = i1287[16]
  i1286.includeFontFeatures = !!i1287[17]
  return i1286
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1290 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1291 = data
  i1290.m_Index = i1291[0]
  i1290.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1291[1], i1290.m_Metrics)
  i1290.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1291[2], i1290.m_GlyphRect)
  i1290.m_Scale = i1291[3]
  i1290.m_AtlasIndex = i1291[4]
  i1290.m_ClassDefinitionType = i1291[5]
  return i1290
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1292 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1293 = data
  i1292.m_Width = i1293[0]
  i1292.m_Height = i1293[1]
  i1292.m_HorizontalBearingX = i1293[2]
  i1292.m_HorizontalBearingY = i1293[3]
  i1292.m_HorizontalAdvance = i1293[4]
  return i1292
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1294 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1295 = data
  i1294.m_X = i1295[0]
  i1294.m_Y = i1295[1]
  i1294.m_Width = i1295[2]
  i1294.m_Height = i1295[3]
  return i1294
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1298 = root || request.c( 'TMPro.TMP_Character' )
  var i1299 = data
  i1298.m_ElementType = i1299[0]
  i1298.m_Unicode = i1299[1]
  i1298.m_GlyphIndex = i1299[2]
  i1298.m_Scale = i1299[3]
  return i1298
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1304 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1305 = data
  var i1307 = i1305[0]
  var i1306 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i1307.length; i += 1) {
    i1306.add(request.d('TMPro.MultipleSubstitutionRecord', i1307[i + 0]));
  }
  i1304.m_MultipleSubstitutionRecords = i1306
  var i1309 = i1305[1]
  var i1308 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i1309.length; i += 1) {
    i1308.add(request.d('TMPro.LigatureSubstitutionRecord', i1309[i + 0]));
  }
  i1304.m_LigatureSubstitutionRecords = i1308
  var i1311 = i1305[2]
  var i1310 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1311.length; i += 1) {
    i1310.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i1311[i + 0]));
  }
  i1304.m_GlyphPairAdjustmentRecords = i1310
  var i1313 = i1305[3]
  var i1312 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i1313.length; i += 1) {
    i1312.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i1313[i + 0]));
  }
  i1304.m_MarkToBaseAdjustmentRecords = i1312
  var i1315 = i1305[4]
  var i1314 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i1315.length; i += 1) {
    i1314.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i1315[i + 0]));
  }
  i1304.m_MarkToMarkAdjustmentRecords = i1314
  return i1304
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i1318 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i1319 = data
  i1318.m_TargetGlyphID = i1319[0]
  i1318.m_SubstituteGlyphIDs = i1319[1]
  return i1318
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i1322 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i1323 = data
  i1322.m_ComponentGlyphIDs = i1323[0]
  i1322.m_LigatureGlyphID = i1323[1]
  return i1322
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1326 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i1327 = data
  i1326.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1327[0], i1326.m_FirstAdjustmentRecord)
  i1326.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i1327[1], i1326.m_SecondAdjustmentRecord)
  i1326.m_FeatureLookupFlags = i1327[2]
  return i1326
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i1330 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i1331 = data
  i1330.m_BaseGlyphID = i1331[0]
  i1330.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1331[1], i1330.m_BaseGlyphAnchorPoint)
  i1330.m_MarkGlyphID = i1331[2]
  i1330.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1331[3], i1330.m_MarkPositionAdjustment)
  return i1330
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i1334 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i1335 = data
  i1334.m_BaseMarkGlyphID = i1335[0]
  i1334.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i1335[1], i1334.m_BaseMarkGlyphAnchorPoint)
  i1334.m_CombiningMarkGlyphID = i1335[2]
  i1334.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i1335[3], i1334.m_CombiningMarkPositionAdjustment)
  return i1334
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1340 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1341 = data
  request.r(i1341[0], i1341[1], 0, i1340, 'regularTypeface')
  request.r(i1341[2], i1341[3], 0, i1340, 'italicTypeface')
  return i1340
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1342 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1343 = data
  i1342.Name = i1343[0]
  i1342.PointSize = i1343[1]
  i1342.Scale = i1343[2]
  i1342.CharacterCount = i1343[3]
  i1342.LineHeight = i1343[4]
  i1342.Baseline = i1343[5]
  i1342.Ascender = i1343[6]
  i1342.CapHeight = i1343[7]
  i1342.Descender = i1343[8]
  i1342.CenterLine = i1343[9]
  i1342.SuperscriptOffset = i1343[10]
  i1342.SubscriptOffset = i1343[11]
  i1342.SubSize = i1343[12]
  i1342.Underline = i1343[13]
  i1342.UnderlineThickness = i1343[14]
  i1342.strikethrough = i1343[15]
  i1342.strikethroughThickness = i1343[16]
  i1342.TabWidth = i1343[17]
  i1342.Padding = i1343[18]
  i1342.AtlasWidth = i1343[19]
  i1342.AtlasHeight = i1343[20]
  return i1342
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1346 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1347 = data
  i1346.id = i1347[0]
  i1346.x = i1347[1]
  i1346.y = i1347[2]
  i1346.width = i1347[3]
  i1346.height = i1347[4]
  i1346.xOffset = i1347[5]
  i1346.yOffset = i1347[6]
  i1346.xAdvance = i1347[7]
  i1346.scale = i1347[8]
  return i1346
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1348 = root || request.c( 'TMPro.KerningTable' )
  var i1349 = data
  var i1351 = i1349[0]
  var i1350 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1351.length; i += 1) {
    i1350.add(request.d('TMPro.KerningPair', i1351[i + 0]));
  }
  i1348.kerningPairs = i1350
  return i1348
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1354 = root || request.c( 'TMPro.KerningPair' )
  var i1355 = data
  i1354.xOffset = i1355[0]
  i1354.m_FirstGlyph = i1355[1]
  i1354.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1355[2], i1354.m_FirstGlyphAdjustments)
  i1354.m_SecondGlyph = i1355[3]
  i1354.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1355[4], i1354.m_SecondGlyphAdjustments)
  i1354.m_IgnoreSpacingAdjustments = !!i1355[5]
  return i1354
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1356 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1357 = data
  i1356.m_FaceIndex = i1357[0]
  i1356.m_FamilyName = i1357[1]
  i1356.m_StyleName = i1357[2]
  i1356.m_PointSize = i1357[3]
  i1356.m_Scale = i1357[4]
  i1356.m_UnitsPerEM = i1357[5]
  i1356.m_LineHeight = i1357[6]
  i1356.m_AscentLine = i1357[7]
  i1356.m_CapLine = i1357[8]
  i1356.m_MeanLine = i1357[9]
  i1356.m_Baseline = i1357[10]
  i1356.m_DescentLine = i1357[11]
  i1356.m_SuperscriptOffset = i1357[12]
  i1356.m_SuperscriptSize = i1357[13]
  i1356.m_SubscriptOffset = i1357[14]
  i1356.m_SubscriptSize = i1357[15]
  i1356.m_UnderlineOffset = i1357[16]
  i1356.m_UnderlineThickness = i1357[17]
  i1356.m_StrikethroughOffset = i1357[18]
  i1356.m_StrikethroughThickness = i1357[19]
  i1356.m_TabWidth = i1357[20]
  return i1356
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1358 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1359 = data
  i1358.useSafeMode = !!i1359[0]
  i1358.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1359[1], i1358.safeModeOptions)
  i1358.timeScale = i1359[2]
  i1358.unscaledTimeScale = i1359[3]
  i1358.useSmoothDeltaTime = !!i1359[4]
  i1358.maxSmoothUnscaledTime = i1359[5]
  i1358.rewindCallbackMode = i1359[6]
  i1358.showUnityEditorReport = !!i1359[7]
  i1358.logBehaviour = i1359[8]
  i1358.drawGizmos = !!i1359[9]
  i1358.defaultRecyclable = !!i1359[10]
  i1358.defaultAutoPlay = i1359[11]
  i1358.defaultUpdateType = i1359[12]
  i1358.defaultTimeScaleIndependent = !!i1359[13]
  i1358.defaultEaseType = i1359[14]
  i1358.defaultEaseOvershootOrAmplitude = i1359[15]
  i1358.defaultEasePeriod = i1359[16]
  i1358.defaultAutoKill = !!i1359[17]
  i1358.defaultLoopType = i1359[18]
  i1358.debugMode = !!i1359[19]
  i1358.debugStoreTargetId = !!i1359[20]
  i1358.showPreviewPanel = !!i1359[21]
  i1358.storeSettingsLocation = i1359[22]
  i1358.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1359[23], i1358.modules)
  i1358.createASMDEF = !!i1359[24]
  i1358.showPlayingTweens = !!i1359[25]
  i1358.showPausedTweens = !!i1359[26]
  return i1358
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1360 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1361 = data
  i1360.logBehaviour = i1361[0]
  i1360.nestedTweenFailureBehaviour = i1361[1]
  return i1360
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1362 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1363 = data
  i1362.showPanel = !!i1363[0]
  i1362.audioEnabled = !!i1363[1]
  i1362.physicsEnabled = !!i1363[2]
  i1362.physics2DEnabled = !!i1363[3]
  i1362.spriteEnabled = !!i1363[4]
  i1362.uiEnabled = !!i1363[5]
  i1362.textMeshProEnabled = !!i1363[6]
  i1362.tk2DEnabled = !!i1363[7]
  i1362.deAudioEnabled = !!i1363[8]
  i1362.deUnityExtendedEnabled = !!i1363[9]
  i1362.epoOutlineEnabled = !!i1363[10]
  return i1362
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1364 = root || request.c( 'TMPro.TMP_Settings' )
  var i1365 = data
  i1364.assetVersion = i1365[0]
  i1364.m_TextWrappingMode = i1365[1]
  i1364.m_enableKerning = !!i1365[2]
  var i1367 = i1365[3]
  var i1366 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i1367.length; i += 1) {
    i1366.add(i1367[i + 0]);
  }
  i1364.m_ActiveFontFeatures = i1366
  i1364.m_enableExtraPadding = !!i1365[4]
  i1364.m_enableTintAllSprites = !!i1365[5]
  i1364.m_enableParseEscapeCharacters = !!i1365[6]
  i1364.m_EnableRaycastTarget = !!i1365[7]
  i1364.m_GetFontFeaturesAtRuntime = !!i1365[8]
  i1364.m_missingGlyphCharacter = i1365[9]
  i1364.m_ClearDynamicDataOnBuild = !!i1365[10]
  i1364.m_warningsDisabled = !!i1365[11]
  request.r(i1365[12], i1365[13], 0, i1364, 'm_defaultFontAsset')
  i1364.m_defaultFontAssetPath = i1365[14]
  i1364.m_defaultFontSize = i1365[15]
  i1364.m_defaultAutoSizeMinRatio = i1365[16]
  i1364.m_defaultAutoSizeMaxRatio = i1365[17]
  i1364.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1365[18], i1365[19] )
  i1364.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1365[20], i1365[21] )
  i1364.m_autoSizeTextContainer = !!i1365[22]
  i1364.m_IsTextObjectScaleStatic = !!i1365[23]
  var i1369 = i1365[24]
  var i1368 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1369.length; i += 2) {
  request.r(i1369[i + 0], i1369[i + 1], 1, i1368, '')
  }
  i1364.m_fallbackFontAssets = i1368
  i1364.m_matchMaterialPreset = !!i1365[25]
  i1364.m_HideSubTextObjects = !!i1365[26]
  request.r(i1365[27], i1365[28], 0, i1364, 'm_defaultSpriteAsset')
  i1364.m_defaultSpriteAssetPath = i1365[29]
  i1364.m_enableEmojiSupport = !!i1365[30]
  i1364.m_MissingCharacterSpriteUnicode = i1365[31]
  var i1371 = i1365[32]
  var i1370 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i1371.length; i += 2) {
  request.r(i1371[i + 0], i1371[i + 1], 1, i1370, '')
  }
  i1364.m_EmojiFallbackTextAssets = i1370
  i1364.m_defaultColorGradientPresetsPath = i1365[33]
  request.r(i1365[34], i1365[35], 0, i1364, 'm_defaultStyleSheet')
  i1364.m_StyleSheetsResourcePath = i1365[36]
  request.r(i1365[37], i1365[38], 0, i1364, 'm_leadingCharacters')
  request.r(i1365[39], i1365[40], 0, i1364, 'm_followingCharacters')
  i1364.m_UseModernHangulLineBreakingRules = !!i1365[41]
  return i1364
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1374 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1375 = data
  request.r(i1375[0], i1375[1], 0, i1374, 'spriteSheet')
  var i1377 = i1375[2]
  var i1376 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.add(request.d('TMPro.TMP_Sprite', i1377[i + 0]));
  }
  i1374.spriteInfoList = i1376
  var i1379 = i1375[3]
  var i1378 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1379.length; i += 2) {
  request.r(i1379[i + 0], i1379[i + 1], 1, i1378, '')
  }
  i1374.fallbackSpriteAssets = i1378
  var i1381 = i1375[4]
  var i1380 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1381.length; i += 1) {
    i1380.add(request.d('TMPro.TMP_SpriteCharacter', i1381[i + 0]));
  }
  i1374.m_SpriteCharacterTable = i1380
  var i1383 = i1375[5]
  var i1382 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1383.length; i += 1) {
    i1382.add(request.d('TMPro.TMP_SpriteGlyph', i1383[i + 0]));
  }
  i1374.m_GlyphTable = i1382
  i1374.m_Version = i1375[6]
  i1374.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1375[7], i1374.m_FaceInfo)
  request.r(i1375[8], i1375[9], 0, i1374, 'm_Material')
  return i1374
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1386 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1387 = data
  i1386.name = i1387[0]
  i1386.hashCode = i1387[1]
  i1386.unicode = i1387[2]
  i1386.pivot = new pc.Vec2( i1387[3], i1387[4] )
  request.r(i1387[5], i1387[6], 0, i1386, 'sprite')
  i1386.id = i1387[7]
  i1386.x = i1387[8]
  i1386.y = i1387[9]
  i1386.width = i1387[10]
  i1386.height = i1387[11]
  i1386.xOffset = i1387[12]
  i1386.yOffset = i1387[13]
  i1386.xAdvance = i1387[14]
  i1386.scale = i1387[15]
  return i1386
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1392 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1393 = data
  i1392.m_Name = i1393[0]
  i1392.m_ElementType = i1393[1]
  i1392.m_Unicode = i1393[2]
  i1392.m_GlyphIndex = i1393[3]
  i1392.m_Scale = i1393[4]
  return i1392
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1397 = data
  request.r(i1397[0], i1397[1], 0, i1396, 'sprite')
  i1396.m_Index = i1397[2]
  i1396.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1397[3], i1396.m_Metrics)
  i1396.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1397[4], i1396.m_GlyphRect)
  i1396.m_Scale = i1397[5]
  i1396.m_AtlasIndex = i1397[6]
  i1396.m_ClassDefinitionType = i1397[7]
  return i1396
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1398 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1399 = data
  var i1401 = i1399[0]
  var i1400 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1401.length; i += 1) {
    i1400.add(request.d('TMPro.TMP_Style', i1401[i + 0]));
  }
  i1398.m_StyleList = i1400
  return i1398
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1404 = root || request.c( 'TMPro.TMP_Style' )
  var i1405 = data
  i1404.m_Name = i1405[0]
  i1404.m_HashCode = i1405[1]
  i1404.m_OpeningDefinition = i1405[2]
  i1404.m_ClosingDefinition = i1405[3]
  i1404.m_OpeningTagArray = i1405[4]
  i1404.m_ClosingTagArray = i1405[5]
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1407 = data
  var i1409 = i1407[0]
  var i1408 = []
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1409[i + 0]) );
  }
  i1406.files = i1408
  i1406.componentToPrefabIds = i1407[1]
  return i1406
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1412 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1413 = data
  i1412.path = i1413[0]
  request.r(i1413[1], i1413[2], 0, i1412, 'unityObject')
  return i1412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1415 = data
  var i1417 = i1415[0]
  var i1416 = []
  for(var i = 0; i < i1417.length; i += 1) {
    i1416.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1417[i + 0]) );
  }
  i1414.scriptsExecutionOrder = i1416
  var i1419 = i1415[1]
  var i1418 = []
  for(var i = 0; i < i1419.length; i += 1) {
    i1418.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1419[i + 0]) );
  }
  i1414.sortingLayers = i1418
  var i1421 = i1415[2]
  var i1420 = []
  for(var i = 0; i < i1421.length; i += 1) {
    i1420.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1421[i + 0]) );
  }
  i1414.cullingLayers = i1420
  i1414.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1415[3], i1414.timeSettings)
  i1414.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1415[4], i1414.physicsSettings)
  i1414.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1415[5], i1414.physics2DSettings)
  i1414.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1415[6], i1414.qualitySettings)
  i1414.enableRealtimeShadows = !!i1415[7]
  i1414.enableAutoInstancing = !!i1415[8]
  i1414.enableStaticBatching = !!i1415[9]
  i1414.enableDynamicBatching = !!i1415[10]
  i1414.usePreservativeDynamicBatching = !!i1415[11]
  i1414.lightmapEncodingQuality = i1415[12]
  i1414.desiredColorSpace = i1415[13]
  var i1423 = i1415[14]
  var i1422 = []
  for(var i = 0; i < i1423.length; i += 1) {
    i1422.push( i1423[i + 0] );
  }
  i1414.allTags = i1422
  return i1414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1426 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1427 = data
  i1426.name = i1427[0]
  i1426.value = i1427[1]
  return i1426
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1430 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1431 = data
  i1430.id = i1431[0]
  i1430.name = i1431[1]
  i1430.value = i1431[2]
  return i1430
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1435 = data
  i1434.id = i1435[0]
  i1434.name = i1435[1]
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1436 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1437 = data
  i1436.fixedDeltaTime = i1437[0]
  i1436.maximumDeltaTime = i1437[1]
  i1436.timeScale = i1437[2]
  i1436.maximumParticleTimestep = i1437[3]
  return i1436
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1438 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1439 = data
  i1438.gravity = new pc.Vec3( i1439[0], i1439[1], i1439[2] )
  i1438.defaultSolverIterations = i1439[3]
  i1438.bounceThreshold = i1439[4]
  i1438.autoSyncTransforms = !!i1439[5]
  i1438.autoSimulation = !!i1439[6]
  var i1441 = i1439[7]
  var i1440 = []
  for(var i = 0; i < i1441.length; i += 1) {
    i1440.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1441[i + 0]) );
  }
  i1438.collisionMatrix = i1440
  return i1438
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1444 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1445 = data
  i1444.enabled = !!i1445[0]
  i1444.layerId = i1445[1]
  i1444.otherLayerId = i1445[2]
  return i1444
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1447 = data
  request.r(i1447[0], i1447[1], 0, i1446, 'material')
  i1446.gravity = new pc.Vec2( i1447[2], i1447[3] )
  i1446.positionIterations = i1447[4]
  i1446.velocityIterations = i1447[5]
  i1446.velocityThreshold = i1447[6]
  i1446.maxLinearCorrection = i1447[7]
  i1446.maxAngularCorrection = i1447[8]
  i1446.maxTranslationSpeed = i1447[9]
  i1446.maxRotationSpeed = i1447[10]
  i1446.baumgarteScale = i1447[11]
  i1446.baumgarteTOIScale = i1447[12]
  i1446.timeToSleep = i1447[13]
  i1446.linearSleepTolerance = i1447[14]
  i1446.angularSleepTolerance = i1447[15]
  i1446.defaultContactOffset = i1447[16]
  i1446.autoSimulation = !!i1447[17]
  i1446.queriesHitTriggers = !!i1447[18]
  i1446.queriesStartInColliders = !!i1447[19]
  i1446.callbacksOnDisable = !!i1447[20]
  i1446.reuseCollisionCallbacks = !!i1447[21]
  i1446.autoSyncTransforms = !!i1447[22]
  var i1449 = i1447[23]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1449[i + 0]) );
  }
  i1446.collisionMatrix = i1448
  return i1446
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1452 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1453 = data
  i1452.enabled = !!i1453[0]
  i1452.layerId = i1453[1]
  i1452.otherLayerId = i1453[2]
  return i1452
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1455 = data
  var i1457 = i1455[0]
  var i1456 = []
  for(var i = 0; i < i1457.length; i += 1) {
    i1456.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1457[i + 0]) );
  }
  i1454.qualityLevels = i1456
  var i1459 = i1455[1]
  var i1458 = []
  for(var i = 0; i < i1459.length; i += 1) {
    i1458.push( i1459[i + 0] );
  }
  i1454.names = i1458
  i1454.shadows = i1455[2]
  i1454.anisotropicFiltering = i1455[3]
  i1454.antiAliasing = i1455[4]
  i1454.lodBias = i1455[5]
  i1454.shadowCascades = i1455[6]
  i1454.shadowDistance = i1455[7]
  i1454.shadowmaskMode = i1455[8]
  i1454.shadowProjection = i1455[9]
  i1454.shadowResolution = i1455[10]
  i1454.softParticles = !!i1455[11]
  i1454.softVegetation = !!i1455[12]
  i1454.activeColorSpace = i1455[13]
  i1454.desiredColorSpace = i1455[14]
  i1454.masterTextureLimit = i1455[15]
  i1454.maxQueuedFrames = i1455[16]
  i1454.particleRaycastBudget = i1455[17]
  i1454.pixelLightCount = i1455[18]
  i1454.realtimeReflectionProbes = !!i1455[19]
  i1454.shadowCascade2Split = i1455[20]
  i1454.shadowCascade4Split = new pc.Vec3( i1455[21], i1455[22], i1455[23] )
  i1454.streamingMipmapsActive = !!i1455[24]
  i1454.vSyncCount = i1455[25]
  i1454.asyncUploadBufferSize = i1455[26]
  i1454.asyncUploadTimeSlice = i1455[27]
  i1454.billboardsFaceCameraPosition = !!i1455[28]
  i1454.shadowNearPlaneOffset = i1455[29]
  i1454.streamingMipmapsMemoryBudget = i1455[30]
  i1454.maximumLODLevel = i1455[31]
  i1454.streamingMipmapsAddAllCameras = !!i1455[32]
  i1454.streamingMipmapsMaxLevelReduction = i1455[33]
  i1454.streamingMipmapsRenderersPerFrame = i1455[34]
  i1454.resolutionScalingFixedDPIFactor = i1455[35]
  i1454.streamingMipmapsMaxFileIORequests = i1455[36]
  i1454.currentQualityLevel = i1455[37]
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1463 = data
  i1462.name = i1463[0]
  var i1465 = i1463[1]
  var i1464 = []
  for(var i = 0; i < i1465.length; i += 1) {
    i1464.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1465[i + 0]) );
  }
  i1462.tos = i1464
  var i1467 = i1463[2]
  var i1466 = []
  for(var i = 0; i < i1467.length; i += 1) {
    i1466.push( i1467[i + 0] );
  }
  i1462.constant = i1466
  i1462.isValid = !!i1463[3]
  i1462.isHuman = !!i1463[4]
  i1462.hasRootMotion = !!i1463[5]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1471 = data
  i1470.hash = i1471[0]
  i1470.path = i1471[1]
  return i1470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1475 = data
  i1474.weight = i1475[0]
  i1474.vertices = i1475[1]
  i1474.normals = i1475[2]
  i1474.tangents = i1475[3]
  return i1474
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1476 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1477 = data
  request.r(i1477[0], i1477[1], 0, i1476, 'm_ObjectArgument')
  i1476.m_ObjectArgumentAssemblyTypeName = i1477[2]
  i1476.m_IntArgument = i1477[3]
  i1476.m_FloatArgument = i1477[4]
  i1476.m_StringArgument = i1477[5]
  i1476.m_BoolArgument = !!i1477[6]
  return i1476
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1478 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i1479 = data
  i1478.m_GlyphIndex = i1479[0]
  i1478.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i1479[1], i1478.m_GlyphValueRecord)
  return i1478
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i1480 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i1481 = data
  i1480.m_XCoordinate = i1481[0]
  i1480.m_YCoordinate = i1481[1]
  return i1480
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i1482 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i1483 = data
  i1482.m_XPositionAdjustment = i1483[0]
  i1482.m_YPositionAdjustment = i1483[1]
  return i1482
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1484 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1485 = data
  i1484.xPlacement = i1485[0]
  i1484.yPlacement = i1485[1]
  i1484.xAdvance = i1485[2]
  i1484.yAdvance = i1485[3]
  return i1484
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i1486 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i1487 = data
  i1486.m_XPlacement = i1487[0]
  i1486.m_YPlacement = i1487[1]
  i1486.m_XAdvance = i1487[2]
  i1486.m_YAdvance = i1487[3]
  return i1486
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.PhysicMaterial":{"name":0,"bounciness":1,"dynamicFriction":2,"staticFriction":3,"frictionCombine":4,"bounceCombine":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController":{"name":0,"_runtimeAnimatorController":1,"_originalAnimationClips":3,"_overrideAnimationClips":4,"_animationClips":5,"_animationClipPairs":6},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"75":[76],"77":[76],"78":[76],"79":[76],"80":[76],"81":[76],"82":[55],"83":[59],"84":[28],"85":[28],"86":[28],"87":[28],"88":[28],"89":[28],"90":[91],"92":[91],"93":[91],"94":[91],"95":[91],"96":[91],"97":[91],"98":[91],"99":[91],"100":[91],"101":[91],"102":[91],"103":[91],"104":[59],"105":[38],"106":[107],"108":[107],"7":[6],"51":[50],"109":[28],"110":[111],"11":[8],"112":[6],"113":[13,6],"114":[38],"115":[13,6],"116":[6],"117":[6],"118":[38,6],"19":[6,13],"119":[120],"121":[120],"122":[120],"123":[6],"124":[6],"9":[7],"14":[13,6],"125":[6],"8":[7],"126":[6],"26":[6],"127":[6],"128":[6],"129":[6],"130":[6],"131":[6],"18":[6],"132":[6],"133":[13,6],"134":[6],"135":[6],"136":[6],"137":[6],"138":[13,6],"139":[6],"140":[4],"141":[4],"5":[4],"142":[4],"143":[59],"144":[59]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Cubemap","UnityEngine.EventSystems.UIBehaviour","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.MonoBehaviour","Playable.ResponsiveCanvasScaler","Joystick","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.Button","JumpButton","UnityEngine.UI.Mask","TMPro.TextMeshProUGUI","TMPro.TMP_FontAsset","UnityEngine.Material","TutController","HideOnPointer","DG.Tweening.DOTweenAnimation","UnityEngine.CanvasGroup","UnityEngine.UI.GridLayoutGroup","UnityEngine.BoxCollider","UnityEngine.Rigidbody","Gift","UnityEngine.AudioClip","UnityEngine.ParticleSystem","UnityEngine.Transform","SoundHint","MonsterSelector","UnityEngine.GameObject","UnityEngine.MeshFilter","UnityEngine.Mesh","UnityEngine.MeshRenderer","UnityEngine.ParticleSystemRenderer","UnityEngine.SpriteRenderer","CharacterMotor","CharacterInput","GroundChecker","CharacterRotation","CharacterAnimation","UnityEngine.Animator","CharacterCollect","UnityEngine.CapsuleCollider","UnityEngine.PhysicsMaterial","UnityEngine.AudioSource","FootstepAudio","UnityEngine.AnimatorOverrideController","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.SkinnedMeshRenderer","CameraFollow","CameraLook","InputManager","UnityEngine.Camera","UnityEngine.AudioListener","CameraCollision","GameController","CollectionScreen","AudioController","LunaController","UnityEngine.MeshCollider","AnimalWander","UnityEngine.Light","UnityEngine.AnimationClip","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.ConstantForce","UnityEngine.FixedJoint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Elevator","Ladder","UnityEngine.Collider","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","TMPro.TextContainer","TMPro.TextMeshPro","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.ScrollRect","UnityEngine.UI.Scrollbar","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "6000.0.78f1";

Deserializers.productName = "SBFM_V01";

Deserializers.lunaInitializationTime = "12/10/2026 07:41:26";

Deserializers.lunaDaysRunning = "0.8";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "C1_2612_DatDV_BAH_V07_HoaiTT";

Deserializers.lunaAppID = "39964";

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

Deserializers.runtimeAnalysisExcludedClassesCount = "1678";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4835";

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

Deserializers.buildID = "58e0de77-1e7c-4e6e-ba04-0428db413d43";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

