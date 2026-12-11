var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2232 = root || request.c( 'UnityEngine.JointSpring' )
  var i2233 = data
  i2232.spring = i2233[0]
  i2232.damper = i2233[1]
  i2232.targetPosition = i2233[2]
  return i2232
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2234 = root || request.c( 'UnityEngine.JointMotor' )
  var i2235 = data
  i2234.m_TargetVelocity = i2235[0]
  i2234.m_Force = i2235[1]
  i2234.m_FreeSpin = i2235[2]
  return i2234
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2236 = root || request.c( 'UnityEngine.JointLimits' )
  var i2237 = data
  i2236.m_Min = i2237[0]
  i2236.m_Max = i2237[1]
  i2236.m_Bounciness = i2237[2]
  i2236.m_BounceMinVelocity = i2237[3]
  i2236.m_ContactDistance = i2237[4]
  i2236.minBounce = i2237[5]
  i2236.maxBounce = i2237[6]
  return i2236
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2238 = root || request.c( 'UnityEngine.JointDrive' )
  var i2239 = data
  i2238.m_PositionSpring = i2239[0]
  i2238.m_PositionDamper = i2239[1]
  i2238.m_MaximumForce = i2239[2]
  i2238.m_UseAcceleration = i2239[3]
  return i2238
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2240 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2241 = data
  i2240.m_Spring = i2241[0]
  i2240.m_Damper = i2241[1]
  return i2240
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2242 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2243 = data
  i2242.m_Limit = i2243[0]
  i2242.m_Bounciness = i2243[1]
  i2242.m_ContactDistance = i2243[2]
  return i2242
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2244 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2245 = data
  i2244.m_ExtremumSlip = i2245[0]
  i2244.m_ExtremumValue = i2245[1]
  i2244.m_AsymptoteSlip = i2245[2]
  i2244.m_AsymptoteValue = i2245[3]
  i2244.m_Stiffness = i2245[4]
  return i2244
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2246 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2247 = data
  i2246.m_LowerAngle = i2247[0]
  i2246.m_UpperAngle = i2247[1]
  return i2246
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2248 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2249 = data
  i2248.m_MotorSpeed = i2249[0]
  i2248.m_MaximumMotorTorque = i2249[1]
  return i2248
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2250 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2251 = data
  i2250.m_DampingRatio = i2251[0]
  i2250.m_Frequency = i2251[1]
  i2250.m_Angle = i2251[2]
  return i2250
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2252 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2253 = data
  i2252.m_LowerTranslation = i2253[0]
  i2252.m_UpperTranslation = i2253[1]
  return i2252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2255 = data
  i2254.name = i2255[0]
  i2254.width = i2255[1]
  i2254.height = i2255[2]
  i2254.mipmapCount = i2255[3]
  i2254.anisoLevel = i2255[4]
  i2254.filterMode = i2255[5]
  i2254.hdr = !!i2255[6]
  i2254.format = i2255[7]
  i2254.wrapMode = i2255[8]
  i2254.alphaIsTransparency = !!i2255[9]
  i2254.alphaSource = i2255[10]
  i2254.graphicsFormat = i2255[11]
  i2254.sRGBTexture = !!i2255[12]
  i2254.desiredColorSpace = i2255[13]
  i2254.wrapU = i2255[14]
  i2254.wrapV = i2255[15]
  return i2254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2256 = root || new pc.UnityMaterial()
  var i2257 = data
  i2256.name = i2257[0]
  request.r(i2257[1], i2257[2], 0, i2256, 'shader')
  i2256.renderQueue = i2257[3]
  i2256.enableInstancing = !!i2257[4]
  var i2259 = i2257[5]
  var i2258 = []
  for(var i = 0; i < i2259.length; i += 1) {
    i2258.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2259[i + 0]) );
  }
  i2256.floatParameters = i2258
  var i2261 = i2257[6]
  var i2260 = []
  for(var i = 0; i < i2261.length; i += 1) {
    i2260.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2261[i + 0]) );
  }
  i2256.colorParameters = i2260
  var i2263 = i2257[7]
  var i2262 = []
  for(var i = 0; i < i2263.length; i += 1) {
    i2262.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2263[i + 0]) );
  }
  i2256.vectorParameters = i2262
  var i2265 = i2257[8]
  var i2264 = []
  for(var i = 0; i < i2265.length; i += 1) {
    i2264.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2265[i + 0]) );
  }
  i2256.textureParameters = i2264
  var i2267 = i2257[9]
  var i2266 = []
  for(var i = 0; i < i2267.length; i += 1) {
    i2266.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2267[i + 0]) );
  }
  i2256.materialFlags = i2266
  return i2256
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2271 = data
  i2270.name = i2271[0]
  i2270.value = i2271[1]
  return i2270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2275 = data
  i2274.name = i2275[0]
  i2274.value = new pc.Color(i2275[1], i2275[2], i2275[3], i2275[4])
  return i2274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2279 = data
  i2278.name = i2279[0]
  i2278.value = new pc.Vec4( i2279[1], i2279[2], i2279[3], i2279[4] )
  return i2278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2282 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2283 = data
  i2282.name = i2283[0]
  request.r(i2283[1], i2283[2], 0, i2282, 'value')
  return i2282
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2287 = data
  i2286.name = i2287[0]
  i2286.enabled = !!i2287[1]
  return i2286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2288 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2289 = data
  i2288.name = i2289[0]
  i2288.halfPrecision = !!i2289[1]
  i2288.useSimplification = !!i2289[2]
  i2288.useUInt32IndexFormat = !!i2289[3]
  i2288.vertexCount = i2289[4]
  i2288.aabb = i2289[5]
  var i2291 = i2289[6]
  var i2290 = []
  for(var i = 0; i < i2291.length; i += 1) {
    i2290.push( !!i2291[i + 0] );
  }
  i2288.streams = i2290
  i2288.vertices = i2289[7]
  var i2293 = i2289[8]
  var i2292 = []
  for(var i = 0; i < i2293.length; i += 1) {
    i2292.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2293[i + 0]) );
  }
  i2288.subMeshes = i2292
  var i2295 = i2289[9]
  var i2294 = []
  for(var i = 0; i < i2295.length; i += 16) {
    i2294.push( new pc.Mat4().setData(i2295[i + 0], i2295[i + 1], i2295[i + 2], i2295[i + 3],  i2295[i + 4], i2295[i + 5], i2295[i + 6], i2295[i + 7],  i2295[i + 8], i2295[i + 9], i2295[i + 10], i2295[i + 11],  i2295[i + 12], i2295[i + 13], i2295[i + 14], i2295[i + 15]) );
  }
  i2288.bindposes = i2294
  var i2297 = i2289[10]
  var i2296 = []
  for(var i = 0; i < i2297.length; i += 1) {
    i2296.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2297[i + 0]) );
  }
  i2288.blendShapes = i2296
  return i2288
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2303 = data
  i2302.triangles = i2303[0]
  return i2302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2309 = data
  i2308.name = i2309[0]
  var i2311 = i2309[1]
  var i2310 = []
  for(var i = 0; i < i2311.length; i += 1) {
    i2310.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2311[i + 0]) );
  }
  i2308.frames = i2310
  return i2308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i2312 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i2313 = data
  i2312.name = i2313[0]
  i2312.atlasId = i2313[1]
  i2312.mipmapCount = i2313[2]
  i2312.hdr = !!i2313[3]
  i2312.size = i2313[4]
  i2312.anisoLevel = i2313[5]
  i2312.filterMode = i2313[6]
  var i2315 = i2313[7]
  var i2314 = []
  for(var i = 0; i < i2315.length; i += 4) {
    i2314.push( UnityEngine.Rect.MinMaxRect(i2315[i + 0], i2315[i + 1], i2315[i + 2], i2315[i + 3]) );
  }
  i2312.rects = i2314
  i2312.wrapU = i2313[8]
  i2312.wrapV = i2313[9]
  return i2312
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2318 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2319 = data
  i2318.name = i2319[0]
  i2318.index = i2319[1]
  i2318.startup = !!i2319[2]
  return i2318
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2320 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2321 = data
  request.r(i2321[0], i2321[1], 0, i2320, 'm_FirstSelected')
  i2320.m_sendNavigationEvents = !!i2321[2]
  i2320.m_DragThreshold = i2321[3]
  return i2320
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2322 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2323 = data
  i2322.m_HorizontalAxis = i2323[0]
  i2322.m_VerticalAxis = i2323[1]
  i2322.m_SubmitButton = i2323[2]
  i2322.m_CancelButton = i2323[3]
  i2322.m_InputActionsPerSecond = i2323[4]
  i2322.m_RepeatDelay = i2323[5]
  i2322.m_ForceModuleActive = !!i2323[6]
  i2322.m_SendPointerHoverToParent = !!i2323[7]
  return i2322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2325 = data
  i2324.name = i2325[0]
  i2324.tagId = i2325[1]
  i2324.enabled = !!i2325[2]
  i2324.isStatic = !!i2325[3]
  i2324.layer = i2325[4]
  return i2324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2327 = data
  i2326.pivot = new pc.Vec2( i2327[0], i2327[1] )
  i2326.anchorMin = new pc.Vec2( i2327[2], i2327[3] )
  i2326.anchorMax = new pc.Vec2( i2327[4], i2327[5] )
  i2326.sizeDelta = new pc.Vec2( i2327[6], i2327[7] )
  i2326.anchoredPosition3D = new pc.Vec3( i2327[8], i2327[9], i2327[10] )
  i2326.rotation = new pc.Quat(i2327[11], i2327[12], i2327[13], i2327[14])
  i2326.scale = new pc.Vec3( i2327[15], i2327[16], i2327[17] )
  return i2326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2328 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2329 = data
  i2328.planeDistance = i2329[0]
  i2328.referencePixelsPerUnit = i2329[1]
  i2328.isFallbackOverlay = !!i2329[2]
  i2328.renderMode = i2329[3]
  i2328.renderOrder = i2329[4]
  i2328.sortingLayerName = i2329[5]
  i2328.sortingOrder = i2329[6]
  i2328.scaleFactor = i2329[7]
  request.r(i2329[8], i2329[9], 0, i2328, 'worldCamera')
  i2328.overrideSorting = !!i2329[10]
  i2328.pixelPerfect = !!i2329[11]
  i2328.targetDisplay = i2329[12]
  i2328.overridePixelPerfect = !!i2329[13]
  i2328.enabled = !!i2329[14]
  return i2328
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2330 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2331 = data
  i2330.m_UiScaleMode = i2331[0]
  i2330.m_ReferencePixelsPerUnit = i2331[1]
  i2330.m_ScaleFactor = i2331[2]
  i2330.m_ReferenceResolution = new pc.Vec2( i2331[3], i2331[4] )
  i2330.m_ScreenMatchMode = i2331[5]
  i2330.m_MatchWidthOrHeight = i2331[6]
  i2330.m_PhysicalUnit = i2331[7]
  i2330.m_FallbackScreenDPI = i2331[8]
  i2330.m_DefaultSpriteDPI = i2331[9]
  i2330.m_DynamicPixelsPerUnit = i2331[10]
  i2330.m_PresetInfoIsWorld = !!i2331[11]
  return i2330
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2332 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2333 = data
  i2332.m_IgnoreReversedGraphics = !!i2333[0]
  i2332.m_BlockingObjects = i2333[1]
  i2332.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2333[2] )
  return i2332
}

Deserializers["Playable.ResponsiveCanvasScaler"] = function (request, data, root) {
  var i2334 = root || request.c( 'Playable.ResponsiveCanvasScaler' )
  var i2335 = data
  i2334._referenceResolution = new pc.Vec2( i2335[0], i2335[1] )
  i2334._portraitMatch = i2335[2]
  i2334._landscapeMatch = i2335[3]
  i2334._squareMatch = i2335[4]
  i2334._portraitAspectThreshold = i2335[5]
  i2334._landscapeAspectThreshold = i2335[6]
  i2334._aspectEpsilon = i2335[7]
  return i2334
}

Deserializers["Joystick"] = function (request, data, root) {
  var i2336 = root || request.c( 'Joystick' )
  var i2337 = data
  request.r(i2337[0], i2337[1], 0, i2336, 'background')
  request.r(i2337[2], i2337[3], 0, i2336, 'joy')
  i2336.deadZone = i2337[4]
  return i2336
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2338 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2339 = data
  i2338.cullTransparentMesh = !!i2339[0]
  return i2338
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2340 = root || request.c( 'UnityEngine.UI.Image' )
  var i2341 = data
  request.r(i2341[0], i2341[1], 0, i2340, 'm_Sprite')
  i2340.m_Type = i2341[2]
  i2340.m_PreserveAspect = !!i2341[3]
  i2340.m_FillCenter = !!i2341[4]
  i2340.m_FillMethod = i2341[5]
  i2340.m_FillAmount = i2341[6]
  i2340.m_FillClockwise = !!i2341[7]
  i2340.m_FillOrigin = i2341[8]
  i2340.m_UseSpriteMesh = !!i2341[9]
  i2340.m_PixelsPerUnitMultiplier = i2341[10]
  request.r(i2341[11], i2341[12], 0, i2340, 'm_Material')
  i2340.m_Maskable = !!i2341[13]
  i2340.m_Color = new pc.Color(i2341[14], i2341[15], i2341[16], i2341[17])
  i2340.m_RaycastTarget = !!i2341[18]
  i2340.m_RaycastPadding = new pc.Vec4( i2341[19], i2341[20], i2341[21], i2341[22] )
  return i2340
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2342 = root || request.c( 'UnityEngine.UI.Button' )
  var i2343 = data
  i2342.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2343[0], i2342.m_OnClick)
  i2342.m_Navigation = request.d('UnityEngine.UI.Navigation', i2343[1], i2342.m_Navigation)
  i2342.m_Transition = i2343[2]
  i2342.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2343[3], i2342.m_Colors)
  i2342.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2343[4], i2342.m_SpriteState)
  i2342.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2343[5], i2342.m_AnimationTriggers)
  i2342.m_Interactable = !!i2343[6]
  request.r(i2343[7], i2343[8], 0, i2342, 'm_TargetGraphic')
  return i2342
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2344 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2345 = data
  i2344.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2345[0], i2344.m_PersistentCalls)
  return i2344
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2346 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2347 = data
  var i2349 = i2347[0]
  var i2348 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2349.length; i += 1) {
    i2348.add(request.d('UnityEngine.Events.PersistentCall', i2349[i + 0]));
  }
  i2346.m_Calls = i2348
  return i2346
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2352 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2353 = data
  request.r(i2353[0], i2353[1], 0, i2352, 'm_Target')
  i2352.m_TargetAssemblyTypeName = i2353[2]
  i2352.m_MethodName = i2353[3]
  i2352.m_Mode = i2353[4]
  i2352.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2353[5], i2352.m_Arguments)
  i2352.m_CallState = i2353[6]
  return i2352
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2354 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2355 = data
  i2354.m_Mode = i2355[0]
  i2354.m_WrapAround = !!i2355[1]
  request.r(i2355[2], i2355[3], 0, i2354, 'm_SelectOnUp')
  request.r(i2355[4], i2355[5], 0, i2354, 'm_SelectOnDown')
  request.r(i2355[6], i2355[7], 0, i2354, 'm_SelectOnLeft')
  request.r(i2355[8], i2355[9], 0, i2354, 'm_SelectOnRight')
  return i2354
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2356 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2357 = data
  i2356.m_NormalColor = new pc.Color(i2357[0], i2357[1], i2357[2], i2357[3])
  i2356.m_HighlightedColor = new pc.Color(i2357[4], i2357[5], i2357[6], i2357[7])
  i2356.m_PressedColor = new pc.Color(i2357[8], i2357[9], i2357[10], i2357[11])
  i2356.m_SelectedColor = new pc.Color(i2357[12], i2357[13], i2357[14], i2357[15])
  i2356.m_DisabledColor = new pc.Color(i2357[16], i2357[17], i2357[18], i2357[19])
  i2356.m_ColorMultiplier = i2357[20]
  i2356.m_FadeDuration = i2357[21]
  return i2356
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2358 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2359 = data
  request.r(i2359[0], i2359[1], 0, i2358, 'm_HighlightedSprite')
  request.r(i2359[2], i2359[3], 0, i2358, 'm_PressedSprite')
  request.r(i2359[4], i2359[5], 0, i2358, 'm_SelectedSprite')
  request.r(i2359[6], i2359[7], 0, i2358, 'm_DisabledSprite')
  return i2358
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2360 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2361 = data
  i2360.m_NormalTrigger = i2361[0]
  i2360.m_HighlightedTrigger = i2361[1]
  i2360.m_PressedTrigger = i2361[2]
  i2360.m_SelectedTrigger = i2361[3]
  i2360.m_DisabledTrigger = i2361[4]
  return i2360
}

Deserializers["JumpButton"] = function (request, data, root) {
  var i2362 = root || request.c( 'JumpButton' )
  var i2363 = data
  request.r(i2363[0], i2363[1], 0, i2362, 'button')
  return i2362
}

Deserializers["UnityEngine.UI.Mask"] = function (request, data, root) {
  var i2364 = root || request.c( 'UnityEngine.UI.Mask' )
  var i2365 = data
  i2364.m_ShowMaskGraphic = !!i2365[0]
  return i2364
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2366 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2367 = data
  i2366.m_hasFontAssetChanged = !!i2367[0]
  request.r(i2367[1], i2367[2], 0, i2366, 'm_baseMaterial')
  i2366.m_maskOffset = new pc.Vec4( i2367[3], i2367[4], i2367[5], i2367[6] )
  i2366.m_text = i2367[7]
  i2366.m_isRightToLeft = !!i2367[8]
  request.r(i2367[9], i2367[10], 0, i2366, 'm_fontAsset')
  request.r(i2367[11], i2367[12], 0, i2366, 'm_sharedMaterial')
  var i2369 = i2367[13]
  var i2368 = []
  for(var i = 0; i < i2369.length; i += 2) {
  request.r(i2369[i + 0], i2369[i + 1], 2, i2368, '')
  }
  i2366.m_fontSharedMaterials = i2368
  request.r(i2367[14], i2367[15], 0, i2366, 'm_fontMaterial')
  var i2371 = i2367[16]
  var i2370 = []
  for(var i = 0; i < i2371.length; i += 2) {
  request.r(i2371[i + 0], i2371[i + 1], 2, i2370, '')
  }
  i2366.m_fontMaterials = i2370
  i2366.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2367[17], i2367[18], i2367[19], i2367[20])
  i2366.m_fontColor = new pc.Color(i2367[21], i2367[22], i2367[23], i2367[24])
  i2366.m_enableVertexGradient = !!i2367[25]
  i2366.m_colorMode = i2367[26]
  i2366.m_fontColorGradient = request.d('TMPro.VertexGradient', i2367[27], i2366.m_fontColorGradient)
  request.r(i2367[28], i2367[29], 0, i2366, 'm_fontColorGradientPreset')
  request.r(i2367[30], i2367[31], 0, i2366, 'm_spriteAsset')
  i2366.m_tintAllSprites = !!i2367[32]
  request.r(i2367[33], i2367[34], 0, i2366, 'm_StyleSheet')
  i2366.m_TextStyleHashCode = i2367[35]
  i2366.m_overrideHtmlColors = !!i2367[36]
  i2366.m_faceColor = UnityEngine.Color32.ConstructColor(i2367[37], i2367[38], i2367[39], i2367[40])
  i2366.m_fontSize = i2367[41]
  i2366.m_fontSizeBase = i2367[42]
  i2366.m_fontWeight = i2367[43]
  i2366.m_enableAutoSizing = !!i2367[44]
  i2366.m_fontSizeMin = i2367[45]
  i2366.m_fontSizeMax = i2367[46]
  i2366.m_fontStyle = i2367[47]
  i2366.m_HorizontalAlignment = i2367[48]
  i2366.m_VerticalAlignment = i2367[49]
  i2366.m_textAlignment = i2367[50]
  i2366.m_characterSpacing = i2367[51]
  i2366.m_characterHorizontalScale = i2367[52]
  i2366.m_wordSpacing = i2367[53]
  i2366.m_lineSpacing = i2367[54]
  i2366.m_lineSpacingMax = i2367[55]
  i2366.m_paragraphSpacing = i2367[56]
  i2366.m_charWidthMaxAdj = i2367[57]
  i2366.m_TextWrappingMode = i2367[58]
  i2366.m_wordWrappingRatios = i2367[59]
  i2366.m_overflowMode = i2367[60]
  request.r(i2367[61], i2367[62], 0, i2366, 'm_linkedTextComponent')
  request.r(i2367[63], i2367[64], 0, i2366, 'parentLinkedComponent')
  i2366.m_enableKerning = !!i2367[65]
  var i2373 = i2367[66]
  var i2372 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2373.length; i += 1) {
    i2372.add(i2373[i + 0]);
  }
  i2366.m_ActiveFontFeatures = i2372
  i2366.m_enableExtraPadding = !!i2367[67]
  i2366.checkPaddingRequired = !!i2367[68]
  i2366.m_isRichText = !!i2367[69]
  i2366.m_parseCtrlCharacters = !!i2367[70]
  i2366.m_isOrthographic = !!i2367[71]
  i2366.m_isCullingEnabled = !!i2367[72]
  i2366.m_horizontalMapping = i2367[73]
  i2366.m_verticalMapping = i2367[74]
  i2366.m_uvLineOffset = i2367[75]
  i2366.m_geometrySortingOrder = i2367[76]
  i2366.m_IsTextObjectScaleStatic = !!i2367[77]
  i2366.m_VertexBufferAutoSizeReduction = !!i2367[78]
  i2366.m_useMaxVisibleDescender = !!i2367[79]
  i2366.m_pageToDisplay = i2367[80]
  i2366.m_margin = new pc.Vec4( i2367[81], i2367[82], i2367[83], i2367[84] )
  i2366.m_isUsingLegacyAnimationComponent = !!i2367[85]
  i2366.m_isVolumetricText = !!i2367[86]
  request.r(i2367[87], i2367[88], 0, i2366, 'm_Material')
  i2366.m_EmojiFallbackSupport = !!i2367[89]
  i2366.m_Maskable = !!i2367[90]
  i2366.m_Color = new pc.Color(i2367[91], i2367[92], i2367[93], i2367[94])
  i2366.m_RaycastTarget = !!i2367[95]
  i2366.m_RaycastPadding = new pc.Vec4( i2367[96], i2367[97], i2367[98], i2367[99] )
  return i2366
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2376 = root || request.c( 'TMPro.VertexGradient' )
  var i2377 = data
  i2376.topLeft = new pc.Color(i2377[0], i2377[1], i2377[2], i2377[3])
  i2376.topRight = new pc.Color(i2377[4], i2377[5], i2377[6], i2377[7])
  i2376.bottomLeft = new pc.Color(i2377[8], i2377[9], i2377[10], i2377[11])
  i2376.bottomRight = new pc.Color(i2377[12], i2377[13], i2377[14], i2377[15])
  return i2376
}

Deserializers["TutController"] = function (request, data, root) {
  var i2380 = root || request.c( 'TutController' )
  var i2381 = data
  request.r(i2381[0], i2381[1], 0, i2380, 'tutScene')
  request.r(i2381[2], i2381[3], 0, i2380, 'startTut')
  request.r(i2381[4], i2381[5], 0, i2380, 'playTut')
  request.r(i2381[6], i2381[7], 0, i2380, 'farTut')
  request.r(i2381[8], i2381[9], 0, i2380, 'failTut')
  return i2380
}

Deserializers["DG.Tweening.DOTweenAnimation"] = function (request, data, root) {
  var i2382 = root || request.c( 'DG.Tweening.DOTweenAnimation' )
  var i2383 = data
  i2382.targetIsSelf = !!i2383[0]
  request.r(i2383[1], i2383[2], 0, i2382, 'targetGO')
  i2382.tweenTargetIsTargetGO = !!i2383[3]
  i2382.delay = i2383[4]
  i2382.duration = i2383[5]
  i2382.easeType = i2383[6]
  i2382.easeCurve = new pc.AnimationCurve( { keys_flow: i2383[7] } )
  i2382.loopType = i2383[8]
  i2382.loops = i2383[9]
  i2382.id = i2383[10]
  i2382.isRelative = !!i2383[11]
  i2382.isFrom = !!i2383[12]
  i2382.isIndependentUpdate = !!i2383[13]
  i2382.autoKill = !!i2383[14]
  i2382.autoGenerate = !!i2383[15]
  i2382.isActive = !!i2383[16]
  i2382.isValid = !!i2383[17]
  request.r(i2383[18], i2383[19], 0, i2382, 'target')
  i2382.animationType = i2383[20]
  i2382.targetType = i2383[21]
  i2382.forcedTargetType = i2383[22]
  i2382.autoPlay = !!i2383[23]
  i2382.useTargetAsV3 = !!i2383[24]
  i2382.endValueFloat = i2383[25]
  i2382.endValueV3 = new pc.Vec3( i2383[26], i2383[27], i2383[28] )
  i2382.endValueV2 = new pc.Vec2( i2383[29], i2383[30] )
  i2382.endValueColor = new pc.Color(i2383[31], i2383[32], i2383[33], i2383[34])
  i2382.endValueString = i2383[35]
  i2382.endValueRect = UnityEngine.Rect.MinMaxRect(i2383[36], i2383[37], i2383[38], i2383[39])
  request.r(i2383[40], i2383[41], 0, i2382, 'endValueTransform')
  i2382.optionalBool0 = !!i2383[42]
  i2382.optionalBool1 = !!i2383[43]
  i2382.optionalFloat0 = i2383[44]
  i2382.optionalInt0 = i2383[45]
  i2382.optionalRotationMode = i2383[46]
  i2382.optionalScrambleMode = i2383[47]
  i2382.optionalShakeRandomnessMode = i2383[48]
  i2382.optionalString = i2383[49]
  i2382.updateType = i2383[50]
  i2382.isSpeedBased = !!i2383[51]
  i2382.hasOnStart = !!i2383[52]
  i2382.hasOnPlay = !!i2383[53]
  i2382.hasOnUpdate = !!i2383[54]
  i2382.hasOnStepComplete = !!i2383[55]
  i2382.hasOnComplete = !!i2383[56]
  i2382.hasOnTweenCreated = !!i2383[57]
  i2382.hasOnRewind = !!i2383[58]
  i2382.onStart = request.d('UnityEngine.Events.UnityEvent', i2383[59], i2382.onStart)
  i2382.onPlay = request.d('UnityEngine.Events.UnityEvent', i2383[60], i2382.onPlay)
  i2382.onUpdate = request.d('UnityEngine.Events.UnityEvent', i2383[61], i2382.onUpdate)
  i2382.onStepComplete = request.d('UnityEngine.Events.UnityEvent', i2383[62], i2382.onStepComplete)
  i2382.onComplete = request.d('UnityEngine.Events.UnityEvent', i2383[63], i2382.onComplete)
  i2382.onTweenCreated = request.d('UnityEngine.Events.UnityEvent', i2383[64], i2382.onTweenCreated)
  i2382.onRewind = request.d('UnityEngine.Events.UnityEvent', i2383[65], i2382.onRewind)
  return i2382
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i2384 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i2385 = data
  i2384.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2385[0], i2384.m_PersistentCalls)
  return i2384
}

Deserializers["HideOnPointer"] = function (request, data, root) {
  var i2386 = root || request.c( 'HideOnPointer' )
  var i2387 = data
  i2386.OnPointerDownEvent = request.d('System.Action', i2387[0], i2386.OnPointerDownEvent)
  return i2386
}

Deserializers["System.Action"] = function (request, data, root) {
  var i2388 = root || request.c( 'System.Action' )
  var i2389 = data
  return i2388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i2390 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i2391 = data
  i2390.m_Alpha = i2391[0]
  i2390.m_Interactable = !!i2391[1]
  i2390.m_BlocksRaycasts = !!i2391[2]
  i2390.m_IgnoreParentGroups = !!i2391[3]
  i2390.enabled = !!i2391[4]
  return i2390
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i2392 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i2393 = data
  i2392.m_StartCorner = i2393[0]
  i2392.m_StartAxis = i2393[1]
  i2392.m_CellSize = new pc.Vec2( i2393[2], i2393[3] )
  i2392.m_Spacing = new pc.Vec2( i2393[4], i2393[5] )
  i2392.m_Constraint = i2393[6]
  i2392.m_ConstraintCount = i2393[7]
  i2392.m_Padding = UnityEngine.RectOffset.FromPaddings(i2393[8], i2393[9], i2393[10], i2393[11])
  i2392.m_ChildAlignment = i2393[12]
  return i2392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2395 = data
  i2394.center = new pc.Vec3( i2395[0], i2395[1], i2395[2] )
  i2394.size = new pc.Vec3( i2395[3], i2395[4], i2395[5] )
  i2394.enabled = !!i2395[6]
  i2394.isTrigger = !!i2395[7]
  request.r(i2395[8], i2395[9], 0, i2394, 'material')
  return i2394
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i2396 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i2397 = data
  i2396.mass = i2397[0]
  i2396.drag = i2397[1]
  i2396.angularDrag = i2397[2]
  i2396.useGravity = !!i2397[3]
  i2396.isKinematic = !!i2397[4]
  i2396.constraints = i2397[5]
  i2396.maxAngularVelocity = i2397[6]
  i2396.collisionDetectionMode = i2397[7]
  i2396.interpolation = i2397[8]
  return i2396
}

Deserializers["Gift"] = function (request, data, root) {
  var i2398 = root || request.c( 'Gift' )
  var i2399 = data
  i2398.collectDone = !!i2399[0]
  var i2401 = i2399[1]
  var i2400 = new (System.Collections.Generic.List$1(Bridge.ns('Hint')))
  for(var i = 0; i < i2401.length; i += 2) {
  request.r(i2401[i + 0], i2401[i + 1], 1, i2400, '')
  }
  i2398.hints = i2400
  request.r(i2399[2], i2399[3], 0, i2398, 'collectSound')
  request.r(i2399[4], i2399[5], 0, i2398, 'collectEffect')
  request.r(i2399[6], i2399[7], 0, i2398, 'arrow')
  i2398.keepModelOnCollect = !!i2399[8]
  request.r(i2399[9], i2399[10], 0, i2398, 'checkmark')
  i2398.idleBobHeight = i2399[11]
  return i2398
}

Deserializers["SoundHint"] = function (request, data, root) {
  var i2404 = root || request.c( 'SoundHint' )
  var i2405 = data
  request.r(i2405[0], i2405[1], 0, i2404, 'Sound')
  request.r(i2405[2], i2405[3], 0, i2404, 'Source')
  return i2404
}

Deserializers["MonsterSelector"] = function (request, data, root) {
  var i2406 = root || request.c( 'MonsterSelector' )
  var i2407 = data
  i2406.monsterIndex = i2407[0]
  var i2409 = i2407[1]
  var i2408 = []
  for(var i = 0; i < i2409.length; i += 1) {
    i2408.push( request.d('MonsterSelector+MonsterEntry', i2409[i + 0]) );
  }
  i2406.monsters = i2408
  request.r(i2407[2], i2407[3], 0, i2406, 'hudIcon')
  request.r(i2407[4], i2407[5], 0, i2406, 'hudName')
  request.r(i2407[6], i2407[7], 0, i2406, 'unlockIcon')
  i2406.driveHud = !!i2407[8]
  return i2406
}

Deserializers["MonsterSelector+MonsterEntry"] = function (request, data, root) {
  var i2412 = root || request.c( 'MonsterSelector+MonsterEntry' )
  var i2413 = data
  i2412.displayName = i2413[0]
  request.r(i2413[1], i2413[2], 0, i2412, 'model')
  request.r(i2413[3], i2413[4], 0, i2412, 'icon')
  return i2412
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2414 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2415 = data
  request.r(i2415[0], i2415[1], 0, i2414, 'sharedMesh')
  return i2414
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2416 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2417 = data
  request.r(i2417[0], i2417[1], 0, i2416, 'additionalVertexStreams')
  i2416.enabled = !!i2417[2]
  request.r(i2417[3], i2417[4], 0, i2416, 'sharedMaterial')
  var i2419 = i2417[5]
  var i2418 = []
  for(var i = 0; i < i2419.length; i += 2) {
  request.r(i2419[i + 0], i2419[i + 1], 2, i2418, '')
  }
  i2416.sharedMaterials = i2418
  i2416.receiveShadows = !!i2417[6]
  i2416.shadowCastingMode = i2417[7]
  i2416.sortingLayerID = i2417[8]
  i2416.sortingOrder = i2417[9]
  i2416.lightmapIndex = i2417[10]
  i2416.lightmapSceneIndex = i2417[11]
  i2416.lightmapScaleOffset = new pc.Vec4( i2417[12], i2417[13], i2417[14], i2417[15] )
  i2416.lightProbeUsage = i2417[16]
  i2416.reflectionProbeUsage = i2417[17]
  return i2416
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2420 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2421 = data
  request.r(i2421[0], i2421[1], 0, i2420, 'mesh')
  i2420.meshCount = i2421[2]
  i2420.activeVertexStreamsCount = i2421[3]
  i2420.alignment = i2421[4]
  i2420.renderMode = i2421[5]
  i2420.sortMode = i2421[6]
  i2420.lengthScale = i2421[7]
  i2420.velocityScale = i2421[8]
  i2420.cameraVelocityScale = i2421[9]
  i2420.normalDirection = i2421[10]
  i2420.sortingFudge = i2421[11]
  i2420.minParticleSize = i2421[12]
  i2420.maxParticleSize = i2421[13]
  i2420.pivot = new pc.Vec3( i2421[14], i2421[15], i2421[16] )
  request.r(i2421[17], i2421[18], 0, i2420, 'trailMaterial')
  i2420.applyActiveColorSpace = !!i2421[19]
  i2420.enabled = !!i2421[20]
  request.r(i2421[21], i2421[22], 0, i2420, 'sharedMaterial')
  var i2423 = i2421[23]
  var i2422 = []
  for(var i = 0; i < i2423.length; i += 2) {
  request.r(i2423[i + 0], i2423[i + 1], 2, i2422, '')
  }
  i2420.sharedMaterials = i2422
  i2420.receiveShadows = !!i2421[24]
  i2420.shadowCastingMode = i2421[25]
  i2420.sortingLayerID = i2421[26]
  i2420.sortingOrder = i2421[27]
  i2420.lightmapIndex = i2421[28]
  i2420.lightmapSceneIndex = i2421[29]
  i2420.lightmapScaleOffset = new pc.Vec4( i2421[30], i2421[31], i2421[32], i2421[33] )
  i2420.lightProbeUsage = i2421[34]
  i2420.reflectionProbeUsage = i2421[35]
  return i2420
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2424 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2425 = data
  i2424.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2425[0], i2424.main)
  i2424.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2425[1], i2424.colorBySpeed)
  i2424.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2425[2], i2424.colorOverLifetime)
  i2424.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2425[3], i2424.emission)
  i2424.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2425[4], i2424.rotationBySpeed)
  i2424.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2425[5], i2424.rotationOverLifetime)
  i2424.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2425[6], i2424.shape)
  i2424.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2425[7], i2424.sizeBySpeed)
  i2424.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2425[8], i2424.sizeOverLifetime)
  i2424.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2425[9], i2424.textureSheetAnimation)
  i2424.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2425[10], i2424.velocityOverLifetime)
  i2424.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2425[11], i2424.noise)
  i2424.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2425[12], i2424.inheritVelocity)
  i2424.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2425[13], i2424.forceOverLifetime)
  i2424.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2425[14], i2424.limitVelocityOverLifetime)
  i2424.useAutoRandomSeed = !!i2425[15]
  i2424.randomSeed = i2425[16]
  return i2424
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2426 = root || new pc.ParticleSystemMain()
  var i2427 = data
  i2426.duration = i2427[0]
  i2426.loop = !!i2427[1]
  i2426.prewarm = !!i2427[2]
  i2426.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[3], i2426.startDelay)
  i2426.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[4], i2426.startLifetime)
  i2426.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[5], i2426.startSpeed)
  i2426.startSize3D = !!i2427[6]
  i2426.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[7], i2426.startSizeX)
  i2426.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[8], i2426.startSizeY)
  i2426.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[9], i2426.startSizeZ)
  i2426.startRotation3D = !!i2427[10]
  i2426.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[11], i2426.startRotationX)
  i2426.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[12], i2426.startRotationY)
  i2426.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[13], i2426.startRotationZ)
  i2426.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2427[14], i2426.startColor)
  i2426.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2427[15], i2426.gravityModifier)
  i2426.simulationSpace = i2427[16]
  request.r(i2427[17], i2427[18], 0, i2426, 'customSimulationSpace')
  i2426.simulationSpeed = i2427[19]
  i2426.useUnscaledTime = !!i2427[20]
  i2426.scalingMode = i2427[21]
  i2426.playOnAwake = !!i2427[22]
  i2426.maxParticles = i2427[23]
  i2426.emitterVelocityMode = i2427[24]
  i2426.stopAction = i2427[25]
  return i2426
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2428 = root || new pc.MinMaxCurve()
  var i2429 = data
  i2428.mode = i2429[0]
  i2428.curveMin = new pc.AnimationCurve( { keys_flow: i2429[1] } )
  i2428.curveMax = new pc.AnimationCurve( { keys_flow: i2429[2] } )
  i2428.curveMultiplier = i2429[3]
  i2428.constantMin = i2429[4]
  i2428.constantMax = i2429[5]
  return i2428
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2430 = root || new pc.MinMaxGradient()
  var i2431 = data
  i2430.mode = i2431[0]
  i2430.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2431[1], i2430.gradientMin)
  i2430.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2431[2], i2430.gradientMax)
  i2430.colorMin = new pc.Color(i2431[3], i2431[4], i2431[5], i2431[6])
  i2430.colorMax = new pc.Color(i2431[7], i2431[8], i2431[9], i2431[10])
  return i2430
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2432 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2433 = data
  i2432.mode = i2433[0]
  var i2435 = i2433[1]
  var i2434 = []
  for(var i = 0; i < i2435.length; i += 1) {
    i2434.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2435[i + 0]) );
  }
  i2432.colorKeys = i2434
  var i2437 = i2433[2]
  var i2436 = []
  for(var i = 0; i < i2437.length; i += 1) {
    i2436.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2437[i + 0]) );
  }
  i2432.alphaKeys = i2436
  return i2432
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2438 = root || new pc.ParticleSystemColorBySpeed()
  var i2439 = data
  i2438.enabled = !!i2439[0]
  i2438.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2439[1], i2438.color)
  i2438.range = new pc.Vec2( i2439[2], i2439[3] )
  return i2438
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2443 = data
  i2442.color = new pc.Color(i2443[0], i2443[1], i2443[2], i2443[3])
  i2442.time = i2443[4]
  return i2442
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2446 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2447 = data
  i2446.alpha = i2447[0]
  i2446.time = i2447[1]
  return i2446
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2448 = root || new pc.ParticleSystemColorOverLifetime()
  var i2449 = data
  i2448.enabled = !!i2449[0]
  i2448.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2449[1], i2448.color)
  return i2448
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2450 = root || new pc.ParticleSystemEmitter()
  var i2451 = data
  i2450.enabled = !!i2451[0]
  i2450.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2451[1], i2450.rateOverTime)
  i2450.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2451[2], i2450.rateOverDistance)
  var i2453 = i2451[3]
  var i2452 = []
  for(var i = 0; i < i2453.length; i += 1) {
    i2452.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2453[i + 0]) );
  }
  i2450.bursts = i2452
  return i2450
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2456 = root || new pc.ParticleSystemBurst()
  var i2457 = data
  i2456.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2457[0], i2456.count)
  i2456.cycleCount = i2457[1]
  i2456.minCount = i2457[2]
  i2456.maxCount = i2457[3]
  i2456.repeatInterval = i2457[4]
  i2456.time = i2457[5]
  return i2456
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2458 = root || new pc.ParticleSystemRotationBySpeed()
  var i2459 = data
  i2458.enabled = !!i2459[0]
  i2458.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2459[1], i2458.x)
  i2458.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2459[2], i2458.y)
  i2458.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2459[3], i2458.z)
  i2458.separateAxes = !!i2459[4]
  i2458.range = new pc.Vec2( i2459[5], i2459[6] )
  return i2458
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2460 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2461 = data
  i2460.enabled = !!i2461[0]
  i2460.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2461[1], i2460.x)
  i2460.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2461[2], i2460.y)
  i2460.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2461[3], i2460.z)
  i2460.separateAxes = !!i2461[4]
  return i2460
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2462 = root || new pc.ParticleSystemShape()
  var i2463 = data
  i2462.enabled = !!i2463[0]
  i2462.shapeType = i2463[1]
  i2462.randomDirectionAmount = i2463[2]
  i2462.sphericalDirectionAmount = i2463[3]
  i2462.randomPositionAmount = i2463[4]
  i2462.alignToDirection = !!i2463[5]
  i2462.radius = i2463[6]
  i2462.radiusMode = i2463[7]
  i2462.radiusSpread = i2463[8]
  i2462.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2463[9], i2462.radiusSpeed)
  i2462.radiusThickness = i2463[10]
  i2462.angle = i2463[11]
  i2462.length = i2463[12]
  i2462.boxThickness = new pc.Vec3( i2463[13], i2463[14], i2463[15] )
  i2462.meshShapeType = i2463[16]
  request.r(i2463[17], i2463[18], 0, i2462, 'mesh')
  request.r(i2463[19], i2463[20], 0, i2462, 'meshRenderer')
  request.r(i2463[21], i2463[22], 0, i2462, 'skinnedMeshRenderer')
  i2462.useMeshMaterialIndex = !!i2463[23]
  i2462.meshMaterialIndex = i2463[24]
  i2462.useMeshColors = !!i2463[25]
  i2462.normalOffset = i2463[26]
  i2462.arc = i2463[27]
  i2462.arcMode = i2463[28]
  i2462.arcSpread = i2463[29]
  i2462.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2463[30], i2462.arcSpeed)
  i2462.donutRadius = i2463[31]
  i2462.position = new pc.Vec3( i2463[32], i2463[33], i2463[34] )
  i2462.rotation = new pc.Vec3( i2463[35], i2463[36], i2463[37] )
  i2462.scale = new pc.Vec3( i2463[38], i2463[39], i2463[40] )
  return i2462
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2464 = root || new pc.ParticleSystemSizeBySpeed()
  var i2465 = data
  i2464.enabled = !!i2465[0]
  i2464.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2465[1], i2464.x)
  i2464.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2465[2], i2464.y)
  i2464.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2465[3], i2464.z)
  i2464.separateAxes = !!i2465[4]
  i2464.range = new pc.Vec2( i2465[5], i2465[6] )
  return i2464
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2466 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2467 = data
  i2466.enabled = !!i2467[0]
  i2466.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2467[1], i2466.x)
  i2466.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2467[2], i2466.y)
  i2466.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2467[3], i2466.z)
  i2466.separateAxes = !!i2467[4]
  return i2466
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2468 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2469 = data
  i2468.enabled = !!i2469[0]
  i2468.mode = i2469[1]
  i2468.animation = i2469[2]
  i2468.numTilesX = i2469[3]
  i2468.numTilesY = i2469[4]
  i2468.useRandomRow = !!i2469[5]
  i2468.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2469[6], i2468.frameOverTime)
  i2468.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2469[7], i2468.startFrame)
  i2468.cycleCount = i2469[8]
  i2468.rowIndex = i2469[9]
  i2468.flipU = i2469[10]
  i2468.flipV = i2469[11]
  i2468.spriteCount = i2469[12]
  var i2471 = i2469[13]
  var i2470 = []
  for(var i = 0; i < i2471.length; i += 2) {
  request.r(i2471[i + 0], i2471[i + 1], 2, i2470, '')
  }
  i2468.sprites = i2470
  return i2468
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2474 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2475 = data
  i2474.enabled = !!i2475[0]
  i2474.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[1], i2474.x)
  i2474.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[2], i2474.y)
  i2474.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[3], i2474.z)
  i2474.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[4], i2474.radial)
  i2474.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[5], i2474.speedModifier)
  i2474.space = i2475[6]
  i2474.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[7], i2474.orbitalX)
  i2474.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[8], i2474.orbitalY)
  i2474.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[9], i2474.orbitalZ)
  i2474.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[10], i2474.orbitalOffsetX)
  i2474.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[11], i2474.orbitalOffsetY)
  i2474.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2475[12], i2474.orbitalOffsetZ)
  return i2474
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2476 = root || new pc.ParticleSystemNoise()
  var i2477 = data
  i2476.enabled = !!i2477[0]
  i2476.separateAxes = !!i2477[1]
  i2476.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[2], i2476.strengthX)
  i2476.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[3], i2476.strengthY)
  i2476.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[4], i2476.strengthZ)
  i2476.frequency = i2477[5]
  i2476.damping = !!i2477[6]
  i2476.octaveCount = i2477[7]
  i2476.octaveMultiplier = i2477[8]
  i2476.octaveScale = i2477[9]
  i2476.quality = i2477[10]
  i2476.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[11], i2476.scrollSpeed)
  i2476.scrollSpeedMultiplier = i2477[12]
  i2476.remapEnabled = !!i2477[13]
  i2476.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[14], i2476.remapX)
  i2476.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[15], i2476.remapY)
  i2476.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[16], i2476.remapZ)
  i2476.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[17], i2476.positionAmount)
  i2476.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[18], i2476.rotationAmount)
  i2476.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2477[19], i2476.sizeAmount)
  return i2476
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2478 = root || new pc.ParticleSystemInheritVelocity()
  var i2479 = data
  i2478.enabled = !!i2479[0]
  i2478.mode = i2479[1]
  i2478.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2479[2], i2478.curve)
  return i2478
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2480 = root || new pc.ParticleSystemForceOverLifetime()
  var i2481 = data
  i2480.enabled = !!i2481[0]
  i2480.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2481[1], i2480.x)
  i2480.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2481[2], i2480.y)
  i2480.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2481[3], i2480.z)
  i2480.space = i2481[4]
  i2480.randomized = !!i2481[5]
  return i2480
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2482 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2483 = data
  i2482.enabled = !!i2483[0]
  i2482.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2483[1], i2482.limit)
  i2482.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2483[2], i2482.limitX)
  i2482.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2483[3], i2482.limitY)
  i2482.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2483[4], i2482.limitZ)
  i2482.dampen = i2483[5]
  i2482.separateAxes = !!i2483[6]
  i2482.space = i2483[7]
  i2482.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2483[8], i2482.drag)
  i2482.multiplyDragByParticleSize = !!i2483[9]
  i2482.multiplyDragByParticleVelocity = !!i2483[10]
  return i2482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2485 = data
  i2484.color = new pc.Color(i2485[0], i2485[1], i2485[2], i2485[3])
  request.r(i2485[4], i2485[5], 0, i2484, 'sprite')
  i2484.flipX = !!i2485[6]
  i2484.flipY = !!i2485[7]
  i2484.drawMode = i2485[8]
  i2484.size = new pc.Vec2( i2485[9], i2485[10] )
  i2484.tileMode = i2485[11]
  i2484.adaptiveModeThreshold = i2485[12]
  i2484.maskInteraction = i2485[13]
  i2484.spriteSortPoint = i2485[14]
  i2484.enabled = !!i2485[15]
  request.r(i2485[16], i2485[17], 0, i2484, 'sharedMaterial')
  var i2487 = i2485[18]
  var i2486 = []
  for(var i = 0; i < i2487.length; i += 2) {
  request.r(i2487[i + 0], i2487[i + 1], 2, i2486, '')
  }
  i2484.sharedMaterials = i2486
  i2484.receiveShadows = !!i2485[19]
  i2484.shadowCastingMode = i2485[20]
  i2484.sortingLayerID = i2485[21]
  i2484.sortingOrder = i2485[22]
  i2484.lightmapIndex = i2485[23]
  i2484.lightmapSceneIndex = i2485[24]
  i2484.lightmapScaleOffset = new pc.Vec4( i2485[25], i2485[26], i2485[27], i2485[28] )
  i2484.lightProbeUsage = i2485[29]
  i2484.reflectionProbeUsage = i2485[30]
  return i2484
}

Deserializers["CharacterMotor"] = function (request, data, root) {
  var i2488 = root || request.c( 'CharacterMotor' )
  var i2489 = data
  request.r(i2489[0], i2489[1], 0, i2488, 'characterInput')
  request.r(i2489[2], i2489[3], 0, i2488, 'cameraYawTransform')
  request.r(i2489[4], i2489[5], 0, i2488, '_arrow')
  i2488.moveSpeed = i2489[6]
  i2488.jumpHeight = i2489[7]
  request.r(i2489[8], i2489[9], 0, i2488, 'groundChecker')
  i2488.gravity = i2489[10]
  i2488.fallGravityMultiplier = i2489[11]
  i2488.maxFallSpeed = i2489[12]
  i2488.enableStepClimb = !!i2489[13]
  i2488.stepLayers = UnityEngine.LayerMask.FromIntegerValue( i2489[14] )
  i2488.maxStepHeight = i2489[15]
  i2488.stepCheckDistance = i2489[16]
  i2488.stepUpSpeed = i2489[17]
  i2488.stepUpAcceleration = i2489[18]
  i2488.minimumStepFacing = i2489[19]
  i2488.preventFallOff = !!i2489[20]
  i2488.edgeProbeDistance = i2489[21]
  i2488.maxDropDistance = i2489[22]
  i2488.freeDropHeight = i2489[23]
  i2488.minLandingNormalY = i2489[24]
  i2488.voidRespawnDepth = i2489[25]
  i2488.climbSpeed = i2489[26]
  i2488.ladderSnapStrength = i2489[27]
  request.r(i2489[28], i2489[29], 0, i2488, 'controller')
  i2488.autoRun = !!i2489[30]
  return i2488
}

Deserializers["CharacterRotation"] = function (request, data, root) {
  var i2490 = root || request.c( 'CharacterRotation' )
  var i2491 = data
  request.r(i2491[0], i2491[1], 0, i2490, 'motor')
  i2490.rotationSpeed = i2491[2]
  return i2490
}

Deserializers["CharacterAnimation"] = function (request, data, root) {
  var i2492 = root || request.c( 'CharacterAnimation' )
  var i2493 = data
  request.r(i2493[0], i2493[1], 0, i2492, 'animator')
  request.r(i2493[2], i2493[3], 0, i2492, 'motor')
  i2492.speedChangeRate = i2493[4]
  i2492.groundedGraceTime = i2493[5]
  i2492.jumpTakeoffTime = i2493[6]
  i2492.jumpApexTime = i2493[7]
  i2492.jumpLandReadyTime = i2493[8]
  i2492.jumpTimeSmoothing = i2493[9]
  return i2492
}

Deserializers["CharacterCollect"] = function (request, data, root) {
  var i2494 = root || request.c( 'CharacterCollect' )
  var i2495 = data
  request.r(i2495[0], i2495[1], 0, i2494, 'motor')
  request.r(i2495[2], i2495[3], 0, i2494, 'avatar')
  return i2494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i2496 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i2497 = data
  i2496.center = new pc.Vec3( i2497[0], i2497[1], i2497[2] )
  i2496.radius = i2497[3]
  i2496.height = i2497[4]
  i2496.direction = i2497[5]
  i2496.enabled = !!i2497[6]
  i2496.isTrigger = !!i2497[7]
  request.r(i2497[8], i2497[9], 0, i2496, 'material')
  return i2496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2499 = data
  request.r(i2499[0], i2499[1], 0, i2498, 'clip')
  request.r(i2499[2], i2499[3], 0, i2498, 'outputAudioMixerGroup')
  i2498.playOnAwake = !!i2499[4]
  i2498.loop = !!i2499[5]
  i2498.time = i2499[6]
  i2498.volume = i2499[7]
  i2498.pitch = i2499[8]
  i2498.enabled = !!i2499[9]
  return i2498
}

Deserializers["FootstepAudio"] = function (request, data, root) {
  var i2500 = root || request.c( 'FootstepAudio' )
  var i2501 = data
  request.r(i2501[0], i2501[1], 0, i2500, 'motor')
  request.r(i2501[2], i2501[3], 0, i2500, 'footstepClip')
  i2500.volume = i2501[4]
  i2500.pitchAtFullSpeed = i2501[5]
  return i2500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2502 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2503 = data
  request.r(i2503[0], i2503[1], 0, i2502, 'animatorController')
  request.r(i2503[2], i2503[3], 0, i2502, 'avatar')
  i2502.updateMode = i2503[4]
  i2502.hasTransformHierarchy = !!i2503[5]
  i2502.applyRootMotion = !!i2503[6]
  var i2505 = i2503[7]
  var i2504 = []
  for(var i = 0; i < i2505.length; i += 2) {
  request.r(i2505[i + 0], i2505[i + 1], 2, i2504, '')
  }
  i2502.humanBones = i2504
  i2502.enabled = !!i2503[8]
  return i2502
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2508 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2509 = data
  request.r(i2509[0], i2509[1], 0, i2508, 'sharedMesh')
  var i2511 = i2509[2]
  var i2510 = []
  for(var i = 0; i < i2511.length; i += 2) {
  request.r(i2511[i + 0], i2511[i + 1], 2, i2510, '')
  }
  i2508.bones = i2510
  i2508.updateWhenOffscreen = !!i2509[3]
  i2508.localBounds = i2509[4]
  request.r(i2509[5], i2509[6], 0, i2508, 'rootBone')
  var i2513 = i2509[7]
  var i2512 = []
  for(var i = 0; i < i2513.length; i += 1) {
    i2512.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2513[i + 0]) );
  }
  i2508.blendShapesWeights = i2512
  i2508.enabled = !!i2509[8]
  request.r(i2509[9], i2509[10], 0, i2508, 'sharedMaterial')
  var i2515 = i2509[11]
  var i2514 = []
  for(var i = 0; i < i2515.length; i += 2) {
  request.r(i2515[i + 0], i2515[i + 1], 2, i2514, '')
  }
  i2508.sharedMaterials = i2514
  i2508.receiveShadows = !!i2509[12]
  i2508.shadowCastingMode = i2509[13]
  i2508.sortingLayerID = i2509[14]
  i2508.sortingOrder = i2509[15]
  i2508.lightmapIndex = i2509[16]
  i2508.lightmapSceneIndex = i2509[17]
  i2508.lightmapScaleOffset = new pc.Vec4( i2509[18], i2509[19], i2509[20], i2509[21] )
  i2508.lightProbeUsage = i2509[22]
  i2508.reflectionProbeUsage = i2509[23]
  return i2508
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2519 = data
  i2518.weight = i2519[0]
  return i2518
}

Deserializers["GroundChecker"] = function (request, data, root) {
  var i2520 = root || request.c( 'GroundChecker' )
  var i2521 = data
  request.r(i2521[0], i2521[1], 0, i2520, 'groundPoint')
  i2520.checkRadius = i2521[2]
  i2520.groundLayer = UnityEngine.LayerMask.FromIntegerValue( i2521[3] )
  return i2520
}

Deserializers["CameraFollow"] = function (request, data, root) {
  var i2522 = root || request.c( 'CameraFollow' )
  var i2523 = data
  request.r(i2523[0], i2523[1], 0, i2522, 'target')
  i2522.smoothTime = i2523[2]
  return i2522
}

Deserializers["CameraLook"] = function (request, data, root) {
  var i2524 = root || request.c( 'CameraLook' )
  var i2525 = data
  request.r(i2525[0], i2525[1], 0, i2524, 'input')
  request.r(i2525[2], i2525[3], 0, i2524, 'yawPivot')
  request.r(i2525[4], i2525[5], 0, i2524, 'pitchPivot')
  i2524.minPitch = i2525[6]
  i2524.maxPitch = i2525[7]
  i2524.yaw = i2525[8]
  i2524.pitch = i2525[9]
  i2524.defaltYaw = i2525[10]
  i2524.defaltPitch = i2525[11]
  return i2524
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2527 = data
  i2526.aspect = i2527[0]
  i2526.orthographic = !!i2527[1]
  i2526.orthographicSize = i2527[2]
  i2526.backgroundColor = new pc.Color(i2527[3], i2527[4], i2527[5], i2527[6])
  i2526.nearClipPlane = i2527[7]
  i2526.farClipPlane = i2527[8]
  i2526.fieldOfView = i2527[9]
  i2526.depth = i2527[10]
  i2526.clearFlags = i2527[11]
  i2526.cullingMask = i2527[12]
  i2526.rect = i2527[13]
  request.r(i2527[14], i2527[15], 0, i2526, 'targetTexture')
  i2526.usePhysicalProperties = !!i2527[16]
  i2526.focalLength = i2527[17]
  i2526.sensorSize = new pc.Vec2( i2527[18], i2527[19] )
  i2526.lensShift = new pc.Vec2( i2527[20], i2527[21] )
  i2526.gateFit = i2527[22]
  i2526.commandBufferCount = i2527[23]
  i2526.cameraType = i2527[24]
  i2526.enabled = !!i2527[25]
  return i2526
}

Deserializers["CameraCollision"] = function (request, data, root) {
  var i2528 = root || request.c( 'CameraCollision' )
  var i2529 = data
  i2528.obstacleLayers = UnityEngine.LayerMask.FromIntegerValue( i2529[0] )
  i2528.radius = i2529[1]
  i2528.minDistance = i2529[2]
  i2528.returnSpeed = i2529[3]
  return i2528
}

Deserializers["CharacterInput"] = function (request, data, root) {
  var i2530 = root || request.c( 'CharacterInput' )
  var i2531 = data
  request.r(i2531[0], i2531[1], 0, i2530, 'joystick')
  request.r(i2531[2], i2531[3], 0, i2530, 'jumpButton')
  return i2530
}

Deserializers["InputManager"] = function (request, data, root) {
  var i2532 = root || request.c( 'InputManager' )
  var i2533 = data
  request.r(i2533[0], i2533[1], 0, i2532, 'worldCamera')
  i2532.interactLayer = UnityEngine.LayerMask.FromIntegerValue( i2533[2] )
  i2532.touchSensitivity = i2533[3]
  i2532.mouseSensitivity = i2533[4]
  i2532.dragThreshold = i2533[5]
  return i2532
}

Deserializers["GameController"] = function (request, data, root) {
  var i2534 = root || request.c( 'GameController' )
  var i2535 = data
  i2534.timeToShowComplete = i2535[0]
  i2534.currentProgress = i2535[1]
  i2534.target = i2535[2]
  request.r(i2535[3], i2535[4], 0, i2534, 'progressText')
  request.r(i2535[5], i2535[6], 0, i2534, 'collectText')
  request.r(i2535[7], i2535[8], 0, i2534, '_cta')
  var i2537 = i2535[9]
  var i2536 = new (System.Collections.Generic.List$1(Bridge.ns('Gift')))
  for(var i = 0; i < i2537.length; i += 2) {
  request.r(i2537[i + 0], i2537[i + 1], 1, i2536, '')
  }
  i2534.gifts = i2536
  request.r(i2535[10], i2535[11], 0, i2534, 'collect')
  request.r(i2535[12], i2535[13], 0, i2534, 'tut')
  request.r(i2535[14], i2535[15], 0, i2534, 'playerSpawn')
  request.r(i2535[16], i2535[17], 0, i2534, 'giftSpawn')
  request.r(i2535[18], i2535[19], 0, i2534, 'failUI')
  request.r(i2535[20], i2535[21], 0, i2534, 'playerMotor')
  i2534.failHeight = i2535[22]
  i2534.failOnlyAfterClimb = !!i2535[23]
  i2534.alwaysFailDepth = i2535[24]
  request.r(i2535[25], i2535[26], 0, i2534, 'winSound')
  request.r(i2535[27], i2535[28], 0, i2534, 'loseSound')
  i2534.failByFallDistance = !!i2535[29]
  i2534.maxSafeFall = i2535[30]
  request.r(i2535[31], i2535[32], 0, i2534, 'winEffect')
  i2534.sequentialGifts = !!i2535[33]
  i2534.progressOffset = i2535[34]
  i2534.progressTotal = i2535[35]
  request.r(i2535[36], i2535[37], 0, i2534, 'progressFill')
  request.r(i2535[38], i2535[39], 0, i2534, 'collectionScreen')
  request.r(i2535[40], i2535[41], 0, i2534, 'unlockPanel')
  request.r(i2535[42], i2535[43], 0, i2534, 'unlockCTA')
  i2534.unlockAutoInstallDelay = i2535[44]
  return i2534
}

Deserializers["CollectionScreen"] = function (request, data, root) {
  var i2540 = root || request.c( 'CollectionScreen' )
  var i2541 = data
  var i2543 = i2541[0]
  var i2542 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Sprite')))
  for(var i = 0; i < i2543.length; i += 2) {
  request.r(i2543[i + 0], i2543[i + 1], 1, i2542, '')
  }
  i2540.allIcons = i2542
  var i2545 = i2541[1]
  var i2544 = new (System.Collections.Generic.List$1(Bridge.ns('MonsterSelector')))
  for(var i = 0; i < i2545.length; i += 2) {
  request.r(i2545[i + 0], i2545[i + 1], 1, i2544, '')
  }
  i2540.foundMorphs = i2544
  i2540.ownedBefore = i2541[2]
  request.r(i2541[3], i2541[4], 0, i2540, 'panel')
  request.r(i2541[5], i2541[6], 0, i2540, 'grid')
  request.r(i2541[7], i2541[8], 0, i2540, 'cellTemplate')
  request.r(i2541[9], i2541[10], 0, i2540, 'counterText')
  request.r(i2541[11], i2541[12], 0, i2540, 'title')
  i2540.lockedColor = new pc.Color(i2541[13], i2541[14], i2541[15], i2541[16])
  i2540.cellPopInterval = i2541[17]
  i2540.newRevealInterval = i2541[18]
  i2540.holdBeforeEndCard = i2541[19]
  i2540.landscapeColumns = i2541[20]
  i2540.landscapeCell = new pc.Vec2( i2541[21], i2541[22] )
  i2540.portraitColumns = i2541[23]
  i2540.portraitCell = new pc.Vec2( i2541[24], i2541[25] )
  return i2540
}

Deserializers["AudioController"] = function (request, data, root) {
  var i2550 = root || request.c( 'AudioController' )
  var i2551 = data
  request.r(i2551[0], i2551[1], 0, i2550, 'musicSource')
  request.r(i2551[2], i2551[3], 0, i2550, 'poolParent')
  i2550.startSize = i2551[4]
  i2550.sfxVolumeScale = i2551[5]
  return i2550
}

Deserializers["LunaController"] = function (request, data, root) {
  var i2552 = root || request.c( 'LunaController' )
  var i2553 = data
  i2552.LimitTimePlay = !!i2553[0]
  i2552.TimePlay = i2553[1]
  i2552.MonsterIndex = i2553[2]
  i2552.MonsterIndex2 = i2553[3]
  i2552.MonsterIndex3 = i2553[4]
  i2552.ClicksToStore = i2553[5]
  request.r(i2553[6], i2553[7], 0, i2552, 'monsterSelector')
  request.r(i2553[8], i2553[9], 0, i2552, 'monsterSelector2')
  request.r(i2553[10], i2553[11], 0, i2552, 'monsterSelector3')
  var i2555 = i2553[12]
  var i2554 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.UI.Image')))
  for(var i = 0; i < i2555.length; i += 2) {
  request.r(i2555[i + 0], i2555[i + 1], 1, i2554, '')
  }
  i2552.images = i2554
  request.r(i2553[13], i2553[14], 0, i2552, 'CTA')
  request.r(i2553[15], i2553[16], 0, i2552, 'clickOverlay')
  return i2552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2558 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2559 = data
  request.r(i2559[0], i2559[1], 0, i2558, 'sharedMesh')
  i2558.convex = !!i2559[2]
  i2558.enabled = !!i2559[3]
  i2558.isTrigger = !!i2559[4]
  request.r(i2559[5], i2559[6], 0, i2558, 'material')
  return i2558
}

Deserializers["AnimalWander"] = function (request, data, root) {
  var i2560 = root || request.c( 'AnimalWander' )
  var i2561 = data
  i2560.areaCenter = new pc.Vec3( i2561[0], i2561[1], i2561[2] )
  i2560.areaSize = new pc.Vec3( i2561[3], i2561[4], i2561[5] )
  i2560.speed = i2561[6]
  i2560.turnSpeed = i2561[7]
  i2560.minIdle = i2561[8]
  i2560.maxIdle = i2561[9]
  request.r(i2561[10], i2561[11], 0, i2560, 'model')
  i2560.bobHeight = i2561[12]
  i2560.bobSpeed = i2561[13]
  i2560.personalSpace = i2561[14]
  return i2560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2562 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2563 = data
  i2562.type = i2563[0]
  i2562.color = new pc.Color(i2563[1], i2563[2], i2563[3], i2563[4])
  i2562.cullingMask = i2563[5]
  i2562.intensity = i2563[6]
  i2562.range = i2563[7]
  i2562.spotAngle = i2563[8]
  i2562.shadows = i2563[9]
  i2562.shadowNormalBias = i2563[10]
  i2562.shadowBias = i2563[11]
  i2562.shadowStrength = i2563[12]
  i2562.shadowResolution = i2563[13]
  i2562.lightmapBakeType = i2563[14]
  i2562.renderMode = i2563[15]
  request.r(i2563[16], i2563[17], 0, i2562, 'cookie')
  i2562.cookieSize = i2563[18]
  i2562.shadowNearPlane = i2563[19]
  i2562.occlusionMaskChannel = i2563[20]
  i2562.isBaked = !!i2563[21]
  i2562.mixedLightingMode = i2563[22]
  i2562.enabled = !!i2563[23]
  return i2562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2565 = data
  i2564.ambientIntensity = i2565[0]
  i2564.reflectionIntensity = i2565[1]
  i2564.ambientMode = i2565[2]
  i2564.ambientLight = new pc.Color(i2565[3], i2565[4], i2565[5], i2565[6])
  i2564.ambientSkyColor = new pc.Color(i2565[7], i2565[8], i2565[9], i2565[10])
  i2564.ambientGroundColor = new pc.Color(i2565[11], i2565[12], i2565[13], i2565[14])
  i2564.ambientEquatorColor = new pc.Color(i2565[15], i2565[16], i2565[17], i2565[18])
  i2564.fogColor = new pc.Color(i2565[19], i2565[20], i2565[21], i2565[22])
  i2564.fogEndDistance = i2565[23]
  i2564.fogStartDistance = i2565[24]
  i2564.fogDensity = i2565[25]
  i2564.fog = !!i2565[26]
  request.r(i2565[27], i2565[28], 0, i2564, 'skybox')
  i2564.fogMode = i2565[29]
  var i2567 = i2565[30]
  var i2566 = []
  for(var i = 0; i < i2567.length; i += 1) {
    i2566.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2567[i + 0]) );
  }
  i2564.lightmaps = i2566
  i2564.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2565[31], i2564.lightProbes)
  i2564.lightmapsMode = i2565[32]
  i2564.mixedBakeMode = i2565[33]
  i2564.environmentLightingMode = i2565[34]
  i2564.ambientProbe = new pc.SphericalHarmonicsL2(i2565[35])
  request.r(i2565[36], i2565[37], 0, i2564, 'customReflection')
  request.r(i2565[38], i2565[39], 0, i2564, 'defaultReflection')
  i2564.defaultReflectionMode = i2565[40]
  i2564.defaultReflectionResolution = i2565[41]
  i2564.sunLightObjectId = i2565[42]
  i2564.pixelLightCount = i2565[43]
  i2564.defaultReflectionHDR = !!i2565[44]
  i2564.hasLightDataAsset = !!i2565[45]
  i2564.hasManualGenerate = !!i2565[46]
  return i2564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2571 = data
  request.r(i2571[0], i2571[1], 0, i2570, 'lightmapColor')
  request.r(i2571[2], i2571[3], 0, i2570, 'lightmapDirection')
  request.r(i2571[4], i2571[5], 0, i2570, 'shadowMask')
  return i2570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2572 = root || new UnityEngine.LightProbes()
  var i2573 = data
  return i2572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.PhysicMaterial"] = function (request, data, root) {
  var i2580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.PhysicMaterial' )
  var i2581 = data
  i2580.name = i2581[0]
  i2580.bounciness = i2581[1]
  i2580.dynamicFriction = i2581[2]
  i2580.staticFriction = i2581[3]
  i2580.frictionCombine = i2581[4]
  i2580.bounceCombine = i2581[5]
  return i2580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2583 = data
  var i2585 = i2583[0]
  var i2584 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2585.length; i += 1) {
    i2584.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2585[i + 0]));
  }
  i2582.ShaderCompilationErrors = i2584
  i2582.name = i2583[1]
  i2582.guid = i2583[2]
  var i2587 = i2583[3]
  var i2586 = []
  for(var i = 0; i < i2587.length; i += 1) {
    i2586.push( i2587[i + 0] );
  }
  i2582.shaderDefinedKeywords = i2586
  var i2589 = i2583[4]
  var i2588 = []
  for(var i = 0; i < i2589.length; i += 1) {
    i2588.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2589[i + 0]) );
  }
  i2582.passes = i2588
  var i2591 = i2583[5]
  var i2590 = []
  for(var i = 0; i < i2591.length; i += 1) {
    i2590.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2591[i + 0]) );
  }
  i2582.usePasses = i2590
  var i2593 = i2583[6]
  var i2592 = []
  for(var i = 0; i < i2593.length; i += 1) {
    i2592.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2593[i + 0]) );
  }
  i2582.defaultParameterValues = i2592
  request.r(i2583[7], i2583[8], 0, i2582, 'unityFallbackShader')
  i2582.readDepth = !!i2583[9]
  i2582.hasDepthOnlyPass = !!i2583[10]
  i2582.isCreatedByShaderGraph = !!i2583[11]
  i2582.disableBatching = !!i2583[12]
  i2582.compiled = !!i2583[13]
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2597 = data
  i2596.shaderName = i2597[0]
  i2596.errorMessage = i2597[1]
  return i2596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2602 = root || new pc.UnityShaderPass()
  var i2603 = data
  i2602.id = i2603[0]
  i2602.subShaderIndex = i2603[1]
  i2602.name = i2603[2]
  i2602.passType = i2603[3]
  i2602.grabPassTextureName = i2603[4]
  i2602.usePass = !!i2603[5]
  i2602.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[6], i2602.zTest)
  i2602.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[7], i2602.zWrite)
  i2602.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[8], i2602.culling)
  i2602.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2603[9], i2602.blending)
  i2602.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2603[10], i2602.alphaBlending)
  i2602.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[11], i2602.colorWriteMask)
  i2602.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[12], i2602.offsetUnits)
  i2602.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[13], i2602.offsetFactor)
  i2602.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[14], i2602.stencilRef)
  i2602.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[15], i2602.stencilReadMask)
  i2602.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2603[16], i2602.stencilWriteMask)
  i2602.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2603[17], i2602.stencilOp)
  i2602.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2603[18], i2602.stencilOpFront)
  i2602.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2603[19], i2602.stencilOpBack)
  var i2605 = i2603[20]
  var i2604 = []
  for(var i = 0; i < i2605.length; i += 1) {
    i2604.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2605[i + 0]) );
  }
  i2602.tags = i2604
  var i2607 = i2603[21]
  var i2606 = []
  for(var i = 0; i < i2607.length; i += 1) {
    i2606.push( i2607[i + 0] );
  }
  i2602.passDefinedKeywords = i2606
  var i2609 = i2603[22]
  var i2608 = []
  for(var i = 0; i < i2609.length; i += 1) {
    i2608.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2609[i + 0]) );
  }
  i2602.passDefinedKeywordGroups = i2608
  var i2611 = i2603[23]
  var i2610 = []
  for(var i = 0; i < i2611.length; i += 1) {
    i2610.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2611[i + 0]) );
  }
  i2602.variants = i2610
  var i2613 = i2603[24]
  var i2612 = []
  for(var i = 0; i < i2613.length; i += 1) {
    i2612.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2613[i + 0]) );
  }
  i2602.excludedVariants = i2612
  i2602.hasDepthReader = !!i2603[25]
  return i2602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2614 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2615 = data
  i2614.val = i2615[0]
  i2614.name = i2615[1]
  return i2614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2617 = data
  i2616.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2617[0], i2616.src)
  i2616.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2617[1], i2616.dst)
  i2616.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2617[2], i2616.op)
  return i2616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2619 = data
  i2618.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2619[0], i2618.pass)
  i2618.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2619[1], i2618.fail)
  i2618.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2619[2], i2618.zFail)
  i2618.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2619[3], i2618.comp)
  return i2618
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2622 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2623 = data
  i2622.name = i2623[0]
  i2622.value = i2623[1]
  return i2622
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2627 = data
  var i2629 = i2627[0]
  var i2628 = []
  for(var i = 0; i < i2629.length; i += 1) {
    i2628.push( i2629[i + 0] );
  }
  i2626.keywords = i2628
  i2626.hasDiscard = !!i2627[1]
  return i2626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2633 = data
  i2632.passId = i2633[0]
  i2632.subShaderIndex = i2633[1]
  var i2635 = i2633[2]
  var i2634 = []
  for(var i = 0; i < i2635.length; i += 1) {
    i2634.push( i2635[i + 0] );
  }
  i2632.keywords = i2634
  i2632.vertexProgram = i2633[3]
  i2632.fragmentProgram = i2633[4]
  i2632.exportedForWebGl2 = !!i2633[5]
  i2632.readDepth = !!i2633[6]
  return i2632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2639 = data
  request.r(i2639[0], i2639[1], 0, i2638, 'shader')
  i2638.pass = i2639[2]
  return i2638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2643 = data
  i2642.name = i2643[0]
  i2642.type = i2643[1]
  i2642.value = new pc.Vec4( i2643[2], i2643[3], i2643[4], i2643[5] )
  i2642.textureValue = i2643[6]
  i2642.shaderPropertyFlag = i2643[7]
  return i2642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2645 = data
  i2644.name = i2645[0]
  request.r(i2645[1], i2645[2], 0, i2644, 'texture')
  i2644.aabb = i2645[3]
  i2644.vertices = i2645[4]
  i2644.triangles = i2645[5]
  i2644.textureRect = UnityEngine.Rect.MinMaxRect(i2645[6], i2645[7], i2645[8], i2645[9])
  i2644.packedRect = UnityEngine.Rect.MinMaxRect(i2645[10], i2645[11], i2645[12], i2645[13])
  i2644.border = new pc.Vec4( i2645[14], i2645[15], i2645[16], i2645[17] )
  i2644.transparency = i2645[18]
  i2644.bounds = i2645[19]
  i2644.pixelsPerUnit = i2645[20]
  i2644.textureWidth = i2645[21]
  i2644.textureHeight = i2645[22]
  i2644.nativeSize = new pc.Vec2( i2645[23], i2645[24] )
  i2644.pivot = new pc.Vec2( i2645[25], i2645[26] )
  i2644.textureRectOffset = new pc.Vec2( i2645[27], i2645[28] )
  return i2644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2647 = data
  i2646.name = i2647[0]
  return i2646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2649 = data
  i2648.name = i2649[0]
  i2648.wrapMode = i2649[1]
  i2648.isLooping = !!i2649[2]
  i2648.length = i2649[3]
  var i2651 = i2649[4]
  var i2650 = []
  for(var i = 0; i < i2651.length; i += 1) {
    i2650.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2651[i + 0]) );
  }
  i2648.curves = i2650
  var i2653 = i2649[5]
  var i2652 = []
  for(var i = 0; i < i2653.length; i += 1) {
    i2652.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2653[i + 0]) );
  }
  i2648.events = i2652
  i2648.halfPrecision = !!i2649[6]
  i2648._frameRate = i2649[7]
  i2648.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2649[8], i2648.localBounds)
  i2648.hasMuscleCurves = !!i2649[9]
  var i2655 = i2649[10]
  var i2654 = []
  for(var i = 0; i < i2655.length; i += 1) {
    i2654.push( i2655[i + 0] );
  }
  i2648.clipMuscleConstant = i2654
  i2648.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2649[11], i2648.clipBindingConstant)
  return i2648
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2659 = data
  i2658.path = i2659[0]
  i2658.hash = i2659[1]
  i2658.componentType = i2659[2]
  i2658.property = i2659[3]
  i2658.keys = i2659[4]
  var i2661 = i2659[5]
  var i2660 = []
  for(var i = 0; i < i2661.length; i += 1) {
    i2660.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2661[i + 0]) );
  }
  i2658.objectReferenceKeys = i2660
  return i2658
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2664 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2665 = data
  i2664.time = i2665[0]
  request.r(i2665[1], i2665[2], 0, i2664, 'value')
  return i2664
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2669 = data
  i2668.functionName = i2669[0]
  i2668.floatParameter = i2669[1]
  i2668.intParameter = i2669[2]
  i2668.stringParameter = i2669[3]
  request.r(i2669[4], i2669[5], 0, i2668, 'objectReferenceParameter')
  i2668.time = i2669[6]
  return i2668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2671 = data
  i2670.center = new pc.Vec3( i2671[0], i2671[1], i2671[2] )
  i2670.extends = new pc.Vec3( i2671[3], i2671[4], i2671[5] )
  return i2670
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2674 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2675 = data
  var i2677 = i2675[0]
  var i2676 = []
  for(var i = 0; i < i2677.length; i += 1) {
    i2676.push( i2677[i + 0] );
  }
  i2674.genericBindings = i2676
  var i2679 = i2675[1]
  var i2678 = []
  for(var i = 0; i < i2679.length; i += 1) {
    i2678.push( i2679[i + 0] );
  }
  i2674.pptrCurveMapping = i2678
  return i2674
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2680 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2681 = data
  i2680.name = i2681[0]
  var i2683 = i2681[1]
  var i2682 = []
  for(var i = 0; i < i2683.length; i += 1) {
    i2682.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2683[i + 0]) );
  }
  i2680.layers = i2682
  var i2685 = i2681[2]
  var i2684 = []
  for(var i = 0; i < i2685.length; i += 1) {
    i2684.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2685[i + 0]) );
  }
  i2680.parameters = i2684
  i2680.animationClips = i2681[3]
  i2680.avatarUnsupported = i2681[4]
  return i2680
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2689 = data
  i2688.name = i2689[0]
  i2688.defaultWeight = i2689[1]
  i2688.blendingMode = i2689[2]
  i2688.avatarMask = i2689[3]
  i2688.syncedLayerIndex = i2689[4]
  i2688.syncedLayerAffectsTiming = !!i2689[5]
  i2688.syncedLayers = i2689[6]
  i2688.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2689[7], i2688.stateMachine)
  return i2688
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2690 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2691 = data
  i2690.id = i2691[0]
  i2690.name = i2691[1]
  i2690.path = i2691[2]
  var i2693 = i2691[3]
  var i2692 = []
  for(var i = 0; i < i2693.length; i += 1) {
    i2692.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2693[i + 0]) );
  }
  i2690.states = i2692
  var i2695 = i2691[4]
  var i2694 = []
  for(var i = 0; i < i2695.length; i += 1) {
    i2694.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2695[i + 0]) );
  }
  i2690.machines = i2694
  var i2697 = i2691[5]
  var i2696 = []
  for(var i = 0; i < i2697.length; i += 1) {
    i2696.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2697[i + 0]) );
  }
  i2690.entryStateTransitions = i2696
  var i2699 = i2691[6]
  var i2698 = []
  for(var i = 0; i < i2699.length; i += 1) {
    i2698.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2699[i + 0]) );
  }
  i2690.exitStateTransitions = i2698
  var i2701 = i2691[7]
  var i2700 = []
  for(var i = 0; i < i2701.length; i += 1) {
    i2700.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2701[i + 0]) );
  }
  i2690.anyStateTransitions = i2700
  i2690.defaultStateId = i2691[8]
  return i2690
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2704 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2705 = data
  i2704.id = i2705[0]
  i2704.name = i2705[1]
  i2704.cycleOffset = i2705[2]
  i2704.cycleOffsetParameter = i2705[3]
  i2704.cycleOffsetParameterActive = !!i2705[4]
  i2704.mirror = !!i2705[5]
  i2704.mirrorParameter = i2705[6]
  i2704.mirrorParameterActive = !!i2705[7]
  i2704.motionId = i2705[8]
  i2704.nameHash = i2705[9]
  i2704.fullPathHash = i2705[10]
  i2704.speed = i2705[11]
  i2704.speedParameter = i2705[12]
  i2704.speedParameterActive = !!i2705[13]
  i2704.tag = i2705[14]
  i2704.tagHash = i2705[15]
  i2704.writeDefaultValues = !!i2705[16]
  var i2707 = i2705[17]
  var i2706 = []
  for(var i = 0; i < i2707.length; i += 2) {
  request.r(i2707[i + 0], i2707[i + 1], 2, i2706, '')
  }
  i2704.behaviours = i2706
  var i2709 = i2705[18]
  var i2708 = []
  for(var i = 0; i < i2709.length; i += 1) {
    i2708.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2709[i + 0]) );
  }
  i2704.transitions = i2708
  return i2704
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2714 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2715 = data
  i2714.fullPath = i2715[0]
  i2714.canTransitionToSelf = !!i2715[1]
  i2714.duration = i2715[2]
  i2714.exitTime = i2715[3]
  i2714.hasExitTime = !!i2715[4]
  i2714.hasFixedDuration = !!i2715[5]
  i2714.interruptionSource = i2715[6]
  i2714.offset = i2715[7]
  i2714.orderedInterruption = !!i2715[8]
  i2714.destinationStateId = i2715[9]
  i2714.isExit = !!i2715[10]
  i2714.mute = !!i2715[11]
  i2714.solo = !!i2715[12]
  var i2717 = i2715[13]
  var i2716 = []
  for(var i = 0; i < i2717.length; i += 1) {
    i2716.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2717[i + 0]) );
  }
  i2714.conditions = i2716
  return i2714
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2720 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2721 = data
  i2720.mode = i2721[0]
  i2720.parameter = i2721[1]
  i2720.threshold = i2721[2]
  return i2720
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2726 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2727 = data
  i2726.destinationStateId = i2727[0]
  i2726.isExit = !!i2727[1]
  i2726.mute = !!i2727[2]
  i2726.solo = !!i2727[3]
  var i2729 = i2727[4]
  var i2728 = []
  for(var i = 0; i < i2729.length; i += 1) {
    i2728.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2729[i + 0]) );
  }
  i2726.conditions = i2728
  return i2726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2732 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2733 = data
  i2732.defaultBool = !!i2733[0]
  i2732.defaultFloat = i2733[1]
  i2732.defaultInt = i2733[2]
  i2732.name = i2733[3]
  i2732.nameHash = i2733[4]
  i2732.type = i2733[5]
  return i2732
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i2734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i2735 = data
  i2734.name = i2735[0]
  request.r(i2735[1], i2735[2], 0, i2734, '_runtimeAnimatorController')
  var i2737 = i2735[3]
  var i2736 = []
  for(var i = 0; i < i2737.length; i += 2) {
  request.r(i2737[i + 0], i2737[i + 1], 2, i2736, '')
  }
  i2734._originalAnimationClips = i2736
  var i2739 = i2735[4]
  var i2738 = []
  for(var i = 0; i < i2739.length; i += 2) {
  request.r(i2739[i + 0], i2739[i + 1], 2, i2738, '')
  }
  i2734._overrideAnimationClips = i2738
  var i2741 = i2735[5]
  var i2740 = []
  for(var i = 0; i < i2741.length; i += 2) {
  request.r(i2741[i + 0], i2741[i + 1], 2, i2740, '')
  }
  i2734._animationClips = i2740
  var i2743 = i2735[6]
  var i2742 = []
  for(var i = 0; i < i2743.length; i += 1) {
    i2742.push( request.d('UnityEngine.AnimationClipPair', i2743[i + 0]) );
  }
  i2734._animationClipPairs = i2742
  return i2734
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i2748 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i2749 = data
  request.r(i2749[0], i2749[1], 0, i2748, 'originalClip')
  request.r(i2749[2], i2749[3], 0, i2748, 'overrideClip')
  return i2748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i2750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i2751 = data
  i2750.name = i2751[0]
  i2750.bytes64 = i2751[1]
  i2750.data = i2751[2]
  return i2750
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i2752 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i2753 = data
  i2752.normalStyle = i2753[0]
  i2752.normalSpacingOffset = i2753[1]
  i2752.boldStyle = i2753[2]
  i2752.boldSpacing = i2753[3]
  i2752.italicStyle = i2753[4]
  i2752.tabSize = i2753[5]
  request.r(i2753[6], i2753[7], 0, i2752, 'atlas')
  i2752.m_SourceFontFileGUID = i2753[8]
  i2752.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i2753[9], i2752.m_CreationSettings)
  request.r(i2753[10], i2753[11], 0, i2752, 'm_SourceFontFile')
  i2752.m_SourceFontFilePath = i2753[12]
  i2752.m_AtlasPopulationMode = i2753[13]
  i2752.InternalDynamicOS = !!i2753[14]
  var i2755 = i2753[15]
  var i2754 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i2755.length; i += 1) {
    i2754.add(request.d('UnityEngine.TextCore.Glyph', i2755[i + 0]));
  }
  i2752.m_GlyphTable = i2754
  var i2757 = i2753[16]
  var i2756 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i2757.length; i += 1) {
    i2756.add(request.d('TMPro.TMP_Character', i2757[i + 0]));
  }
  i2752.m_CharacterTable = i2756
  var i2759 = i2753[17]
  var i2758 = []
  for(var i = 0; i < i2759.length; i += 2) {
  request.r(i2759[i + 0], i2759[i + 1], 2, i2758, '')
  }
  i2752.m_AtlasTextures = i2758
  i2752.m_AtlasTextureIndex = i2753[18]
  i2752.m_IsMultiAtlasTexturesEnabled = !!i2753[19]
  i2752.m_GetFontFeatures = !!i2753[20]
  i2752.m_ClearDynamicDataOnBuild = !!i2753[21]
  i2752.m_AtlasWidth = i2753[22]
  i2752.m_AtlasHeight = i2753[23]
  i2752.m_AtlasPadding = i2753[24]
  i2752.m_AtlasRenderMode = i2753[25]
  var i2761 = i2753[26]
  var i2760 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2761.length; i += 1) {
    i2760.add(request.d('UnityEngine.TextCore.GlyphRect', i2761[i + 0]));
  }
  i2752.m_UsedGlyphRects = i2760
  var i2763 = i2753[27]
  var i2762 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i2763.length; i += 1) {
    i2762.add(request.d('UnityEngine.TextCore.GlyphRect', i2763[i + 0]));
  }
  i2752.m_FreeGlyphRects = i2762
  i2752.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i2753[28], i2752.m_FontFeatureTable)
  i2752.m_ShouldReimportFontFeatures = !!i2753[29]
  var i2765 = i2753[30]
  var i2764 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2765.length; i += 2) {
  request.r(i2765[i + 0], i2765[i + 1], 1, i2764, '')
  }
  i2752.m_FallbackFontAssetTable = i2764
  var i2767 = i2753[31]
  var i2766 = []
  for(var i = 0; i < i2767.length; i += 1) {
    i2766.push( request.d('TMPro.TMP_FontWeightPair', i2767[i + 0]) );
  }
  i2752.m_FontWeightTable = i2766
  var i2769 = i2753[32]
  var i2768 = []
  for(var i = 0; i < i2769.length; i += 1) {
    i2768.push( request.d('TMPro.TMP_FontWeightPair', i2769[i + 0]) );
  }
  i2752.fontWeights = i2768
  i2752.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i2753[33], i2752.m_fontInfo)
  var i2771 = i2753[34]
  var i2770 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i2771.length; i += 1) {
    i2770.add(request.d('TMPro.TMP_Glyph', i2771[i + 0]));
  }
  i2752.m_glyphInfoList = i2770
  i2752.m_KerningTable = request.d('TMPro.KerningTable', i2753[35], i2752.m_KerningTable)
  var i2773 = i2753[36]
  var i2772 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2773.length; i += 2) {
  request.r(i2773[i + 0], i2773[i + 1], 1, i2772, '')
  }
  i2752.fallbackFontAssets = i2772
  i2752.m_Version = i2753[37]
  i2752.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2753[38], i2752.m_FaceInfo)
  request.r(i2753[39], i2753[40], 0, i2752, 'm_Material')
  return i2752
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i2774 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i2775 = data
  i2774.sourceFontFileName = i2775[0]
  i2774.sourceFontFileGUID = i2775[1]
  i2774.faceIndex = i2775[2]
  i2774.pointSizeSamplingMode = i2775[3]
  i2774.pointSize = i2775[4]
  i2774.padding = i2775[5]
  i2774.paddingMode = i2775[6]
  i2774.packingMode = i2775[7]
  i2774.atlasWidth = i2775[8]
  i2774.atlasHeight = i2775[9]
  i2774.characterSetSelectionMode = i2775[10]
  i2774.characterSequence = i2775[11]
  i2774.referencedFontAssetGUID = i2775[12]
  i2774.referencedTextAssetGUID = i2775[13]
  i2774.fontStyle = i2775[14]
  i2774.fontStyleModifier = i2775[15]
  i2774.renderMode = i2775[16]
  i2774.includeFontFeatures = !!i2775[17]
  return i2774
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i2778 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i2779 = data
  i2778.m_Index = i2779[0]
  i2778.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2779[1], i2778.m_Metrics)
  i2778.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2779[2], i2778.m_GlyphRect)
  i2778.m_Scale = i2779[3]
  i2778.m_AtlasIndex = i2779[4]
  i2778.m_ClassDefinitionType = i2779[5]
  return i2778
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i2780 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i2781 = data
  i2780.m_Width = i2781[0]
  i2780.m_Height = i2781[1]
  i2780.m_HorizontalBearingX = i2781[2]
  i2780.m_HorizontalBearingY = i2781[3]
  i2780.m_HorizontalAdvance = i2781[4]
  return i2780
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i2782 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i2783 = data
  i2782.m_X = i2783[0]
  i2782.m_Y = i2783[1]
  i2782.m_Width = i2783[2]
  i2782.m_Height = i2783[3]
  return i2782
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i2786 = root || request.c( 'TMPro.TMP_Character' )
  var i2787 = data
  i2786.m_ElementType = i2787[0]
  i2786.m_Unicode = i2787[1]
  i2786.m_GlyphIndex = i2787[2]
  i2786.m_Scale = i2787[3]
  return i2786
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i2792 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i2793 = data
  var i2795 = i2793[0]
  var i2794 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i2795.length; i += 1) {
    i2794.add(request.d('TMPro.MultipleSubstitutionRecord', i2795[i + 0]));
  }
  i2792.m_MultipleSubstitutionRecords = i2794
  var i2797 = i2793[1]
  var i2796 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i2797.length; i += 1) {
    i2796.add(request.d('TMPro.LigatureSubstitutionRecord', i2797[i + 0]));
  }
  i2792.m_LigatureSubstitutionRecords = i2796
  var i2799 = i2793[2]
  var i2798 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i2799.length; i += 1) {
    i2798.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i2799[i + 0]));
  }
  i2792.m_GlyphPairAdjustmentRecords = i2798
  var i2801 = i2793[3]
  var i2800 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i2801.length; i += 1) {
    i2800.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i2801[i + 0]));
  }
  i2792.m_MarkToBaseAdjustmentRecords = i2800
  var i2803 = i2793[4]
  var i2802 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i2803.length; i += 1) {
    i2802.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i2803[i + 0]));
  }
  i2792.m_MarkToMarkAdjustmentRecords = i2802
  return i2792
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i2806 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i2807 = data
  i2806.m_TargetGlyphID = i2807[0]
  i2806.m_SubstituteGlyphIDs = i2807[1]
  return i2806
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i2810 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i2811 = data
  i2810.m_ComponentGlyphIDs = i2811[0]
  i2810.m_LigatureGlyphID = i2811[1]
  return i2810
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i2814 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i2815 = data
  i2814.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2815[0], i2814.m_FirstAdjustmentRecord)
  i2814.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i2815[1], i2814.m_SecondAdjustmentRecord)
  i2814.m_FeatureLookupFlags = i2815[2]
  return i2814
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i2818 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i2819 = data
  i2818.m_BaseGlyphID = i2819[0]
  i2818.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2819[1], i2818.m_BaseGlyphAnchorPoint)
  i2818.m_MarkGlyphID = i2819[2]
  i2818.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2819[3], i2818.m_MarkPositionAdjustment)
  return i2818
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i2822 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i2823 = data
  i2822.m_BaseMarkGlyphID = i2823[0]
  i2822.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i2823[1], i2822.m_BaseMarkGlyphAnchorPoint)
  i2822.m_CombiningMarkGlyphID = i2823[2]
  i2822.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i2823[3], i2822.m_CombiningMarkPositionAdjustment)
  return i2822
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2828 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2829 = data
  request.r(i2829[0], i2829[1], 0, i2828, 'regularTypeface')
  request.r(i2829[2], i2829[3], 0, i2828, 'italicTypeface')
  return i2828
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i2830 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i2831 = data
  i2830.Name = i2831[0]
  i2830.PointSize = i2831[1]
  i2830.Scale = i2831[2]
  i2830.CharacterCount = i2831[3]
  i2830.LineHeight = i2831[4]
  i2830.Baseline = i2831[5]
  i2830.Ascender = i2831[6]
  i2830.CapHeight = i2831[7]
  i2830.Descender = i2831[8]
  i2830.CenterLine = i2831[9]
  i2830.SuperscriptOffset = i2831[10]
  i2830.SubscriptOffset = i2831[11]
  i2830.SubSize = i2831[12]
  i2830.Underline = i2831[13]
  i2830.UnderlineThickness = i2831[14]
  i2830.strikethrough = i2831[15]
  i2830.strikethroughThickness = i2831[16]
  i2830.TabWidth = i2831[17]
  i2830.Padding = i2831[18]
  i2830.AtlasWidth = i2831[19]
  i2830.AtlasHeight = i2831[20]
  return i2830
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i2834 = root || request.c( 'TMPro.TMP_Glyph' )
  var i2835 = data
  i2834.id = i2835[0]
  i2834.x = i2835[1]
  i2834.y = i2835[2]
  i2834.width = i2835[3]
  i2834.height = i2835[4]
  i2834.xOffset = i2835[5]
  i2834.yOffset = i2835[6]
  i2834.xAdvance = i2835[7]
  i2834.scale = i2835[8]
  return i2834
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i2836 = root || request.c( 'TMPro.KerningTable' )
  var i2837 = data
  var i2839 = i2837[0]
  var i2838 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i2839.length; i += 1) {
    i2838.add(request.d('TMPro.KerningPair', i2839[i + 0]));
  }
  i2836.kerningPairs = i2838
  return i2836
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i2842 = root || request.c( 'TMPro.KerningPair' )
  var i2843 = data
  i2842.xOffset = i2843[0]
  i2842.m_FirstGlyph = i2843[1]
  i2842.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2843[2], i2842.m_FirstGlyphAdjustments)
  i2842.m_SecondGlyph = i2843[3]
  i2842.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i2843[4], i2842.m_SecondGlyphAdjustments)
  i2842.m_IgnoreSpacingAdjustments = !!i2843[5]
  return i2842
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i2844 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i2845 = data
  i2844.m_FaceIndex = i2845[0]
  i2844.m_FamilyName = i2845[1]
  i2844.m_StyleName = i2845[2]
  i2844.m_PointSize = i2845[3]
  i2844.m_Scale = i2845[4]
  i2844.m_UnitsPerEM = i2845[5]
  i2844.m_LineHeight = i2845[6]
  i2844.m_AscentLine = i2845[7]
  i2844.m_CapLine = i2845[8]
  i2844.m_MeanLine = i2845[9]
  i2844.m_Baseline = i2845[10]
  i2844.m_DescentLine = i2845[11]
  i2844.m_SuperscriptOffset = i2845[12]
  i2844.m_SuperscriptSize = i2845[13]
  i2844.m_SubscriptOffset = i2845[14]
  i2844.m_SubscriptSize = i2845[15]
  i2844.m_UnderlineOffset = i2845[16]
  i2844.m_UnderlineThickness = i2845[17]
  i2844.m_StrikethroughOffset = i2845[18]
  i2844.m_StrikethroughThickness = i2845[19]
  i2844.m_TabWidth = i2845[20]
  return i2844
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2846 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2847 = data
  i2846.useSafeMode = !!i2847[0]
  i2846.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2847[1], i2846.safeModeOptions)
  i2846.timeScale = i2847[2]
  i2846.unscaledTimeScale = i2847[3]
  i2846.useSmoothDeltaTime = !!i2847[4]
  i2846.maxSmoothUnscaledTime = i2847[5]
  i2846.rewindCallbackMode = i2847[6]
  i2846.showUnityEditorReport = !!i2847[7]
  i2846.logBehaviour = i2847[8]
  i2846.drawGizmos = !!i2847[9]
  i2846.defaultRecyclable = !!i2847[10]
  i2846.defaultAutoPlay = i2847[11]
  i2846.defaultUpdateType = i2847[12]
  i2846.defaultTimeScaleIndependent = !!i2847[13]
  i2846.defaultEaseType = i2847[14]
  i2846.defaultEaseOvershootOrAmplitude = i2847[15]
  i2846.defaultEasePeriod = i2847[16]
  i2846.defaultAutoKill = !!i2847[17]
  i2846.defaultLoopType = i2847[18]
  i2846.debugMode = !!i2847[19]
  i2846.debugStoreTargetId = !!i2847[20]
  i2846.showPreviewPanel = !!i2847[21]
  i2846.storeSettingsLocation = i2847[22]
  i2846.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2847[23], i2846.modules)
  i2846.createASMDEF = !!i2847[24]
  i2846.showPlayingTweens = !!i2847[25]
  i2846.showPausedTweens = !!i2847[26]
  return i2846
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2848 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2849 = data
  i2848.logBehaviour = i2849[0]
  i2848.nestedTweenFailureBehaviour = i2849[1]
  return i2848
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2850 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2851 = data
  i2850.showPanel = !!i2851[0]
  i2850.audioEnabled = !!i2851[1]
  i2850.physicsEnabled = !!i2851[2]
  i2850.physics2DEnabled = !!i2851[3]
  i2850.spriteEnabled = !!i2851[4]
  i2850.uiEnabled = !!i2851[5]
  i2850.textMeshProEnabled = !!i2851[6]
  i2850.tk2DEnabled = !!i2851[7]
  i2850.deAudioEnabled = !!i2851[8]
  i2850.deUnityExtendedEnabled = !!i2851[9]
  i2850.epoOutlineEnabled = !!i2851[10]
  return i2850
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2852 = root || request.c( 'TMPro.TMP_Settings' )
  var i2853 = data
  i2852.assetVersion = i2853[0]
  i2852.m_TextWrappingMode = i2853[1]
  i2852.m_enableKerning = !!i2853[2]
  var i2855 = i2853[3]
  var i2854 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2855.length; i += 1) {
    i2854.add(i2855[i + 0]);
  }
  i2852.m_ActiveFontFeatures = i2854
  i2852.m_enableExtraPadding = !!i2853[4]
  i2852.m_enableTintAllSprites = !!i2853[5]
  i2852.m_enableParseEscapeCharacters = !!i2853[6]
  i2852.m_EnableRaycastTarget = !!i2853[7]
  i2852.m_GetFontFeaturesAtRuntime = !!i2853[8]
  i2852.m_missingGlyphCharacter = i2853[9]
  i2852.m_ClearDynamicDataOnBuild = !!i2853[10]
  i2852.m_warningsDisabled = !!i2853[11]
  request.r(i2853[12], i2853[13], 0, i2852, 'm_defaultFontAsset')
  i2852.m_defaultFontAssetPath = i2853[14]
  i2852.m_defaultFontSize = i2853[15]
  i2852.m_defaultAutoSizeMinRatio = i2853[16]
  i2852.m_defaultAutoSizeMaxRatio = i2853[17]
  i2852.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2853[18], i2853[19] )
  i2852.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2853[20], i2853[21] )
  i2852.m_autoSizeTextContainer = !!i2853[22]
  i2852.m_IsTextObjectScaleStatic = !!i2853[23]
  var i2857 = i2853[24]
  var i2856 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2857.length; i += 2) {
  request.r(i2857[i + 0], i2857[i + 1], 1, i2856, '')
  }
  i2852.m_fallbackFontAssets = i2856
  i2852.m_matchMaterialPreset = !!i2853[25]
  i2852.m_HideSubTextObjects = !!i2853[26]
  request.r(i2853[27], i2853[28], 0, i2852, 'm_defaultSpriteAsset')
  i2852.m_defaultSpriteAssetPath = i2853[29]
  i2852.m_enableEmojiSupport = !!i2853[30]
  i2852.m_MissingCharacterSpriteUnicode = i2853[31]
  var i2859 = i2853[32]
  var i2858 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i2859.length; i += 2) {
  request.r(i2859[i + 0], i2859[i + 1], 1, i2858, '')
  }
  i2852.m_EmojiFallbackTextAssets = i2858
  i2852.m_defaultColorGradientPresetsPath = i2853[33]
  request.r(i2853[34], i2853[35], 0, i2852, 'm_defaultStyleSheet')
  i2852.m_StyleSheetsResourcePath = i2853[36]
  request.r(i2853[37], i2853[38], 0, i2852, 'm_leadingCharacters')
  request.r(i2853[39], i2853[40], 0, i2852, 'm_followingCharacters')
  i2852.m_UseModernHangulLineBreakingRules = !!i2853[41]
  return i2852
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2862 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2863 = data
  request.r(i2863[0], i2863[1], 0, i2862, 'spriteSheet')
  var i2865 = i2863[2]
  var i2864 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2865.length; i += 1) {
    i2864.add(request.d('TMPro.TMP_Sprite', i2865[i + 0]));
  }
  i2862.spriteInfoList = i2864
  var i2867 = i2863[3]
  var i2866 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2867.length; i += 2) {
  request.r(i2867[i + 0], i2867[i + 1], 1, i2866, '')
  }
  i2862.fallbackSpriteAssets = i2866
  var i2869 = i2863[4]
  var i2868 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2869.length; i += 1) {
    i2868.add(request.d('TMPro.TMP_SpriteCharacter', i2869[i + 0]));
  }
  i2862.m_SpriteCharacterTable = i2868
  var i2871 = i2863[5]
  var i2870 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2871.length; i += 1) {
    i2870.add(request.d('TMPro.TMP_SpriteGlyph', i2871[i + 0]));
  }
  i2862.m_GlyphTable = i2870
  i2862.m_Version = i2863[6]
  i2862.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2863[7], i2862.m_FaceInfo)
  request.r(i2863[8], i2863[9], 0, i2862, 'm_Material')
  return i2862
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2874 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2875 = data
  i2874.name = i2875[0]
  i2874.hashCode = i2875[1]
  i2874.unicode = i2875[2]
  i2874.pivot = new pc.Vec2( i2875[3], i2875[4] )
  request.r(i2875[5], i2875[6], 0, i2874, 'sprite')
  i2874.id = i2875[7]
  i2874.x = i2875[8]
  i2874.y = i2875[9]
  i2874.width = i2875[10]
  i2874.height = i2875[11]
  i2874.xOffset = i2875[12]
  i2874.yOffset = i2875[13]
  i2874.xAdvance = i2875[14]
  i2874.scale = i2875[15]
  return i2874
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2880 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2881 = data
  i2880.m_Name = i2881[0]
  i2880.m_ElementType = i2881[1]
  i2880.m_Unicode = i2881[2]
  i2880.m_GlyphIndex = i2881[3]
  i2880.m_Scale = i2881[4]
  return i2880
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2884 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2885 = data
  request.r(i2885[0], i2885[1], 0, i2884, 'sprite')
  i2884.m_Index = i2885[2]
  i2884.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2885[3], i2884.m_Metrics)
  i2884.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2885[4], i2884.m_GlyphRect)
  i2884.m_Scale = i2885[5]
  i2884.m_AtlasIndex = i2885[6]
  i2884.m_ClassDefinitionType = i2885[7]
  return i2884
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2886 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2887 = data
  var i2889 = i2887[0]
  var i2888 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2889.length; i += 1) {
    i2888.add(request.d('TMPro.TMP_Style', i2889[i + 0]));
  }
  i2886.m_StyleList = i2888
  return i2886
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2892 = root || request.c( 'TMPro.TMP_Style' )
  var i2893 = data
  i2892.m_Name = i2893[0]
  i2892.m_HashCode = i2893[1]
  i2892.m_OpeningDefinition = i2893[2]
  i2892.m_ClosingDefinition = i2893[3]
  i2892.m_OpeningTagArray = i2893[4]
  i2892.m_ClosingTagArray = i2893[5]
  return i2892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2894 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2895 = data
  var i2897 = i2895[0]
  var i2896 = []
  for(var i = 0; i < i2897.length; i += 1) {
    i2896.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2897[i + 0]) );
  }
  i2894.files = i2896
  i2894.componentToPrefabIds = i2895[1]
  return i2894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2901 = data
  i2900.path = i2901[0]
  request.r(i2901[1], i2901[2], 0, i2900, 'unityObject')
  return i2900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2903 = data
  var i2905 = i2903[0]
  var i2904 = []
  for(var i = 0; i < i2905.length; i += 1) {
    i2904.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2905[i + 0]) );
  }
  i2902.scriptsExecutionOrder = i2904
  var i2907 = i2903[1]
  var i2906 = []
  for(var i = 0; i < i2907.length; i += 1) {
    i2906.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2907[i + 0]) );
  }
  i2902.sortingLayers = i2906
  var i2909 = i2903[2]
  var i2908 = []
  for(var i = 0; i < i2909.length; i += 1) {
    i2908.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2909[i + 0]) );
  }
  i2902.cullingLayers = i2908
  i2902.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2903[3], i2902.timeSettings)
  i2902.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2903[4], i2902.physicsSettings)
  i2902.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2903[5], i2902.physics2DSettings)
  i2902.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2903[6], i2902.qualitySettings)
  i2902.enableRealtimeShadows = !!i2903[7]
  i2902.enableAutoInstancing = !!i2903[8]
  i2902.enableStaticBatching = !!i2903[9]
  i2902.enableDynamicBatching = !!i2903[10]
  i2902.usePreservativeDynamicBatching = !!i2903[11]
  i2902.lightmapEncodingQuality = i2903[12]
  i2902.desiredColorSpace = i2903[13]
  var i2911 = i2903[14]
  var i2910 = []
  for(var i = 0; i < i2911.length; i += 1) {
    i2910.push( i2911[i + 0] );
  }
  i2902.allTags = i2910
  return i2902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2914 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2915 = data
  i2914.name = i2915[0]
  i2914.value = i2915[1]
  return i2914
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2918 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2919 = data
  i2918.id = i2919[0]
  i2918.name = i2919[1]
  i2918.value = i2919[2]
  return i2918
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2923 = data
  i2922.id = i2923[0]
  i2922.name = i2923[1]
  return i2922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2925 = data
  i2924.fixedDeltaTime = i2925[0]
  i2924.maximumDeltaTime = i2925[1]
  i2924.timeScale = i2925[2]
  i2924.maximumParticleTimestep = i2925[3]
  return i2924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2927 = data
  i2926.gravity = new pc.Vec3( i2927[0], i2927[1], i2927[2] )
  i2926.defaultSolverIterations = i2927[3]
  i2926.bounceThreshold = i2927[4]
  i2926.autoSyncTransforms = !!i2927[5]
  i2926.autoSimulation = !!i2927[6]
  var i2929 = i2927[7]
  var i2928 = []
  for(var i = 0; i < i2929.length; i += 1) {
    i2928.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2929[i + 0]) );
  }
  i2926.collisionMatrix = i2928
  return i2926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2933 = data
  i2932.enabled = !!i2933[0]
  i2932.layerId = i2933[1]
  i2932.otherLayerId = i2933[2]
  return i2932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2934 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2935 = data
  request.r(i2935[0], i2935[1], 0, i2934, 'material')
  i2934.gravity = new pc.Vec2( i2935[2], i2935[3] )
  i2934.positionIterations = i2935[4]
  i2934.velocityIterations = i2935[5]
  i2934.velocityThreshold = i2935[6]
  i2934.maxLinearCorrection = i2935[7]
  i2934.maxAngularCorrection = i2935[8]
  i2934.maxTranslationSpeed = i2935[9]
  i2934.maxRotationSpeed = i2935[10]
  i2934.baumgarteScale = i2935[11]
  i2934.baumgarteTOIScale = i2935[12]
  i2934.timeToSleep = i2935[13]
  i2934.linearSleepTolerance = i2935[14]
  i2934.angularSleepTolerance = i2935[15]
  i2934.defaultContactOffset = i2935[16]
  i2934.autoSimulation = !!i2935[17]
  i2934.queriesHitTriggers = !!i2935[18]
  i2934.queriesStartInColliders = !!i2935[19]
  i2934.callbacksOnDisable = !!i2935[20]
  i2934.reuseCollisionCallbacks = !!i2935[21]
  i2934.autoSyncTransforms = !!i2935[22]
  var i2937 = i2935[23]
  var i2936 = []
  for(var i = 0; i < i2937.length; i += 1) {
    i2936.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2937[i + 0]) );
  }
  i2934.collisionMatrix = i2936
  return i2934
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2940 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2941 = data
  i2940.enabled = !!i2941[0]
  i2940.layerId = i2941[1]
  i2940.otherLayerId = i2941[2]
  return i2940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2943 = data
  var i2945 = i2943[0]
  var i2944 = []
  for(var i = 0; i < i2945.length; i += 1) {
    i2944.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2945[i + 0]) );
  }
  i2942.qualityLevels = i2944
  var i2947 = i2943[1]
  var i2946 = []
  for(var i = 0; i < i2947.length; i += 1) {
    i2946.push( i2947[i + 0] );
  }
  i2942.names = i2946
  i2942.shadows = i2943[2]
  i2942.anisotropicFiltering = i2943[3]
  i2942.antiAliasing = i2943[4]
  i2942.lodBias = i2943[5]
  i2942.shadowCascades = i2943[6]
  i2942.shadowDistance = i2943[7]
  i2942.shadowmaskMode = i2943[8]
  i2942.shadowProjection = i2943[9]
  i2942.shadowResolution = i2943[10]
  i2942.softParticles = !!i2943[11]
  i2942.softVegetation = !!i2943[12]
  i2942.activeColorSpace = i2943[13]
  i2942.desiredColorSpace = i2943[14]
  i2942.masterTextureLimit = i2943[15]
  i2942.maxQueuedFrames = i2943[16]
  i2942.particleRaycastBudget = i2943[17]
  i2942.pixelLightCount = i2943[18]
  i2942.realtimeReflectionProbes = !!i2943[19]
  i2942.shadowCascade2Split = i2943[20]
  i2942.shadowCascade4Split = new pc.Vec3( i2943[21], i2943[22], i2943[23] )
  i2942.streamingMipmapsActive = !!i2943[24]
  i2942.vSyncCount = i2943[25]
  i2942.asyncUploadBufferSize = i2943[26]
  i2942.asyncUploadTimeSlice = i2943[27]
  i2942.billboardsFaceCameraPosition = !!i2943[28]
  i2942.shadowNearPlaneOffset = i2943[29]
  i2942.streamingMipmapsMemoryBudget = i2943[30]
  i2942.maximumLODLevel = i2943[31]
  i2942.streamingMipmapsAddAllCameras = !!i2943[32]
  i2942.streamingMipmapsMaxLevelReduction = i2943[33]
  i2942.streamingMipmapsRenderersPerFrame = i2943[34]
  i2942.resolutionScalingFixedDPIFactor = i2943[35]
  i2942.streamingMipmapsMaxFileIORequests = i2943[36]
  i2942.currentQualityLevel = i2943[37]
  return i2942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i2950 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i2951 = data
  i2950.name = i2951[0]
  var i2953 = i2951[1]
  var i2952 = []
  for(var i = 0; i < i2953.length; i += 1) {
    i2952.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i2953[i + 0]) );
  }
  i2950.tos = i2952
  var i2955 = i2951[2]
  var i2954 = []
  for(var i = 0; i < i2955.length; i += 1) {
    i2954.push( i2955[i + 0] );
  }
  i2950.constant = i2954
  i2950.isValid = !!i2951[3]
  i2950.isHuman = !!i2951[4]
  i2950.hasRootMotion = !!i2951[5]
  return i2950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i2958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i2959 = data
  i2958.hash = i2959[0]
  i2958.path = i2959[1]
  return i2958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i2962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i2963 = data
  i2962.weight = i2963[0]
  i2962.vertices = i2963[1]
  i2962.normals = i2963[2]
  i2962.tangents = i2963[3]
  return i2962
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i2964 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i2965 = data
  request.r(i2965[0], i2965[1], 0, i2964, 'm_ObjectArgument')
  i2964.m_ObjectArgumentAssemblyTypeName = i2965[2]
  i2964.m_IntArgument = i2965[3]
  i2964.m_FloatArgument = i2965[4]
  i2964.m_StringArgument = i2965[5]
  i2964.m_BoolArgument = !!i2965[6]
  return i2964
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2966 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i2967 = data
  i2966.m_GlyphIndex = i2967[0]
  i2966.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i2967[1], i2966.m_GlyphValueRecord)
  return i2966
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i2968 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i2969 = data
  i2968.m_XCoordinate = i2969[0]
  i2968.m_YCoordinate = i2969[1]
  return i2968
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i2970 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i2971 = data
  i2970.m_XPositionAdjustment = i2971[0]
  i2970.m_YPositionAdjustment = i2971[1]
  return i2970
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2972 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2973 = data
  i2972.xPlacement = i2973[0]
  i2972.yPlacement = i2973[1]
  i2972.xAdvance = i2973[2]
  i2972.yAdvance = i2973[3]
  return i2972
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i2974 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i2975 = data
  i2974.m_XPlacement = i2975[0]
  i2974.m_YPlacement = i2975[1]
  i2974.m_XAdvance = i2975[2]
  i2974.m_YAdvance = i2975[3]
  return i2974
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

Deserializers.creativeName = "C1_2612_DatDV_BAH_V08_HoaiTT";

Deserializers.lunaAppID = "43843";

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

Deserializers.buildID = "b119d2d7-9467-4941-a77a-1cfc7cb7799a";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

