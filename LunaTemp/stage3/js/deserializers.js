var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i2448 = root || request.c( 'UnityEngine.JointSpring' )
  var i2449 = data
  i2448.spring = i2449[0]
  i2448.damper = i2449[1]
  i2448.targetPosition = i2449[2]
  return i2448
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i2450 = root || request.c( 'UnityEngine.JointMotor' )
  var i2451 = data
  i2450.m_TargetVelocity = i2451[0]
  i2450.m_Force = i2451[1]
  i2450.m_FreeSpin = i2451[2]
  return i2450
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i2452 = root || request.c( 'UnityEngine.JointLimits' )
  var i2453 = data
  i2452.m_Min = i2453[0]
  i2452.m_Max = i2453[1]
  i2452.m_Bounciness = i2453[2]
  i2452.m_BounceMinVelocity = i2453[3]
  i2452.m_ContactDistance = i2453[4]
  i2452.minBounce = i2453[5]
  i2452.maxBounce = i2453[6]
  return i2452
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i2454 = root || request.c( 'UnityEngine.JointDrive' )
  var i2455 = data
  i2454.m_PositionSpring = i2455[0]
  i2454.m_PositionDamper = i2455[1]
  i2454.m_MaximumForce = i2455[2]
  i2454.m_UseAcceleration = i2455[3]
  return i2454
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i2456 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i2457 = data
  i2456.m_Spring = i2457[0]
  i2456.m_Damper = i2457[1]
  return i2456
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i2458 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i2459 = data
  i2458.m_Limit = i2459[0]
  i2458.m_Bounciness = i2459[1]
  i2458.m_ContactDistance = i2459[2]
  return i2458
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i2460 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i2461 = data
  i2460.m_ExtremumSlip = i2461[0]
  i2460.m_ExtremumValue = i2461[1]
  i2460.m_AsymptoteSlip = i2461[2]
  i2460.m_AsymptoteValue = i2461[3]
  i2460.m_Stiffness = i2461[4]
  return i2460
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i2462 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i2463 = data
  i2462.m_LowerAngle = i2463[0]
  i2462.m_UpperAngle = i2463[1]
  return i2462
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i2464 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i2465 = data
  i2464.m_MotorSpeed = i2465[0]
  i2464.m_MaximumMotorTorque = i2465[1]
  return i2464
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i2466 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i2467 = data
  i2466.m_DampingRatio = i2467[0]
  i2466.m_Frequency = i2467[1]
  i2466.m_Angle = i2467[2]
  return i2466
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i2468 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i2469 = data
  i2468.m_LowerTranslation = i2469[0]
  i2468.m_UpperTranslation = i2469[1]
  return i2468
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i2470 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i2471 = data
  i2470.name = i2471[0]
  i2470.halfPrecision = !!i2471[1]
  i2470.useSimplification = !!i2471[2]
  i2470.useUInt32IndexFormat = !!i2471[3]
  i2470.vertexCount = i2471[4]
  i2470.aabb = i2471[5]
  var i2473 = i2471[6]
  var i2472 = []
  for(var i = 0; i < i2473.length; i += 1) {
    i2472.push( !!i2473[i + 0] );
  }
  i2470.streams = i2472
  i2470.vertices = i2471[7]
  var i2475 = i2471[8]
  var i2474 = []
  for(var i = 0; i < i2475.length; i += 1) {
    i2474.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i2475[i + 0]) );
  }
  i2470.subMeshes = i2474
  var i2477 = i2471[9]
  var i2476 = []
  for(var i = 0; i < i2477.length; i += 16) {
    i2476.push( new pc.Mat4().setData(i2477[i + 0], i2477[i + 1], i2477[i + 2], i2477[i + 3],  i2477[i + 4], i2477[i + 5], i2477[i + 6], i2477[i + 7],  i2477[i + 8], i2477[i + 9], i2477[i + 10], i2477[i + 11],  i2477[i + 12], i2477[i + 13], i2477[i + 14], i2477[i + 15]) );
  }
  i2470.bindposes = i2476
  var i2479 = i2471[10]
  var i2478 = []
  for(var i = 0; i < i2479.length; i += 1) {
    i2478.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i2479[i + 0]) );
  }
  i2470.blendShapes = i2478
  return i2470
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i2484 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i2485 = data
  i2484.triangles = i2485[0]
  return i2484
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i2490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i2491 = data
  i2490.name = i2491[0]
  var i2493 = i2491[1]
  var i2492 = []
  for(var i = 0; i < i2493.length; i += 1) {
    i2492.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i2493[i + 0]) );
  }
  i2490.frames = i2492
  return i2490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i2494 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i2495 = data
  i2494.name = i2495[0]
  i2494.width = i2495[1]
  i2494.height = i2495[2]
  i2494.mipmapCount = i2495[3]
  i2494.anisoLevel = i2495[4]
  i2494.filterMode = i2495[5]
  i2494.hdr = !!i2495[6]
  i2494.format = i2495[7]
  i2494.wrapMode = i2495[8]
  i2494.alphaIsTransparency = !!i2495[9]
  i2494.alphaSource = i2495[10]
  i2494.graphicsFormat = i2495[11]
  i2494.sRGBTexture = !!i2495[12]
  i2494.desiredColorSpace = i2495[13]
  i2494.wrapU = i2495[14]
  i2494.wrapV = i2495[15]
  return i2494
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i2496 = root || new pc.UnityMaterial()
  var i2497 = data
  i2496.name = i2497[0]
  request.r(i2497[1], i2497[2], 0, i2496, 'shader')
  i2496.renderQueue = i2497[3]
  i2496.enableInstancing = !!i2497[4]
  var i2499 = i2497[5]
  var i2498 = []
  for(var i = 0; i < i2499.length; i += 1) {
    i2498.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i2499[i + 0]) );
  }
  i2496.floatParameters = i2498
  var i2501 = i2497[6]
  var i2500 = []
  for(var i = 0; i < i2501.length; i += 1) {
    i2500.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i2501[i + 0]) );
  }
  i2496.colorParameters = i2500
  var i2503 = i2497[7]
  var i2502 = []
  for(var i = 0; i < i2503.length; i += 1) {
    i2502.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i2503[i + 0]) );
  }
  i2496.vectorParameters = i2502
  var i2505 = i2497[8]
  var i2504 = []
  for(var i = 0; i < i2505.length; i += 1) {
    i2504.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i2505[i + 0]) );
  }
  i2496.textureParameters = i2504
  var i2507 = i2497[9]
  var i2506 = []
  for(var i = 0; i < i2507.length; i += 1) {
    i2506.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i2507[i + 0]) );
  }
  i2496.materialFlags = i2506
  return i2496
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i2510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i2511 = data
  i2510.name = i2511[0]
  i2510.value = i2511[1]
  return i2510
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i2514 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i2515 = data
  i2514.name = i2515[0]
  i2514.value = new pc.Color(i2515[1], i2515[2], i2515[3], i2515[4])
  return i2514
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i2518 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i2519 = data
  i2518.name = i2519[0]
  i2518.value = new pc.Vec4( i2519[1], i2519[2], i2519[3], i2519[4] )
  return i2518
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i2522 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i2523 = data
  i2522.name = i2523[0]
  request.r(i2523[1], i2523[2], 0, i2522, 'value')
  return i2522
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i2526 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i2527 = data
  i2526.name = i2527[0]
  i2526.enabled = !!i2527[1]
  return i2526
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i2528 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i2529 = data
  i2528.position = new pc.Vec3( i2529[0], i2529[1], i2529[2] )
  i2528.scale = new pc.Vec3( i2529[3], i2529[4], i2529[5] )
  i2528.rotation = new pc.Quat(i2529[6], i2529[7], i2529[8], i2529[9])
  return i2528
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i2530 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i2531 = data
  request.r(i2531[0], i2531[1], 0, i2530, 'animatorController')
  request.r(i2531[2], i2531[3], 0, i2530, 'avatar')
  i2530.updateMode = i2531[4]
  i2530.hasTransformHierarchy = !!i2531[5]
  i2530.applyRootMotion = !!i2531[6]
  var i2533 = i2531[7]
  var i2532 = []
  for(var i = 0; i < i2533.length; i += 2) {
  request.r(i2533[i + 0], i2533[i + 1], 2, i2532, '')
  }
  i2530.humanBones = i2532
  i2530.enabled = !!i2531[8]
  return i2530
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i2536 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i2537 = data
  request.r(i2537[0], i2537[1], 0, i2536, 'clip')
  request.r(i2537[2], i2537[3], 0, i2536, 'outputAudioMixerGroup')
  i2536.playOnAwake = !!i2537[4]
  i2536.loop = !!i2537[5]
  i2536.time = i2537[6]
  i2536.volume = i2537[7]
  i2536.pitch = i2537[8]
  i2536.enabled = !!i2537[9]
  return i2536
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i2538 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i2539 = data
  i2538.name = i2539[0]
  i2538.tagId = i2539[1]
  i2538.enabled = !!i2539[2]
  i2538.isStatic = !!i2539[3]
  i2538.layer = i2539[4]
  return i2538
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i2540 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i2541 = data
  request.r(i2541[0], i2541[1], 0, i2540, 'sharedMesh')
  var i2543 = i2541[2]
  var i2542 = []
  for(var i = 0; i < i2543.length; i += 2) {
  request.r(i2543[i + 0], i2543[i + 1], 2, i2542, '')
  }
  i2540.bones = i2542
  i2540.updateWhenOffscreen = !!i2541[3]
  i2540.localBounds = i2541[4]
  request.r(i2541[5], i2541[6], 0, i2540, 'rootBone')
  var i2545 = i2541[7]
  var i2544 = []
  for(var i = 0; i < i2545.length; i += 1) {
    i2544.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i2545[i + 0]) );
  }
  i2540.blendShapesWeights = i2544
  i2540.enabled = !!i2541[8]
  request.r(i2541[9], i2541[10], 0, i2540, 'sharedMaterial')
  var i2547 = i2541[11]
  var i2546 = []
  for(var i = 0; i < i2547.length; i += 2) {
  request.r(i2547[i + 0], i2547[i + 1], 2, i2546, '')
  }
  i2540.sharedMaterials = i2546
  i2540.receiveShadows = !!i2541[12]
  i2540.shadowCastingMode = i2541[13]
  i2540.sortingLayerID = i2541[14]
  i2540.sortingOrder = i2541[15]
  i2540.lightmapIndex = i2541[16]
  i2540.lightmapSceneIndex = i2541[17]
  i2540.lightmapScaleOffset = new pc.Vec4( i2541[18], i2541[19], i2541[20], i2541[21] )
  i2540.lightProbeUsage = i2541[22]
  i2540.reflectionProbeUsage = i2541[23]
  return i2540
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i2550 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i2551 = data
  i2550.weight = i2551[0]
  return i2550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i2554 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i2555 = data
  i2554.name = i2555[0]
  i2554.atlasId = i2555[1]
  i2554.mipmapCount = i2555[2]
  i2554.hdr = !!i2555[3]
  i2554.size = i2555[4]
  i2554.anisoLevel = i2555[5]
  i2554.filterMode = i2555[6]
  var i2557 = i2555[7]
  var i2556 = []
  for(var i = 0; i < i2557.length; i += 4) {
    i2556.push( UnityEngine.Rect.MinMaxRect(i2557[i + 0], i2557[i + 1], i2557[i + 2], i2557[i + 3]) );
  }
  i2554.rects = i2556
  i2554.wrapU = i2555[8]
  i2554.wrapV = i2555[9]
  return i2554
}

Deserializers["MCGH.Imported.SprunkiCharacterView"] = function (request, data, root) {
  var i2560 = root || request.c( 'MCGH.Imported.SprunkiCharacterView' )
  var i2561 = data
  var i2563 = i2561[0]
  var i2562 = []
  for(var i = 0; i < i2563.length; i += 2) {
  request.r(i2563[i + 0], i2563[i + 1], 2, i2562, '')
  }
  i2560._audio = i2562
  var i2565 = i2561[1]
  var i2564 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.MusicTick')))
  for(var i = 0; i < i2565.length; i += 1) {
    i2564.add(i2565[i + 0]);
  }
  i2560._audioTicks = i2564
  return i2560
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i2570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i2571 = data
  request.r(i2571[0], i2571[1], 0, i2570, 'sharedMesh')
  return i2570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i2572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i2573 = data
  request.r(i2573[0], i2573[1], 0, i2572, 'additionalVertexStreams')
  i2572.enabled = !!i2573[2]
  request.r(i2573[3], i2573[4], 0, i2572, 'sharedMaterial')
  var i2575 = i2573[5]
  var i2574 = []
  for(var i = 0; i < i2575.length; i += 2) {
  request.r(i2575[i + 0], i2575[i + 1], 2, i2574, '')
  }
  i2572.sharedMaterials = i2574
  i2572.receiveShadows = !!i2573[6]
  i2572.shadowCastingMode = i2573[7]
  i2572.sortingLayerID = i2573[8]
  i2572.sortingOrder = i2573[9]
  i2572.lightmapIndex = i2573[10]
  i2572.lightmapSceneIndex = i2573[11]
  i2572.lightmapScaleOffset = new pc.Vec4( i2573[12], i2573[13], i2573[14], i2573[15] )
  i2572.lightProbeUsage = i2573[16]
  i2572.reflectionProbeUsage = i2573[17]
  return i2572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i2576 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i2577 = data
  i2576.name = i2577[0]
  i2576.index = i2577[1]
  i2576.startup = !!i2577[2]
  return i2576
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i2578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i2579 = data
  request.r(i2579[0], i2579[1], 0, i2578, 'sharedMesh')
  i2578.convex = !!i2579[2]
  i2578.enabled = !!i2579[3]
  i2578.isTrigger = !!i2579[4]
  request.r(i2579[5], i2579[6], 0, i2578, 'material')
  return i2578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i2580 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i2581 = data
  i2580.center = new pc.Vec3( i2581[0], i2581[1], i2581[2] )
  i2580.size = new pc.Vec3( i2581[3], i2581[4], i2581[5] )
  i2580.enabled = !!i2581[6]
  i2580.isTrigger = !!i2581[7]
  request.r(i2581[8], i2581[9], 0, i2580, 'material')
  return i2580
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.LineRenderer"] = function (request, data, root) {
  var i2582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.LineRenderer' )
  var i2583 = data
  i2582.textureMode = i2583[0]
  i2582.alignment = i2583[1]
  i2582.widthCurve = new pc.AnimationCurve( { keys_flow: i2583[2] } )
  i2582.colorGradient = i2583[3] ? new pc.ColorGradient(i2583[3][0], i2583[3][1], i2583[3][2]) : null
  var i2585 = i2583[4]
  var i2584 = []
  for(var i = 0; i < i2585.length; i += 3) {
    i2584.push( new pc.Vec3( i2585[i + 0], i2585[i + 1], i2585[i + 2] ) );
  }
  i2582.positions = i2584
  i2582.positionCount = i2583[5]
  i2582.widthMultiplier = i2583[6]
  i2582.startWidth = i2583[7]
  i2582.endWidth = i2583[8]
  i2582.numCornerVertices = i2583[9]
  i2582.numCapVertices = i2583[10]
  i2582.useWorldSpace = !!i2583[11]
  i2582.loop = !!i2583[12]
  i2582.startColor = new pc.Color(i2583[13], i2583[14], i2583[15], i2583[16])
  i2582.endColor = new pc.Color(i2583[17], i2583[18], i2583[19], i2583[20])
  i2582.generateLightingData = !!i2583[21]
  i2582.enabled = !!i2583[22]
  request.r(i2583[23], i2583[24], 0, i2582, 'sharedMaterial')
  var i2587 = i2583[25]
  var i2586 = []
  for(var i = 0; i < i2587.length; i += 2) {
  request.r(i2587[i + 0], i2587[i + 1], 2, i2586, '')
  }
  i2582.sharedMaterials = i2586
  i2582.receiveShadows = !!i2583[26]
  i2582.shadowCastingMode = i2583[27]
  i2582.sortingLayerID = i2583[28]
  i2582.sortingOrder = i2583[29]
  i2582.lightmapIndex = i2583[30]
  i2582.lightmapSceneIndex = i2583[31]
  i2582.lightmapScaleOffset = new pc.Vec4( i2583[32], i2583[33], i2583[34], i2583[35] )
  i2582.lightProbeUsage = i2583[36]
  i2582.reflectionProbeUsage = i2583[37]
  return i2582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i2590 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i2591 = data
  i2590.pivot = new pc.Vec2( i2591[0], i2591[1] )
  i2590.anchorMin = new pc.Vec2( i2591[2], i2591[3] )
  i2590.anchorMax = new pc.Vec2( i2591[4], i2591[5] )
  i2590.sizeDelta = new pc.Vec2( i2591[6], i2591[7] )
  i2590.anchoredPosition3D = new pc.Vec3( i2591[8], i2591[9], i2591[10] )
  i2590.rotation = new pc.Quat(i2591[11], i2591[12], i2591[13], i2591[14])
  i2590.scale = new pc.Vec3( i2591[15], i2591[16], i2591[17] )
  return i2590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i2592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i2593 = data
  i2592.planeDistance = i2593[0]
  i2592.referencePixelsPerUnit = i2593[1]
  i2592.isFallbackOverlay = !!i2593[2]
  i2592.renderMode = i2593[3]
  i2592.renderOrder = i2593[4]
  i2592.sortingLayerName = i2593[5]
  i2592.sortingOrder = i2593[6]
  i2592.scaleFactor = i2593[7]
  request.r(i2593[8], i2593[9], 0, i2592, 'worldCamera')
  i2592.overrideSorting = !!i2593[10]
  i2592.pixelPerfect = !!i2593[11]
  i2592.targetDisplay = i2593[12]
  i2592.overridePixelPerfect = !!i2593[13]
  i2592.enabled = !!i2593[14]
  return i2592
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i2594 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i2595 = data
  i2594.m_UiScaleMode = i2595[0]
  i2594.m_ReferencePixelsPerUnit = i2595[1]
  i2594.m_ScaleFactor = i2595[2]
  i2594.m_ReferenceResolution = new pc.Vec2( i2595[3], i2595[4] )
  i2594.m_ScreenMatchMode = i2595[5]
  i2594.m_MatchWidthOrHeight = i2595[6]
  i2594.m_PhysicalUnit = i2595[7]
  i2594.m_FallbackScreenDPI = i2595[8]
  i2594.m_DefaultSpriteDPI = i2595[9]
  i2594.m_DynamicPixelsPerUnit = i2595[10]
  i2594.m_PresetInfoIsWorld = !!i2595[11]
  return i2594
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i2596 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i2597 = data
  i2596.m_IgnoreReversedGraphics = !!i2597[0]
  i2596.m_BlockingObjects = i2597[1]
  i2596.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i2597[2] )
  return i2596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i2598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i2599 = data
  i2598.cullTransparentMesh = !!i2599[0]
  return i2598
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i2600 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i2601 = data
  i2600.m_hasFontAssetChanged = !!i2601[0]
  request.r(i2601[1], i2601[2], 0, i2600, 'm_baseMaterial')
  i2600.m_maskOffset = new pc.Vec4( i2601[3], i2601[4], i2601[5], i2601[6] )
  i2600.m_text = i2601[7]
  i2600.m_isRightToLeft = !!i2601[8]
  request.r(i2601[9], i2601[10], 0, i2600, 'm_fontAsset')
  request.r(i2601[11], i2601[12], 0, i2600, 'm_sharedMaterial')
  var i2603 = i2601[13]
  var i2602 = []
  for(var i = 0; i < i2603.length; i += 2) {
  request.r(i2603[i + 0], i2603[i + 1], 2, i2602, '')
  }
  i2600.m_fontSharedMaterials = i2602
  request.r(i2601[14], i2601[15], 0, i2600, 'm_fontMaterial')
  var i2605 = i2601[16]
  var i2604 = []
  for(var i = 0; i < i2605.length; i += 2) {
  request.r(i2605[i + 0], i2605[i + 1], 2, i2604, '')
  }
  i2600.m_fontMaterials = i2604
  i2600.m_fontColor32 = UnityEngine.Color32.ConstructColor(i2601[17], i2601[18], i2601[19], i2601[20])
  i2600.m_fontColor = new pc.Color(i2601[21], i2601[22], i2601[23], i2601[24])
  i2600.m_enableVertexGradient = !!i2601[25]
  i2600.m_colorMode = i2601[26]
  i2600.m_fontColorGradient = request.d('TMPro.VertexGradient', i2601[27], i2600.m_fontColorGradient)
  request.r(i2601[28], i2601[29], 0, i2600, 'm_fontColorGradientPreset')
  request.r(i2601[30], i2601[31], 0, i2600, 'm_spriteAsset')
  i2600.m_tintAllSprites = !!i2601[32]
  request.r(i2601[33], i2601[34], 0, i2600, 'm_StyleSheet')
  i2600.m_TextStyleHashCode = i2601[35]
  i2600.m_overrideHtmlColors = !!i2601[36]
  i2600.m_faceColor = UnityEngine.Color32.ConstructColor(i2601[37], i2601[38], i2601[39], i2601[40])
  i2600.m_fontSize = i2601[41]
  i2600.m_fontSizeBase = i2601[42]
  i2600.m_fontWeight = i2601[43]
  i2600.m_enableAutoSizing = !!i2601[44]
  i2600.m_fontSizeMin = i2601[45]
  i2600.m_fontSizeMax = i2601[46]
  i2600.m_fontStyle = i2601[47]
  i2600.m_HorizontalAlignment = i2601[48]
  i2600.m_VerticalAlignment = i2601[49]
  i2600.m_textAlignment = i2601[50]
  i2600.m_characterSpacing = i2601[51]
  i2600.m_characterHorizontalScale = i2601[52]
  i2600.m_wordSpacing = i2601[53]
  i2600.m_lineSpacing = i2601[54]
  i2600.m_lineSpacingMax = i2601[55]
  i2600.m_paragraphSpacing = i2601[56]
  i2600.m_charWidthMaxAdj = i2601[57]
  i2600.m_TextWrappingMode = i2601[58]
  i2600.m_wordWrappingRatios = i2601[59]
  i2600.m_overflowMode = i2601[60]
  request.r(i2601[61], i2601[62], 0, i2600, 'm_linkedTextComponent')
  request.r(i2601[63], i2601[64], 0, i2600, 'parentLinkedComponent')
  i2600.m_enableKerning = !!i2601[65]
  var i2607 = i2601[66]
  var i2606 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i2607.length; i += 1) {
    i2606.add(i2607[i + 0]);
  }
  i2600.m_ActiveFontFeatures = i2606
  i2600.m_enableExtraPadding = !!i2601[67]
  i2600.checkPaddingRequired = !!i2601[68]
  i2600.m_isRichText = !!i2601[69]
  i2600.m_parseCtrlCharacters = !!i2601[70]
  i2600.m_isOrthographic = !!i2601[71]
  i2600.m_isCullingEnabled = !!i2601[72]
  i2600.m_horizontalMapping = i2601[73]
  i2600.m_verticalMapping = i2601[74]
  i2600.m_uvLineOffset = i2601[75]
  i2600.m_geometrySortingOrder = i2601[76]
  i2600.m_IsTextObjectScaleStatic = !!i2601[77]
  i2600.m_VertexBufferAutoSizeReduction = !!i2601[78]
  i2600.m_useMaxVisibleDescender = !!i2601[79]
  i2600.m_pageToDisplay = i2601[80]
  i2600.m_margin = new pc.Vec4( i2601[81], i2601[82], i2601[83], i2601[84] )
  i2600.m_isUsingLegacyAnimationComponent = !!i2601[85]
  i2600.m_isVolumetricText = !!i2601[86]
  request.r(i2601[87], i2601[88], 0, i2600, 'm_Material')
  i2600.m_EmojiFallbackSupport = !!i2601[89]
  i2600.m_Maskable = !!i2601[90]
  i2600.m_Color = new pc.Color(i2601[91], i2601[92], i2601[93], i2601[94])
  i2600.m_RaycastTarget = !!i2601[95]
  i2600.m_RaycastPadding = new pc.Vec4( i2601[96], i2601[97], i2601[98], i2601[99] )
  return i2600
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i2608 = root || request.c( 'TMPro.VertexGradient' )
  var i2609 = data
  i2608.topLeft = new pc.Color(i2609[0], i2609[1], i2609[2], i2609[3])
  i2608.topRight = new pc.Color(i2609[4], i2609[5], i2609[6], i2609[7])
  i2608.bottomLeft = new pc.Color(i2609[8], i2609[9], i2609[10], i2609[11])
  i2608.bottomRight = new pc.Color(i2609[12], i2609[13], i2609[14], i2609[15])
  return i2608
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i2612 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i2613 = data
  request.r(i2613[0], i2613[1], 0, i2612, 'm_FirstSelected')
  i2612.m_sendNavigationEvents = !!i2613[2]
  i2612.m_DragThreshold = i2613[3]
  return i2612
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i2614 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i2615 = data
  i2614.m_HorizontalAxis = i2615[0]
  i2614.m_VerticalAxis = i2615[1]
  i2614.m_SubmitButton = i2615[2]
  i2614.m_CancelButton = i2615[3]
  i2614.m_InputActionsPerSecond = i2615[4]
  i2614.m_RepeatDelay = i2615[5]
  i2614.m_ForceModuleActive = !!i2615[6]
  i2614.m_SendPointerHoverToParent = !!i2615[7]
  return i2614
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i2616 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i2617 = data
  i2616.type = i2617[0]
  i2616.color = new pc.Color(i2617[1], i2617[2], i2617[3], i2617[4])
  i2616.cullingMask = i2617[5]
  i2616.intensity = i2617[6]
  i2616.range = i2617[7]
  i2616.spotAngle = i2617[8]
  i2616.shadows = i2617[9]
  i2616.shadowNormalBias = i2617[10]
  i2616.shadowBias = i2617[11]
  i2616.shadowStrength = i2617[12]
  i2616.shadowResolution = i2617[13]
  i2616.lightmapBakeType = i2617[14]
  i2616.renderMode = i2617[15]
  request.r(i2617[16], i2617[17], 0, i2616, 'cookie')
  i2616.cookieSize = i2617[18]
  i2616.shadowNearPlane = i2617[19]
  i2616.occlusionMaskChannel = i2617[20]
  i2616.isBaked = !!i2617[21]
  i2616.mixedLightingMode = i2617[22]
  i2616.enabled = !!i2617[23]
  return i2616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i2618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i2619 = data
  i2618.color = new pc.Color(i2619[0], i2619[1], i2619[2], i2619[3])
  request.r(i2619[4], i2619[5], 0, i2618, 'sprite')
  i2618.flipX = !!i2619[6]
  i2618.flipY = !!i2619[7]
  i2618.drawMode = i2619[8]
  i2618.size = new pc.Vec2( i2619[9], i2619[10] )
  i2618.tileMode = i2619[11]
  i2618.adaptiveModeThreshold = i2619[12]
  i2618.maskInteraction = i2619[13]
  i2618.spriteSortPoint = i2619[14]
  i2618.enabled = !!i2619[15]
  request.r(i2619[16], i2619[17], 0, i2618, 'sharedMaterial')
  var i2621 = i2619[18]
  var i2620 = []
  for(var i = 0; i < i2621.length; i += 2) {
  request.r(i2621[i + 0], i2621[i + 1], 2, i2620, '')
  }
  i2618.sharedMaterials = i2620
  i2618.receiveShadows = !!i2619[19]
  i2618.shadowCastingMode = i2619[20]
  i2618.sortingLayerID = i2619[21]
  i2618.sortingOrder = i2619[22]
  i2618.lightmapIndex = i2619[23]
  i2618.lightmapSceneIndex = i2619[24]
  i2618.lightmapScaleOffset = new pc.Vec4( i2619[25], i2619[26], i2619[27], i2619[28] )
  i2618.lightProbeUsage = i2619[29]
  i2618.reflectionProbeUsage = i2619[30]
  return i2618
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i2622 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i2623 = data
  request.r(i2623[0], i2623[1], 0, i2622, 'm_Texture')
  i2622.m_UVRect = UnityEngine.Rect.MinMaxRect(i2623[2], i2623[3], i2623[4], i2623[5])
  request.r(i2623[6], i2623[7], 0, i2622, 'm_Material')
  i2622.m_Maskable = !!i2623[8]
  i2622.m_Color = new pc.Color(i2623[9], i2623[10], i2623[11], i2623[12])
  i2622.m_RaycastTarget = !!i2623[13]
  i2622.m_RaycastPadding = new pc.Vec4( i2623[14], i2623[15], i2623[16], i2623[17] )
  return i2622
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i2624 = root || request.c( 'UnityEngine.UI.Image' )
  var i2625 = data
  request.r(i2625[0], i2625[1], 0, i2624, 'm_Sprite')
  i2624.m_Type = i2625[2]
  i2624.m_PreserveAspect = !!i2625[3]
  i2624.m_FillCenter = !!i2625[4]
  i2624.m_FillMethod = i2625[5]
  i2624.m_FillAmount = i2625[6]
  i2624.m_FillClockwise = !!i2625[7]
  i2624.m_FillOrigin = i2625[8]
  i2624.m_UseSpriteMesh = !!i2625[9]
  i2624.m_PixelsPerUnitMultiplier = i2625[10]
  request.r(i2625[11], i2625[12], 0, i2624, 'm_Material')
  i2624.m_Maskable = !!i2625[13]
  i2624.m_Color = new pc.Color(i2625[14], i2625[15], i2625[16], i2625[17])
  i2624.m_RaycastTarget = !!i2625[18]
  i2624.m_RaycastPadding = new pc.Vec4( i2625[19], i2625[20], i2625[21], i2625[22] )
  return i2624
}

Deserializers["V01GameplayPointer"] = function (request, data, root) {
  var i2626 = root || request.c( 'V01GameplayPointer' )
  var i2627 = data
  request.r(i2627[0], i2627[1], 0, i2626, 'game')
  request.r(i2627[2], i2627[3], 0, i2626, 'pad')
  request.r(i2627[4], i2627[5], 0, i2626, 'thumb')
  i2626.jump = !!i2627[6]
  return i2626
}

Deserializers["UnityEngine.UI.Shadow"] = function (request, data, root) {
  var i2628 = root || request.c( 'UnityEngine.UI.Shadow' )
  var i2629 = data
  i2628.m_EffectColor = new pc.Color(i2629[0], i2629[1], i2629[2], i2629[3])
  i2628.m_EffectDistance = new pc.Vec2( i2629[4], i2629[5] )
  i2628.m_UseGraphicAlpha = !!i2629[6]
  return i2628
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i2630 = root || request.c( 'UnityEngine.UI.Button' )
  var i2631 = data
  i2630.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i2631[0], i2630.m_OnClick)
  i2630.m_Navigation = request.d('UnityEngine.UI.Navigation', i2631[1], i2630.m_Navigation)
  i2630.m_Transition = i2631[2]
  i2630.m_Colors = request.d('UnityEngine.UI.ColorBlock', i2631[3], i2630.m_Colors)
  i2630.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i2631[4], i2630.m_SpriteState)
  i2630.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i2631[5], i2630.m_AnimationTriggers)
  i2630.m_Interactable = !!i2631[6]
  request.r(i2631[7], i2631[8], 0, i2630, 'm_TargetGraphic')
  return i2630
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i2632 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i2633 = data
  i2632.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i2633[0], i2632.m_PersistentCalls)
  return i2632
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i2634 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i2635 = data
  var i2637 = i2635[0]
  var i2636 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i2637.length; i += 1) {
    i2636.add(request.d('UnityEngine.Events.PersistentCall', i2637[i + 0]));
  }
  i2634.m_Calls = i2636
  return i2634
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i2640 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i2641 = data
  request.r(i2641[0], i2641[1], 0, i2640, 'm_Target')
  i2640.m_TargetAssemblyTypeName = i2641[2]
  i2640.m_MethodName = i2641[3]
  i2640.m_Mode = i2641[4]
  i2640.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i2641[5], i2640.m_Arguments)
  i2640.m_CallState = i2641[6]
  return i2640
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i2642 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i2643 = data
  i2642.m_Mode = i2643[0]
  i2642.m_WrapAround = !!i2643[1]
  request.r(i2643[2], i2643[3], 0, i2642, 'm_SelectOnUp')
  request.r(i2643[4], i2643[5], 0, i2642, 'm_SelectOnDown')
  request.r(i2643[6], i2643[7], 0, i2642, 'm_SelectOnLeft')
  request.r(i2643[8], i2643[9], 0, i2642, 'm_SelectOnRight')
  return i2642
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i2644 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i2645 = data
  i2644.m_NormalColor = new pc.Color(i2645[0], i2645[1], i2645[2], i2645[3])
  i2644.m_HighlightedColor = new pc.Color(i2645[4], i2645[5], i2645[6], i2645[7])
  i2644.m_PressedColor = new pc.Color(i2645[8], i2645[9], i2645[10], i2645[11])
  i2644.m_SelectedColor = new pc.Color(i2645[12], i2645[13], i2645[14], i2645[15])
  i2644.m_DisabledColor = new pc.Color(i2645[16], i2645[17], i2645[18], i2645[19])
  i2644.m_ColorMultiplier = i2645[20]
  i2644.m_FadeDuration = i2645[21]
  return i2644
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i2646 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i2647 = data
  request.r(i2647[0], i2647[1], 0, i2646, 'm_HighlightedSprite')
  request.r(i2647[2], i2647[3], 0, i2646, 'm_PressedSprite')
  request.r(i2647[4], i2647[5], 0, i2646, 'm_SelectedSprite')
  request.r(i2647[6], i2647[7], 0, i2646, 'm_DisabledSprite')
  return i2646
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i2648 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i2649 = data
  i2648.m_NormalTrigger = i2649[0]
  i2648.m_HighlightedTrigger = i2649[1]
  i2648.m_PressedTrigger = i2649[2]
  i2648.m_SelectedTrigger = i2649[3]
  i2648.m_DisabledTrigger = i2649[4]
  return i2648
}

Deserializers["V01HuntUIEffect"] = function (request, data, root) {
  var i2650 = root || request.c( 'V01HuntUIEffect' )
  var i2651 = data
  request.r(i2651[0], i2651[1], 0, i2650, 'hud')
  request.r(i2651[2], i2651[3], 0, i2650, 'button')
  i2650.baseScale = new pc.Vec3( i2651[4], i2651[5], i2651[6] )
  return i2650
}

Deserializers["V01CardPopup"] = function (request, data, root) {
  var i2652 = root || request.c( 'V01CardPopup' )
  var i2653 = data
  request.r(i2653[0], i2653[1], 0, i2652, 'effect')
  request.r(i2653[2], i2653[3], 0, i2652, 'title')
  var i2655 = i2653[4]
  var i2654 = []
  for(var i = 0; i < i2655.length; i += 1) {
    i2654.push( request.d('V01CardPopup+Card', i2655[i + 0]) );
  }
  i2652.cards = i2654
  i2652.portraitSize = new pc.Vec2( i2653[5], i2653[6] )
  i2652.landscapeSize = new pc.Vec2( i2653[7], i2653[8] )
  i2652.portraitStep = new pc.Vec2( i2653[9], i2653[10] )
  i2652.landscapeStep = i2653[11]
  i2652.titleHeight = i2653[12]
  i2652.tallScale = i2653[13]
  i2652.expensive = new pc.Color(i2653[14], i2653[15], i2653[16], i2653[17])
  return i2652
}

Deserializers["V01CardPopup+Card"] = function (request, data, root) {
  var i2658 = root || request.c( 'V01CardPopup+Card' )
  var i2659 = data
  request.r(i2659[0], i2659[1], 0, i2658, 'root')
  request.r(i2659[2], i2659[3], 0, i2658, 'button')
  request.r(i2659[4], i2659[5], 0, i2658, 'icon')
  request.r(i2659[6], i2659[7], 0, i2658, 'flash')
  request.r(i2659[8], i2659[9], 0, i2658, 'title')
  request.r(i2659[10], i2659[11], 0, i2658, 'coin')
  request.r(i2659[12], i2659[13], 0, i2658, 'speed')
  request.r(i2659[14], i2659[15], 0, i2658, 'price')
  return i2658
}

Deserializers["V01QuestIntro"] = function (request, data, root) {
  var i2660 = root || request.c( 'V01QuestIntro' )
  var i2661 = data
  request.r(i2661[0], i2661[1], 0, i2660, 'shade')
  request.r(i2661[2], i2661[3], 0, i2660, 'button')
  request.r(i2661[4], i2661[5], 0, i2660, 'title')
  request.r(i2661[6], i2661[7], 0, i2660, 'tap')
  i2660.padding = i2661[8]
  return i2660
}

Deserializers["V01Confetti"] = function (request, data, root) {
  var i2662 = root || request.c( 'V01Confetti' )
  var i2663 = data
  var i2665 = i2663[0]
  var i2664 = []
  for(var i = 0; i < i2665.length; i += 4) {
    i2664.push( new pc.Color(i2665[i + 0], i2665[i + 1], i2665[i + 2], i2665[i + 3]) );
  }
  i2662.colors = i2664
  i2662.piecesPerShot = i2663[1]
  return i2662
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i2668 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i2669 = data
  i2668.center = new pc.Vec3( i2669[0], i2669[1], i2669[2] )
  i2668.radius = i2669[3]
  i2668.height = i2669[4]
  i2668.direction = i2669[5]
  i2668.enabled = !!i2669[6]
  i2668.isTrigger = !!i2669[7]
  request.r(i2669[8], i2669[9], 0, i2668, 'material')
  return i2668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i2670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i2671 = data
  i2670.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i2671[0], i2670.main)
  i2670.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i2671[1], i2670.colorBySpeed)
  i2670.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i2671[2], i2670.colorOverLifetime)
  i2670.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i2671[3], i2670.emission)
  i2670.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i2671[4], i2670.rotationBySpeed)
  i2670.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i2671[5], i2670.rotationOverLifetime)
  i2670.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i2671[6], i2670.shape)
  i2670.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i2671[7], i2670.sizeBySpeed)
  i2670.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i2671[8], i2670.sizeOverLifetime)
  i2670.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i2671[9], i2670.textureSheetAnimation)
  i2670.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i2671[10], i2670.velocityOverLifetime)
  i2670.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i2671[11], i2670.noise)
  i2670.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i2671[12], i2670.inheritVelocity)
  i2670.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i2671[13], i2670.forceOverLifetime)
  i2670.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i2671[14], i2670.limitVelocityOverLifetime)
  i2670.useAutoRandomSeed = !!i2671[15]
  i2670.randomSeed = i2671[16]
  return i2670
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i2672 = root || new pc.ParticleSystemMain()
  var i2673 = data
  i2672.duration = i2673[0]
  i2672.loop = !!i2673[1]
  i2672.prewarm = !!i2673[2]
  i2672.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[3], i2672.startDelay)
  i2672.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[4], i2672.startLifetime)
  i2672.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[5], i2672.startSpeed)
  i2672.startSize3D = !!i2673[6]
  i2672.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[7], i2672.startSizeX)
  i2672.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[8], i2672.startSizeY)
  i2672.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[9], i2672.startSizeZ)
  i2672.startRotation3D = !!i2673[10]
  i2672.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[11], i2672.startRotationX)
  i2672.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[12], i2672.startRotationY)
  i2672.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[13], i2672.startRotationZ)
  i2672.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2673[14], i2672.startColor)
  i2672.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2673[15], i2672.gravityModifier)
  i2672.simulationSpace = i2673[16]
  request.r(i2673[17], i2673[18], 0, i2672, 'customSimulationSpace')
  i2672.simulationSpeed = i2673[19]
  i2672.useUnscaledTime = !!i2673[20]
  i2672.scalingMode = i2673[21]
  i2672.playOnAwake = !!i2673[22]
  i2672.maxParticles = i2673[23]
  i2672.emitterVelocityMode = i2673[24]
  i2672.stopAction = i2673[25]
  return i2672
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i2674 = root || new pc.MinMaxCurve()
  var i2675 = data
  i2674.mode = i2675[0]
  i2674.curveMin = new pc.AnimationCurve( { keys_flow: i2675[1] } )
  i2674.curveMax = new pc.AnimationCurve( { keys_flow: i2675[2] } )
  i2674.curveMultiplier = i2675[3]
  i2674.constantMin = i2675[4]
  i2674.constantMax = i2675[5]
  return i2674
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i2676 = root || new pc.MinMaxGradient()
  var i2677 = data
  i2676.mode = i2677[0]
  i2676.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2677[1], i2676.gradientMin)
  i2676.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i2677[2], i2676.gradientMax)
  i2676.colorMin = new pc.Color(i2677[3], i2677[4], i2677[5], i2677[6])
  i2676.colorMax = new pc.Color(i2677[7], i2677[8], i2677[9], i2677[10])
  return i2676
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i2678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i2679 = data
  i2678.mode = i2679[0]
  var i2681 = i2679[1]
  var i2680 = []
  for(var i = 0; i < i2681.length; i += 1) {
    i2680.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i2681[i + 0]) );
  }
  i2678.colorKeys = i2680
  var i2683 = i2679[2]
  var i2682 = []
  for(var i = 0; i < i2683.length; i += 1) {
    i2682.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i2683[i + 0]) );
  }
  i2678.alphaKeys = i2682
  return i2678
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i2684 = root || new pc.ParticleSystemColorBySpeed()
  var i2685 = data
  i2684.enabled = !!i2685[0]
  i2684.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2685[1], i2684.color)
  i2684.range = new pc.Vec2( i2685[2], i2685[3] )
  return i2684
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i2688 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i2689 = data
  i2688.color = new pc.Color(i2689[0], i2689[1], i2689[2], i2689[3])
  i2688.time = i2689[4]
  return i2688
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i2692 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i2693 = data
  i2692.alpha = i2693[0]
  i2692.time = i2693[1]
  return i2692
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i2694 = root || new pc.ParticleSystemColorOverLifetime()
  var i2695 = data
  i2694.enabled = !!i2695[0]
  i2694.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i2695[1], i2694.color)
  return i2694
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i2696 = root || new pc.ParticleSystemEmitter()
  var i2697 = data
  i2696.enabled = !!i2697[0]
  i2696.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2697[1], i2696.rateOverTime)
  i2696.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2697[2], i2696.rateOverDistance)
  var i2699 = i2697[3]
  var i2698 = []
  for(var i = 0; i < i2699.length; i += 1) {
    i2698.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i2699[i + 0]) );
  }
  i2696.bursts = i2698
  return i2696
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i2702 = root || new pc.ParticleSystemBurst()
  var i2703 = data
  i2702.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2703[0], i2702.count)
  i2702.cycleCount = i2703[1]
  i2702.minCount = i2703[2]
  i2702.maxCount = i2703[3]
  i2702.repeatInterval = i2703[4]
  i2702.time = i2703[5]
  return i2702
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i2704 = root || new pc.ParticleSystemRotationBySpeed()
  var i2705 = data
  i2704.enabled = !!i2705[0]
  i2704.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2705[1], i2704.x)
  i2704.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2705[2], i2704.y)
  i2704.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2705[3], i2704.z)
  i2704.separateAxes = !!i2705[4]
  i2704.range = new pc.Vec2( i2705[5], i2705[6] )
  return i2704
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i2706 = root || new pc.ParticleSystemRotationOverLifetime()
  var i2707 = data
  i2706.enabled = !!i2707[0]
  i2706.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2707[1], i2706.x)
  i2706.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2707[2], i2706.y)
  i2706.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2707[3], i2706.z)
  i2706.separateAxes = !!i2707[4]
  return i2706
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i2708 = root || new pc.ParticleSystemShape()
  var i2709 = data
  i2708.enabled = !!i2709[0]
  i2708.shapeType = i2709[1]
  i2708.randomDirectionAmount = i2709[2]
  i2708.sphericalDirectionAmount = i2709[3]
  i2708.randomPositionAmount = i2709[4]
  i2708.alignToDirection = !!i2709[5]
  i2708.radius = i2709[6]
  i2708.radiusMode = i2709[7]
  i2708.radiusSpread = i2709[8]
  i2708.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2709[9], i2708.radiusSpeed)
  i2708.radiusThickness = i2709[10]
  i2708.angle = i2709[11]
  i2708.length = i2709[12]
  i2708.boxThickness = new pc.Vec3( i2709[13], i2709[14], i2709[15] )
  i2708.meshShapeType = i2709[16]
  request.r(i2709[17], i2709[18], 0, i2708, 'mesh')
  request.r(i2709[19], i2709[20], 0, i2708, 'meshRenderer')
  request.r(i2709[21], i2709[22], 0, i2708, 'skinnedMeshRenderer')
  i2708.useMeshMaterialIndex = !!i2709[23]
  i2708.meshMaterialIndex = i2709[24]
  i2708.useMeshColors = !!i2709[25]
  i2708.normalOffset = i2709[26]
  i2708.arc = i2709[27]
  i2708.arcMode = i2709[28]
  i2708.arcSpread = i2709[29]
  i2708.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2709[30], i2708.arcSpeed)
  i2708.donutRadius = i2709[31]
  i2708.position = new pc.Vec3( i2709[32], i2709[33], i2709[34] )
  i2708.rotation = new pc.Vec3( i2709[35], i2709[36], i2709[37] )
  i2708.scale = new pc.Vec3( i2709[38], i2709[39], i2709[40] )
  return i2708
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i2710 = root || new pc.ParticleSystemSizeBySpeed()
  var i2711 = data
  i2710.enabled = !!i2711[0]
  i2710.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2711[1], i2710.x)
  i2710.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2711[2], i2710.y)
  i2710.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2711[3], i2710.z)
  i2710.separateAxes = !!i2711[4]
  i2710.range = new pc.Vec2( i2711[5], i2711[6] )
  return i2710
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i2712 = root || new pc.ParticleSystemSizeOverLifetime()
  var i2713 = data
  i2712.enabled = !!i2713[0]
  i2712.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2713[1], i2712.x)
  i2712.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2713[2], i2712.y)
  i2712.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2713[3], i2712.z)
  i2712.separateAxes = !!i2713[4]
  return i2712
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i2714 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i2715 = data
  i2714.enabled = !!i2715[0]
  i2714.mode = i2715[1]
  i2714.animation = i2715[2]
  i2714.numTilesX = i2715[3]
  i2714.numTilesY = i2715[4]
  i2714.useRandomRow = !!i2715[5]
  i2714.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2715[6], i2714.frameOverTime)
  i2714.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2715[7], i2714.startFrame)
  i2714.cycleCount = i2715[8]
  i2714.rowIndex = i2715[9]
  i2714.flipU = i2715[10]
  i2714.flipV = i2715[11]
  i2714.spriteCount = i2715[12]
  var i2717 = i2715[13]
  var i2716 = []
  for(var i = 0; i < i2717.length; i += 2) {
  request.r(i2717[i + 0], i2717[i + 1], 2, i2716, '')
  }
  i2714.sprites = i2716
  return i2714
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i2720 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i2721 = data
  i2720.enabled = !!i2721[0]
  i2720.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[1], i2720.x)
  i2720.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[2], i2720.y)
  i2720.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[3], i2720.z)
  i2720.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[4], i2720.radial)
  i2720.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[5], i2720.speedModifier)
  i2720.space = i2721[6]
  i2720.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[7], i2720.orbitalX)
  i2720.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[8], i2720.orbitalY)
  i2720.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[9], i2720.orbitalZ)
  i2720.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[10], i2720.orbitalOffsetX)
  i2720.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[11], i2720.orbitalOffsetY)
  i2720.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2721[12], i2720.orbitalOffsetZ)
  return i2720
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i2722 = root || new pc.ParticleSystemNoise()
  var i2723 = data
  i2722.enabled = !!i2723[0]
  i2722.separateAxes = !!i2723[1]
  i2722.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[2], i2722.strengthX)
  i2722.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[3], i2722.strengthY)
  i2722.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[4], i2722.strengthZ)
  i2722.frequency = i2723[5]
  i2722.damping = !!i2723[6]
  i2722.octaveCount = i2723[7]
  i2722.octaveMultiplier = i2723[8]
  i2722.octaveScale = i2723[9]
  i2722.quality = i2723[10]
  i2722.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[11], i2722.scrollSpeed)
  i2722.scrollSpeedMultiplier = i2723[12]
  i2722.remapEnabled = !!i2723[13]
  i2722.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[14], i2722.remapX)
  i2722.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[15], i2722.remapY)
  i2722.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[16], i2722.remapZ)
  i2722.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[17], i2722.positionAmount)
  i2722.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[18], i2722.rotationAmount)
  i2722.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2723[19], i2722.sizeAmount)
  return i2722
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i2724 = root || new pc.ParticleSystemInheritVelocity()
  var i2725 = data
  i2724.enabled = !!i2725[0]
  i2724.mode = i2725[1]
  i2724.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2725[2], i2724.curve)
  return i2724
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i2726 = root || new pc.ParticleSystemForceOverLifetime()
  var i2727 = data
  i2726.enabled = !!i2727[0]
  i2726.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2727[1], i2726.x)
  i2726.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2727[2], i2726.y)
  i2726.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2727[3], i2726.z)
  i2726.space = i2727[4]
  i2726.randomized = !!i2727[5]
  return i2726
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i2728 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i2729 = data
  i2728.enabled = !!i2729[0]
  i2728.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2729[1], i2728.limit)
  i2728.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2729[2], i2728.limitX)
  i2728.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2729[3], i2728.limitY)
  i2728.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2729[4], i2728.limitZ)
  i2728.dampen = i2729[5]
  i2728.separateAxes = !!i2729[6]
  i2728.space = i2729[7]
  i2728.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i2729[8], i2728.drag)
  i2728.multiplyDragByParticleSize = !!i2729[9]
  i2728.multiplyDragByParticleVelocity = !!i2729[10]
  return i2728
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i2730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i2731 = data
  request.r(i2731[0], i2731[1], 0, i2730, 'mesh')
  i2730.meshCount = i2731[2]
  i2730.activeVertexStreamsCount = i2731[3]
  i2730.alignment = i2731[4]
  i2730.renderMode = i2731[5]
  i2730.sortMode = i2731[6]
  i2730.lengthScale = i2731[7]
  i2730.velocityScale = i2731[8]
  i2730.cameraVelocityScale = i2731[9]
  i2730.normalDirection = i2731[10]
  i2730.sortingFudge = i2731[11]
  i2730.minParticleSize = i2731[12]
  i2730.maxParticleSize = i2731[13]
  i2730.pivot = new pc.Vec3( i2731[14], i2731[15], i2731[16] )
  request.r(i2731[17], i2731[18], 0, i2730, 'trailMaterial')
  i2730.applyActiveColorSpace = !!i2731[19]
  i2730.enabled = !!i2731[20]
  request.r(i2731[21], i2731[22], 0, i2730, 'sharedMaterial')
  var i2733 = i2731[23]
  var i2732 = []
  for(var i = 0; i < i2733.length; i += 2) {
  request.r(i2733[i + 0], i2733[i + 1], 2, i2732, '')
  }
  i2730.sharedMaterials = i2732
  i2730.receiveShadows = !!i2731[24]
  i2730.shadowCastingMode = i2731[25]
  i2730.sortingLayerID = i2731[26]
  i2730.sortingOrder = i2731[27]
  i2730.lightmapIndex = i2731[28]
  i2730.lightmapSceneIndex = i2731[29]
  i2730.lightmapScaleOffset = new pc.Vec4( i2731[30], i2731[31], i2731[32], i2731[33] )
  i2730.lightProbeUsage = i2731[34]
  i2730.reflectionProbeUsage = i2731[35]
  return i2730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i2734 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i2735 = data
  i2734.aspect = i2735[0]
  i2734.orthographic = !!i2735[1]
  i2734.orthographicSize = i2735[2]
  i2734.backgroundColor = new pc.Color(i2735[3], i2735[4], i2735[5], i2735[6])
  i2734.nearClipPlane = i2735[7]
  i2734.farClipPlane = i2735[8]
  i2734.fieldOfView = i2735[9]
  i2734.depth = i2735[10]
  i2734.clearFlags = i2735[11]
  i2734.cullingMask = i2735[12]
  i2734.rect = i2735[13]
  request.r(i2735[14], i2735[15], 0, i2734, 'targetTexture')
  i2734.usePhysicalProperties = !!i2735[16]
  i2734.focalLength = i2735[17]
  i2734.sensorSize = new pc.Vec2( i2735[18], i2735[19] )
  i2734.lensShift = new pc.Vec2( i2735[20], i2735[21] )
  i2734.gateFit = i2735[22]
  i2734.commandBufferCount = i2735[23]
  i2734.cameraType = i2735[24]
  i2734.enabled = !!i2735[25]
  return i2734
}

Deserializers["UnityEngine.UI.GridLayoutGroup"] = function (request, data, root) {
  var i2736 = root || request.c( 'UnityEngine.UI.GridLayoutGroup' )
  var i2737 = data
  i2736.m_StartCorner = i2737[0]
  i2736.m_StartAxis = i2737[1]
  i2736.m_CellSize = new pc.Vec2( i2737[2], i2737[3] )
  i2736.m_Spacing = new pc.Vec2( i2737[4], i2737[5] )
  i2736.m_Constraint = i2737[6]
  i2736.m_ConstraintCount = i2737[7]
  i2736.m_Padding = UnityEngine.RectOffset.FromPaddings(i2737[8], i2737[9], i2737[10], i2737[11])
  i2736.m_ChildAlignment = i2737[12]
  return i2736
}

Deserializers["V01GameController"] = function (request, data, root) {
  var i2738 = root || request.c( 'V01GameController' )
  var i2739 = data
  request.r(i2739[0], i2739[1], 0, i2738, 'player')
  request.r(i2739[2], i2739[3], 0, i2738, 'cameraRig')
  request.r(i2739[4], i2739[5], 0, i2738, 'human')
  request.r(i2739[6], i2739[7], 0, i2738, 'follow')
  request.r(i2739[8], i2739[9], 0, i2738, 'nickname')
  request.r(i2739[10], i2739[11], 0, i2738, 'stick')
  request.r(i2739[12], i2739[13], 0, i2738, 'hud')
  request.r(i2739[14], i2739[15], 0, i2738, 'world')
  request.r(i2739[16], i2739[17], 0, i2738, 'store')
  var i2741 = i2739[18]
  var i2740 = []
  for(var i = 0; i < i2741.length; i += 2) {
  request.r(i2741[i + 0], i2741[i + 1], 2, i2740, '')
  }
  i2738.pads = i2740
  var i2743 = i2739[19]
  var i2742 = []
  for(var i = 0; i < i2743.length; i += 2) {
  request.r(i2743[i + 0], i2743[i + 1], 2, i2742, '')
  }
  i2738.gates = i2742
  i2738.costs = i2739[20]
  var i2745 = i2739[21]
  var i2744 = []
  for(var i = 0; i < i2745.length; i += 1) {
    i2744.push( i2745[i + 0] );
  }
  i2738.zones = i2744
  request.r(i2739[22], i2739[23], 0, i2738, 'sound')
  request.r(i2739[24], i2739[25], 0, i2738, 'steps')
  request.r(i2739[26], i2739[27], 0, i2738, 'pickup')
  request.r(i2739[28], i2739[29], 0, i2738, 'morph')
  request.r(i2739[30], i2739[31], 0, i2738, 'jump')
  request.r(i2739[32], i2739[33], 0, i2738, 'home')
  request.r(i2739[34], i2739[35], 0, i2738, 'open')
  request.r(i2739[36], i2739[37], 0, i2738, 'death')
  request.r(i2739[38], i2739[39], 0, i2738, 'rebirth')
  request.r(i2739[40], i2739[41], 0, i2738, 'win')
  request.r(i2739[42], i2739[43], 0, i2738, 'fail')
  request.r(i2739[44], i2739[45], 0, i2738, 'dust')
  request.r(i2739[46], i2739[47], 0, i2738, 'song')
  request.r(i2739[48], i2739[49], 0, i2738, 'poof')
  request.r(i2739[50], i2739[51], 0, i2738, 'morphDust')
  request.r(i2739[52], i2739[53], 0, i2738, 'checkpointSmoke')
  request.r(i2739[54], i2739[55], 0, i2738, 'guide')
  var i2747 = i2739[56]
  var i2746 = []
  for(var i = 0; i < i2747.length; i += 1) {
    i2746.push( !!i2747[i + 0] );
  }
  i2738.owned = i2746
  i2738.singing = !!i2739[57]
  i2738.muteOthers = !!i2739[58]
  i2738.muted = !!i2739[59]
  request.r(i2739[60], i2739[61], 0, i2738, 'luna')
  request.r(i2739[62], i2739[63], 0, i2738, 'downloadPad')
  request.r(i2739[64], i2739[65], 0, i2738, 'parkourDownloadPad')
  request.r(i2739[66], i2739[67], 0, i2738, 'playerName')
  request.r(i2739[68], i2739[69], 0, i2738, 'shopWall')
  request.r(i2739[70], i2739[71], 0, i2738, 'westWall')
  request.r(i2739[72], i2739[73], 0, i2738, 'eastWall')
  request.r(i2739[74], i2739[75], 0, i2738, 'northWall')
  request.r(i2739[76], i2739[77], 0, i2738, 'zoneWall')
  i2738.groundHeight = i2739[78]
  request.r(i2739[79], i2739[80], 0, i2738, 'pickupSource')
  request.r(i2739[81], i2739[82], 0, i2738, 'jumpSource')
  request.r(i2739[83], i2739[84], 0, i2738, 'eventSource')
  var i2749 = i2739[85]
  var i2748 = []
  for(var i = 0; i < i2749.length; i += 2) {
  request.r(i2749[i + 0], i2749[i + 1], 2, i2748, '')
  }
  i2738.deathPoints = i2748
  request.r(i2739[86], i2739[87], 0, i2738, 'worldCamera')
  request.r(i2739[88], i2739[89], 0, i2738, 'deathDisplayCamera')
  request.r(i2739[90], i2739[91], 0, i2738, 'deathView')
  request.r(i2739[92], i2739[93], 0, i2738, 'leftArm')
  request.r(i2739[94], i2739[95], 0, i2738, 'rightArm')
  request.r(i2739[96], i2739[97], 0, i2738, 'leftForearm')
  request.r(i2739[98], i2739[99], 0, i2738, 'rightForearm')
  return i2738
}

Deserializers["V01HuntHUD"] = function (request, data, root) {
  var i2752 = root || request.c( 'V01HuntHUD' )
  var i2753 = data
  request.r(i2753[0], i2753[1], 0, i2752, 'wallet')
  request.r(i2753[2], i2753[3], 0, i2752, 'message')
  request.r(i2753[4], i2753[5], 0, i2752, 'spinTime')
  request.r(i2753[6], i2753[7], 0, i2752, 'progress')
  var i2755 = i2753[8]
  var i2754 = []
  for(var i = 0; i < i2755.length; i += 2) {
  request.r(i2755[i + 0], i2755[i + 1], 2, i2754, '')
  }
  i2752.icons = i2754
  var i2757 = i2753[9]
  var i2756 = []
  for(var i = 0; i < i2757.length; i += 2) {
  request.r(i2757[i + 0], i2757[i + 1], 2, i2756, '')
  }
  i2752.red = i2756
  var i2759 = i2753[10]
  var i2758 = []
  for(var i = 0; i < i2759.length; i += 2) {
  request.r(i2759[i + 0], i2759[i + 1], 2, i2758, '')
  }
  i2752.gray = i2758
  var i2761 = i2753[11]
  var i2760 = []
  for(var i = 0; i < i2761.length; i += 2) {
  request.r(i2761[i + 0], i2761[i + 1], 2, i2760, '')
  }
  i2752.yellow = i2760
  var i2763 = i2753[12]
  var i2762 = []
  for(var i = 0; i < i2763.length; i += 2) {
  request.r(i2763[i + 0], i2763[i + 1], 2, i2762, '')
  }
  i2752.prices = i2762
  request.r(i2753[13], i2753[14], 0, i2752, 'wheelWindow')
  request.r(i2753[15], i2753[16], 0, i2752, 'spinReady')
  request.r(i2753[17], i2753[18], 0, i2752, 'home')
  request.r(i2753[19], i2753[20], 0, i2752, 'reset')
  request.r(i2753[21], i2753[22], 0, i2752, 'spin')
  request.r(i2753[23], i2753[24], 0, i2752, 'closeSpin')
  request.r(i2753[25], i2753[26], 0, i2752, 'music')
  request.r(i2753[27], i2753[28], 0, i2752, 'others')
  request.r(i2753[29], i2753[30], 0, i2752, 'mute')
  var i2765 = i2753[31]
  var i2764 = []
  for(var i = 0; i < i2765.length; i += 2) {
  request.r(i2765[i + 0], i2765[i + 1], 2, i2764, '')
  }
  i2752.offIcons = i2764
  var i2767 = i2753[32]
  var i2766 = []
  for(var i = 0; i < i2767.length; i += 2) {
  request.r(i2767[i + 0], i2767[i + 1], 2, i2766, '')
  }
  i2752.onIcons = i2766
  request.r(i2753[33], i2753[34], 0, i2752, 'reward')
  request.r(i2753[35], i2753[36], 0, i2752, 'popupSound')
  request.r(i2753[37], i2753[38], 0, i2752, 'closeSound')
  request.r(i2753[39], i2753[40], 0, i2752, 'spinnerIcon')
  request.r(i2753[41], i2753[42], 0, i2752, 'musicHint')
  request.r(i2753[43], i2753[44], 0, i2752, 'shortage')
  request.r(i2753[45], i2753[46], 0, i2752, 'layout')
  var i2769 = i2753[47]
  var i2768 = []
  for(var i = 0; i < i2769.length; i += 2) {
    i2768.push( new pc.Vec2( i2769[i + 0], i2769[i + 1] ) );
  }
  i2752.openFrames = i2768
  var i2771 = i2753[48]
  var i2770 = []
  for(var i = 0; i < i2771.length; i += 2) {
    i2770.push( new pc.Vec2( i2771[i + 0], i2771[i + 1] ) );
  }
  i2752.closeFrames = i2770
  var i2773 = i2753[49]
  var i2772 = []
  for(var i = 0; i < i2773.length; i += 2) {
    i2772.push( new pc.Vec2( i2773[i + 0], i2773[i + 1] ) );
  }
  i2752.pressFrames = i2772
  var i2775 = i2753[50]
  var i2774 = []
  for(var i = 0; i < i2775.length; i += 1) {
    i2774.push( request.d('V01HuntHUD+CrystalPopup', i2775[i + 0]) );
  }
  i2752.pickups = i2774
  request.r(i2753[51], i2753[52], 0, i2752, 'lossPanel')
  request.r(i2753[53], i2753[54], 0, i2752, 'winPanel')
  request.r(i2753[55], i2753[56], 0, i2752, 'cardPopup')
  request.r(i2753[57], i2753[58], 0, i2752, 'quest')
  request.r(i2753[59], i2753[60], 0, i2752, 'confetti')
  request.r(i2753[61], i2753[62], 0, i2752, 'hand')
  request.r(i2753[63], i2753[64], 0, i2752, 'wallOffer')
  request.r(i2753[65], i2753[66], 0, i2752, 'canvasRect')
  request.r(i2753[67], i2753[68], 0, i2752, 'tutorialCaption')
  request.r(i2753[69], i2753[70], 0, i2752, 'instruction')
  request.r(i2753[71], i2753[72], 0, i2752, 'view')
  request.r(i2753[73], i2753[74], 0, i2752, 'joystick')
  var i2777 = i2753[75]
  var i2776 = []
  for(var i = 0; i < i2777.length; i += 1) {
    i2776.push( i2777[i + 0] );
  }
  i2752.hints = i2776
  i2752.crystalRange = i2753[76]
  return i2752
}

Deserializers["V01HuntHUD+CrystalPopup"] = function (request, data, root) {
  var i2786 = root || request.c( 'V01HuntHUD+CrystalPopup' )
  var i2787 = data
  request.r(i2787[0], i2787[1], 0, i2786, 'label')
  request.r(i2787[2], i2787[3], 0, i2786, 'icon')
  return i2786
}

Deserializers["V01HuntWorld"] = function (request, data, root) {
  var i2788 = root || request.c( 'V01HuntWorld' )
  var i2789 = data
  var i2791 = i2789[0]
  var i2790 = []
  for(var i = 0; i < i2791.length; i += 1) {
    i2790.push( request.d('V01HuntWorld+Zone', i2791[i + 0]) );
  }
  i2788.zones = i2790
  var i2793 = i2789[1]
  var i2792 = []
  for(var i = 0; i < i2793.length; i += 1) {
    i2792.push( request.d('V01HuntWorld+Bot', i2793[i + 0]) );
  }
  i2788.bots = i2792
  var i2795 = i2789[2]
  var i2794 = []
  for(var i = 0; i < i2795.length; i += 2) {
  request.r(i2795[i + 0], i2795[i + 1], 2, i2794, '')
  }
  i2788.signs = i2794
  var i2797 = i2789[3]
  var i2796 = []
  for(var i = 0; i < i2797.length; i += 2) {
  request.r(i2797[i + 0], i2797[i + 1], 2, i2796, '')
  }
  i2788.stage = i2796
  var i2799 = i2789[4]
  var i2798 = []
  for(var i = 0; i < i2799.length; i += 2) {
  request.r(i2799[i + 0], i2799[i + 1], 2, i2798, '')
  }
  i2788.lava = i2798
  request.r(i2789[5], i2789[6], 0, i2788, 'finish')
  request.r(i2789[7], i2789[8], 0, i2788, 'course')
  request.r(i2789[9], i2789[10], 0, i2788, 'speed')
  request.r(i2789[11], i2789[12], 0, i2788, 'bonus')
  request.r(i2789[13], i2789[14], 0, i2788, 'checkpoint')
  request.r(i2789[15], i2789[16], 0, i2788, 'wall')
  request.r(i2789[17], i2789[18], 0, i2788, 'warning')
  var i2801 = i2789[19]
  var i2800 = []
  for(var i = 0; i < i2801.length; i += 2) {
  request.r(i2801[i + 0], i2801[i + 1], 2, i2800, '')
  }
  i2788.monsterMusic = i2800
  i2788.inParkour = !!i2789[20]
  return i2788
}

Deserializers["V01HuntWorld+Zone"] = function (request, data, root) {
  var i2804 = root || request.c( 'V01HuntWorld+Zone' )
  var i2805 = data
  var i2807 = i2805[0]
  var i2806 = []
  for(var i = 0; i < i2807.length; i += 2) {
  request.r(i2807[i + 0], i2807[i + 1], 2, i2806, '')
  }
  i2804.crystals = i2806
  i2804.value = i2805[1]
  request.r(i2805[2], i2805[3], 0, i2804, 'monster')
  i2804.contactRadius = i2805[4]
  i2804.cameraRadius = i2805[5]
  return i2804
}

Deserializers["V01HuntWorld+Bot"] = function (request, data, root) {
  var i2810 = root || request.c( 'V01HuntWorld+Bot' )
  var i2811 = data
  request.r(i2811[0], i2811[1], 0, i2810, 'body')
  i2810.zone = i2811[2]
  request.r(i2811[3], i2811[4], 0, i2810, 'animator')
  var i2813 = i2811[5]
  var i2812 = []
  for(var i = 0; i < i2813.length; i += 2) {
  request.r(i2813[i + 0], i2813[i + 1], 2, i2812, '')
  }
  i2810.voices = i2812
  request.r(i2811[6], i2811[7], 0, i2810, 'notes')
  request.r(i2811[8], i2811[9], 0, i2810, 'movement')
  request.r(i2811[10], i2811[11], 0, i2810, 'deathBurst')
  return i2810
}

Deserializers["V01LunaController"] = function (request, data, root) {
  var i2816 = root || request.c( 'V01LunaController' )
  var i2817 = data
  i2816.TargetCoin = i2817[0]
  i2816.StartCoin = i2817[1]
  i2816.FakeClick = !!i2817[2]
  i2816.LimitCoin = i2817[3]
  i2816.LimitTimePlay = !!i2817[4]
  i2816.TimePlay = i2817[5]
  i2816.LimitTryAgain = i2817[6]
  i2816.Card1Sprunki = i2817[7]
  i2816.Card1Coin = i2817[8]
  i2816.Card1Speed = i2817[9]
  i2816.Card1Price = i2817[10]
  i2816.Card2Sprunki = i2817[11]
  i2816.Card2Coin = i2817[12]
  i2816.Card2Speed = i2817[13]
  i2816.Card2Price = i2817[14]
  i2816.Card3Sprunki = i2817[15]
  i2816.Card3Coin = i2817[16]
  i2816.Card3Speed = i2817[17]
  i2816.Card3Price = i2817[18]
  i2816.Card4Sprunki = i2817[19]
  i2816.Card4Coin = i2817[20]
  i2816.Card4Speed = i2817[21]
  i2816.Card4Price = i2817[22]
  request.r(i2817[23], i2817[24], 0, i2816, 'game')
  var i2819 = i2817[25]
  var i2818 = []
  for(var i = 0; i < i2819.length; i += 2) {
  request.r(i2819[i + 0], i2819[i + 1], 2, i2818, '')
  }
  i2816.CTA = i2818
  request.r(i2817[26], i2817[27], 0, i2816, 'tryAgain')
  request.r(i2817[28], i2817[29], 0, i2816, 'endCard')
  return i2816
}

Deserializers["V01LayoutController"] = function (request, data, root) {
  var i2822 = root || request.c( 'V01LayoutController' )
  var i2823 = data
  request.r(i2823[0], i2823[1], 0, i2822, 'scaler')
  var i2825 = i2823[2]
  var i2824 = []
  for(var i = 0; i < i2825.length; i += 2) {
  request.r(i2825[i + 0], i2825[i + 1], 2, i2824, '')
  }
  i2822.popups = i2824
  request.r(i2823[3], i2823[4], 0, i2822, 'cardPopup')
  return i2822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i2828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i2829 = data
  i2828.ambientIntensity = i2829[0]
  i2828.reflectionIntensity = i2829[1]
  i2828.ambientMode = i2829[2]
  i2828.ambientLight = new pc.Color(i2829[3], i2829[4], i2829[5], i2829[6])
  i2828.ambientSkyColor = new pc.Color(i2829[7], i2829[8], i2829[9], i2829[10])
  i2828.ambientGroundColor = new pc.Color(i2829[11], i2829[12], i2829[13], i2829[14])
  i2828.ambientEquatorColor = new pc.Color(i2829[15], i2829[16], i2829[17], i2829[18])
  i2828.fogColor = new pc.Color(i2829[19], i2829[20], i2829[21], i2829[22])
  i2828.fogEndDistance = i2829[23]
  i2828.fogStartDistance = i2829[24]
  i2828.fogDensity = i2829[25]
  i2828.fog = !!i2829[26]
  request.r(i2829[27], i2829[28], 0, i2828, 'skybox')
  i2828.fogMode = i2829[29]
  var i2831 = i2829[30]
  var i2830 = []
  for(var i = 0; i < i2831.length; i += 1) {
    i2830.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i2831[i + 0]) );
  }
  i2828.lightmaps = i2830
  i2828.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i2829[31], i2828.lightProbes)
  i2828.lightmapsMode = i2829[32]
  i2828.mixedBakeMode = i2829[33]
  i2828.environmentLightingMode = i2829[34]
  i2828.ambientProbe = new pc.SphericalHarmonicsL2(i2829[35])
  request.r(i2829[36], i2829[37], 0, i2828, 'customReflection')
  request.r(i2829[38], i2829[39], 0, i2828, 'defaultReflection')
  i2828.defaultReflectionMode = i2829[40]
  i2828.defaultReflectionResolution = i2829[41]
  i2828.sunLightObjectId = i2829[42]
  i2828.pixelLightCount = i2829[43]
  i2828.defaultReflectionHDR = !!i2829[44]
  i2828.hasLightDataAsset = !!i2829[45]
  i2828.hasManualGenerate = !!i2829[46]
  return i2828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i2834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i2835 = data
  request.r(i2835[0], i2835[1], 0, i2834, 'lightmapColor')
  request.r(i2835[2], i2835[3], 0, i2834, 'lightmapDirection')
  request.r(i2835[4], i2835[5], 0, i2834, 'shadowMask')
  return i2834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i2836 = root || new UnityEngine.LightProbes()
  var i2837 = data
  return i2836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i2842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i2843 = data
  var i2845 = i2843[0]
  var i2844 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i2845.length; i += 1) {
    i2844.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i2845[i + 0]));
  }
  i2842.ShaderCompilationErrors = i2844
  i2842.name = i2843[1]
  i2842.guid = i2843[2]
  var i2847 = i2843[3]
  var i2846 = []
  for(var i = 0; i < i2847.length; i += 1) {
    i2846.push( i2847[i + 0] );
  }
  i2842.shaderDefinedKeywords = i2846
  var i2849 = i2843[4]
  var i2848 = []
  for(var i = 0; i < i2849.length; i += 1) {
    i2848.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i2849[i + 0]) );
  }
  i2842.passes = i2848
  var i2851 = i2843[5]
  var i2850 = []
  for(var i = 0; i < i2851.length; i += 1) {
    i2850.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i2851[i + 0]) );
  }
  i2842.usePasses = i2850
  var i2853 = i2843[6]
  var i2852 = []
  for(var i = 0; i < i2853.length; i += 1) {
    i2852.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i2853[i + 0]) );
  }
  i2842.defaultParameterValues = i2852
  request.r(i2843[7], i2843[8], 0, i2842, 'unityFallbackShader')
  i2842.readDepth = !!i2843[9]
  i2842.hasDepthOnlyPass = !!i2843[10]
  i2842.isCreatedByShaderGraph = !!i2843[11]
  i2842.disableBatching = !!i2843[12]
  i2842.compiled = !!i2843[13]
  return i2842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i2856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i2857 = data
  i2856.shaderName = i2857[0]
  i2856.errorMessage = i2857[1]
  return i2856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i2860 = root || new pc.UnityShaderPass()
  var i2861 = data
  i2860.id = i2861[0]
  i2860.subShaderIndex = i2861[1]
  i2860.name = i2861[2]
  i2860.passType = i2861[3]
  i2860.grabPassTextureName = i2861[4]
  i2860.usePass = !!i2861[5]
  i2860.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[6], i2860.zTest)
  i2860.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[7], i2860.zWrite)
  i2860.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[8], i2860.culling)
  i2860.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2861[9], i2860.blending)
  i2860.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i2861[10], i2860.alphaBlending)
  i2860.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[11], i2860.colorWriteMask)
  i2860.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[12], i2860.offsetUnits)
  i2860.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[13], i2860.offsetFactor)
  i2860.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[14], i2860.stencilRef)
  i2860.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[15], i2860.stencilReadMask)
  i2860.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2861[16], i2860.stencilWriteMask)
  i2860.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2861[17], i2860.stencilOp)
  i2860.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2861[18], i2860.stencilOpFront)
  i2860.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i2861[19], i2860.stencilOpBack)
  var i2863 = i2861[20]
  var i2862 = []
  for(var i = 0; i < i2863.length; i += 1) {
    i2862.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i2863[i + 0]) );
  }
  i2860.tags = i2862
  var i2865 = i2861[21]
  var i2864 = []
  for(var i = 0; i < i2865.length; i += 1) {
    i2864.push( i2865[i + 0] );
  }
  i2860.passDefinedKeywords = i2864
  var i2867 = i2861[22]
  var i2866 = []
  for(var i = 0; i < i2867.length; i += 1) {
    i2866.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i2867[i + 0]) );
  }
  i2860.passDefinedKeywordGroups = i2866
  var i2869 = i2861[23]
  var i2868 = []
  for(var i = 0; i < i2869.length; i += 1) {
    i2868.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2869[i + 0]) );
  }
  i2860.variants = i2868
  var i2871 = i2861[24]
  var i2870 = []
  for(var i = 0; i < i2871.length; i += 1) {
    i2870.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i2871[i + 0]) );
  }
  i2860.excludedVariants = i2870
  i2860.hasDepthReader = !!i2861[25]
  return i2860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i2872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i2873 = data
  i2872.val = i2873[0]
  i2872.name = i2873[1]
  return i2872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i2874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i2875 = data
  i2874.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2875[0], i2874.src)
  i2874.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2875[1], i2874.dst)
  i2874.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2875[2], i2874.op)
  return i2874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i2876 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i2877 = data
  i2876.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2877[0], i2876.pass)
  i2876.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2877[1], i2876.fail)
  i2876.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2877[2], i2876.zFail)
  i2876.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i2877[3], i2876.comp)
  return i2876
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i2880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i2881 = data
  i2880.name = i2881[0]
  i2880.value = i2881[1]
  return i2880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i2884 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i2885 = data
  var i2887 = i2885[0]
  var i2886 = []
  for(var i = 0; i < i2887.length; i += 1) {
    i2886.push( i2887[i + 0] );
  }
  i2884.keywords = i2886
  i2884.hasDiscard = !!i2885[1]
  return i2884
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i2890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i2891 = data
  i2890.passId = i2891[0]
  i2890.subShaderIndex = i2891[1]
  var i2893 = i2891[2]
  var i2892 = []
  for(var i = 0; i < i2893.length; i += 1) {
    i2892.push( i2893[i + 0] );
  }
  i2890.keywords = i2892
  i2890.vertexProgram = i2891[3]
  i2890.fragmentProgram = i2891[4]
  i2890.exportedForWebGl2 = !!i2891[5]
  i2890.readDepth = !!i2891[6]
  return i2890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i2896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i2897 = data
  request.r(i2897[0], i2897[1], 0, i2896, 'shader')
  i2896.pass = i2897[2]
  return i2896
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i2900 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i2901 = data
  i2900.name = i2901[0]
  i2900.type = i2901[1]
  i2900.value = new pc.Vec4( i2901[2], i2901[3], i2901[4], i2901[5] )
  i2900.textureValue = i2901[6]
  i2900.shaderPropertyFlag = i2901[7]
  return i2900
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i2902 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i2903 = data
  i2902.name = i2903[0]
  request.r(i2903[1], i2903[2], 0, i2902, 'texture')
  i2902.aabb = i2903[3]
  i2902.vertices = i2903[4]
  i2902.triangles = i2903[5]
  i2902.textureRect = UnityEngine.Rect.MinMaxRect(i2903[6], i2903[7], i2903[8], i2903[9])
  i2902.packedRect = UnityEngine.Rect.MinMaxRect(i2903[10], i2903[11], i2903[12], i2903[13])
  i2902.border = new pc.Vec4( i2903[14], i2903[15], i2903[16], i2903[17] )
  i2902.transparency = i2903[18]
  i2902.bounds = i2903[19]
  i2902.pixelsPerUnit = i2903[20]
  i2902.textureWidth = i2903[21]
  i2902.textureHeight = i2903[22]
  i2902.nativeSize = new pc.Vec2( i2903[23], i2903[24] )
  i2902.pivot = new pc.Vec2( i2903[25], i2903[26] )
  i2902.textureRectOffset = new pc.Vec2( i2903[27], i2903[28] )
  return i2902
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i2904 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i2905 = data
  i2904.name = i2905[0]
  return i2904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i2906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i2907 = data
  i2906.name = i2907[0]
  i2906.wrapMode = i2907[1]
  i2906.isLooping = !!i2907[2]
  i2906.length = i2907[3]
  var i2909 = i2907[4]
  var i2908 = []
  for(var i = 0; i < i2909.length; i += 1) {
    i2908.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i2909[i + 0]) );
  }
  i2906.curves = i2908
  var i2911 = i2907[5]
  var i2910 = []
  for(var i = 0; i < i2911.length; i += 1) {
    i2910.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i2911[i + 0]) );
  }
  i2906.events = i2910
  i2906.halfPrecision = !!i2907[6]
  i2906._frameRate = i2907[7]
  i2906.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i2907[8], i2906.localBounds)
  i2906.hasMuscleCurves = !!i2907[9]
  var i2913 = i2907[10]
  var i2912 = []
  for(var i = 0; i < i2913.length; i += 1) {
    i2912.push( i2913[i + 0] );
  }
  i2906.clipMuscleConstant = i2912
  i2906.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i2907[11], i2906.clipBindingConstant)
  return i2906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i2916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i2917 = data
  i2916.path = i2917[0]
  i2916.hash = i2917[1]
  i2916.componentType = i2917[2]
  i2916.property = i2917[3]
  i2916.keys = i2917[4]
  var i2919 = i2917[5]
  var i2918 = []
  for(var i = 0; i < i2919.length; i += 1) {
    i2918.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i2919[i + 0]) );
  }
  i2916.objectReferenceKeys = i2918
  return i2916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i2922 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i2923 = data
  i2922.time = i2923[0]
  request.r(i2923[1], i2923[2], 0, i2922, 'value')
  return i2922
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i2926 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i2927 = data
  i2926.functionName = i2927[0]
  i2926.floatParameter = i2927[1]
  i2926.intParameter = i2927[2]
  i2926.stringParameter = i2927[3]
  request.r(i2927[4], i2927[5], 0, i2926, 'objectReferenceParameter')
  i2926.time = i2927[6]
  return i2926
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i2928 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i2929 = data
  i2928.center = new pc.Vec3( i2929[0], i2929[1], i2929[2] )
  i2928.extends = new pc.Vec3( i2929[3], i2929[4], i2929[5] )
  return i2928
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i2932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i2933 = data
  var i2935 = i2933[0]
  var i2934 = []
  for(var i = 0; i < i2935.length; i += 1) {
    i2934.push( i2935[i + 0] );
  }
  i2932.genericBindings = i2934
  var i2937 = i2933[1]
  var i2936 = []
  for(var i = 0; i < i2937.length; i += 1) {
    i2936.push( i2937[i + 0] );
  }
  i2932.pptrCurveMapping = i2936
  return i2932
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i2938 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i2939 = data
  i2938.name = i2939[0]
  i2938.blendParameter = i2939[1]
  i2938.blendParameterY = i2939[2]
  i2938.blendType = i2939[3]
  var i2941 = i2939[4]
  var i2940 = []
  for(var i = 0; i < i2941.length; i += 1) {
    i2940.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i2941[i + 0]) );
  }
  i2938.children = i2940
  i2938.useAutomaticThresholds = !!i2939[5]
  i2938.minThreshold = i2939[6]
  i2938.maxThreshold = i2939[7]
  return i2938
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i2944 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i2945 = data
  request.r(i2945[0], i2945[1], 0, i2944, 'motion')
  i2944.threshold = i2945[2]
  i2944.position = new pc.Vec2( i2945[3], i2945[4] )
  i2944.timeScale = i2945[5]
  i2944.cycleOffset = i2945[6]
  i2944.directBlendParameter = i2945[7]
  i2944.mirror = !!i2945[8]
  return i2944
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i2946 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i2947 = data
  i2946.name = i2947[0]
  var i2949 = i2947[1]
  var i2948 = []
  for(var i = 0; i < i2949.length; i += 1) {
    i2948.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i2949[i + 0]) );
  }
  i2946.layers = i2948
  var i2951 = i2947[2]
  var i2950 = []
  for(var i = 0; i < i2951.length; i += 1) {
    i2950.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i2951[i + 0]) );
  }
  i2946.parameters = i2950
  i2946.animationClips = i2947[3]
  i2946.avatarUnsupported = i2947[4]
  return i2946
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i2954 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i2955 = data
  i2954.name = i2955[0]
  i2954.defaultWeight = i2955[1]
  i2954.blendingMode = i2955[2]
  i2954.avatarMask = i2955[3]
  i2954.syncedLayerIndex = i2955[4]
  i2954.syncedLayerAffectsTiming = !!i2955[5]
  i2954.syncedLayers = i2955[6]
  i2954.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2955[7], i2954.stateMachine)
  return i2954
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i2956 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i2957 = data
  i2956.id = i2957[0]
  i2956.name = i2957[1]
  i2956.path = i2957[2]
  var i2959 = i2957[3]
  var i2958 = []
  for(var i = 0; i < i2959.length; i += 1) {
    i2958.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i2959[i + 0]) );
  }
  i2956.states = i2958
  var i2961 = i2957[4]
  var i2960 = []
  for(var i = 0; i < i2961.length; i += 1) {
    i2960.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i2961[i + 0]) );
  }
  i2956.machines = i2960
  var i2963 = i2957[5]
  var i2962 = []
  for(var i = 0; i < i2963.length; i += 1) {
    i2962.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2963[i + 0]) );
  }
  i2956.entryStateTransitions = i2962
  var i2965 = i2957[6]
  var i2964 = []
  for(var i = 0; i < i2965.length; i += 1) {
    i2964.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i2965[i + 0]) );
  }
  i2956.exitStateTransitions = i2964
  var i2967 = i2957[7]
  var i2966 = []
  for(var i = 0; i < i2967.length; i += 1) {
    i2966.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2967[i + 0]) );
  }
  i2956.anyStateTransitions = i2966
  i2956.defaultStateId = i2957[8]
  return i2956
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i2970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i2971 = data
  i2970.id = i2971[0]
  i2970.name = i2971[1]
  i2970.cycleOffset = i2971[2]
  i2970.cycleOffsetParameter = i2971[3]
  i2970.cycleOffsetParameterActive = !!i2971[4]
  i2970.mirror = !!i2971[5]
  i2970.mirrorParameter = i2971[6]
  i2970.mirrorParameterActive = !!i2971[7]
  i2970.motionId = i2971[8]
  i2970.nameHash = i2971[9]
  i2970.fullPathHash = i2971[10]
  i2970.speed = i2971[11]
  i2970.speedParameter = i2971[12]
  i2970.speedParameterActive = !!i2971[13]
  i2970.tag = i2971[14]
  i2970.tagHash = i2971[15]
  i2970.writeDefaultValues = !!i2971[16]
  var i2973 = i2971[17]
  var i2972 = []
  for(var i = 0; i < i2973.length; i += 2) {
  request.r(i2973[i + 0], i2973[i + 1], 2, i2972, '')
  }
  i2970.behaviours = i2972
  var i2975 = i2971[18]
  var i2974 = []
  for(var i = 0; i < i2975.length; i += 1) {
    i2974.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i2975[i + 0]) );
  }
  i2970.transitions = i2974
  return i2970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i2980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i2981 = data
  i2980.fullPath = i2981[0]
  i2980.canTransitionToSelf = !!i2981[1]
  i2980.duration = i2981[2]
  i2980.exitTime = i2981[3]
  i2980.hasExitTime = !!i2981[4]
  i2980.hasFixedDuration = !!i2981[5]
  i2980.interruptionSource = i2981[6]
  i2980.offset = i2981[7]
  i2980.orderedInterruption = !!i2981[8]
  i2980.destinationStateId = i2981[9]
  i2980.isExit = !!i2981[10]
  i2980.mute = !!i2981[11]
  i2980.solo = !!i2981[12]
  var i2983 = i2981[13]
  var i2982 = []
  for(var i = 0; i < i2983.length; i += 1) {
    i2982.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2983[i + 0]) );
  }
  i2980.conditions = i2982
  return i2980
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i2988 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i2989 = data
  i2988.destinationStateId = i2989[0]
  i2988.isExit = !!i2989[1]
  i2988.mute = !!i2989[2]
  i2988.solo = !!i2989[3]
  var i2991 = i2989[4]
  var i2990 = []
  for(var i = 0; i < i2991.length; i += 1) {
    i2990.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i2991[i + 0]) );
  }
  i2988.conditions = i2990
  return i2988
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2995 = data
  i2994.mode = i2995[0]
  i2994.parameter = i2995[1]
  i2994.threshold = i2995[2]
  return i2994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i2998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i2999 = data
  i2998.defaultBool = !!i2999[0]
  i2998.defaultFloat = i2999[1]
  i2998.defaultInt = i2999[2]
  i2998.name = i2999[3]
  i2998.nameHash = i2999[4]
  i2998.type = i2999[5]
  return i2998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController"] = function (request, data, root) {
  var i3000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorOverrideController' )
  var i3001 = data
  i3000.name = i3001[0]
  request.r(i3001[1], i3001[2], 0, i3000, '_runtimeAnimatorController')
  var i3003 = i3001[3]
  var i3002 = []
  for(var i = 0; i < i3003.length; i += 2) {
  request.r(i3003[i + 0], i3003[i + 1], 2, i3002, '')
  }
  i3000._originalAnimationClips = i3002
  var i3005 = i3001[4]
  var i3004 = []
  for(var i = 0; i < i3005.length; i += 2) {
  request.r(i3005[i + 0], i3005[i + 1], 2, i3004, '')
  }
  i3000._overrideAnimationClips = i3004
  var i3007 = i3001[5]
  var i3006 = []
  for(var i = 0; i < i3007.length; i += 2) {
  request.r(i3007[i + 0], i3007[i + 1], 2, i3006, '')
  }
  i3000._animationClips = i3006
  var i3009 = i3001[6]
  var i3008 = []
  for(var i = 0; i < i3009.length; i += 1) {
    i3008.push( request.d('UnityEngine.AnimationClipPair', i3009[i + 0]) );
  }
  i3000._animationClipPairs = i3008
  return i3000
}

Deserializers["UnityEngine.AnimationClipPair"] = function (request, data, root) {
  var i3014 = root || request.c( 'UnityEngine.AnimationClipPair' )
  var i3015 = data
  request.r(i3015[0], i3015[1], 0, i3014, 'originalClip')
  request.r(i3015[2], i3015[3], 0, i3014, 'overrideClip')
  return i3014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i3016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i3017 = data
  i3016.name = i3017[0]
  i3016.bytes64 = i3017[1]
  i3016.data = i3017[2]
  return i3016
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i3018 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i3019 = data
  i3018.normalStyle = i3019[0]
  i3018.normalSpacingOffset = i3019[1]
  i3018.boldStyle = i3019[2]
  i3018.boldSpacing = i3019[3]
  i3018.italicStyle = i3019[4]
  i3018.tabSize = i3019[5]
  request.r(i3019[6], i3019[7], 0, i3018, 'atlas')
  i3018.m_SourceFontFileGUID = i3019[8]
  i3018.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i3019[9], i3018.m_CreationSettings)
  request.r(i3019[10], i3019[11], 0, i3018, 'm_SourceFontFile')
  i3018.m_SourceFontFilePath = i3019[12]
  i3018.m_AtlasPopulationMode = i3019[13]
  i3018.InternalDynamicOS = !!i3019[14]
  var i3021 = i3019[15]
  var i3020 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i3021.length; i += 1) {
    i3020.add(request.d('UnityEngine.TextCore.Glyph', i3021[i + 0]));
  }
  i3018.m_GlyphTable = i3020
  var i3023 = i3019[16]
  var i3022 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i3023.length; i += 1) {
    i3022.add(request.d('TMPro.TMP_Character', i3023[i + 0]));
  }
  i3018.m_CharacterTable = i3022
  var i3025 = i3019[17]
  var i3024 = []
  for(var i = 0; i < i3025.length; i += 2) {
  request.r(i3025[i + 0], i3025[i + 1], 2, i3024, '')
  }
  i3018.m_AtlasTextures = i3024
  i3018.m_AtlasTextureIndex = i3019[18]
  i3018.m_IsMultiAtlasTexturesEnabled = !!i3019[19]
  i3018.m_GetFontFeatures = !!i3019[20]
  i3018.m_ClearDynamicDataOnBuild = !!i3019[21]
  i3018.m_AtlasWidth = i3019[22]
  i3018.m_AtlasHeight = i3019[23]
  i3018.m_AtlasPadding = i3019[24]
  i3018.m_AtlasRenderMode = i3019[25]
  var i3027 = i3019[26]
  var i3026 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3027.length; i += 1) {
    i3026.add(request.d('UnityEngine.TextCore.GlyphRect', i3027[i + 0]));
  }
  i3018.m_UsedGlyphRects = i3026
  var i3029 = i3019[27]
  var i3028 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i3029.length; i += 1) {
    i3028.add(request.d('UnityEngine.TextCore.GlyphRect', i3029[i + 0]));
  }
  i3018.m_FreeGlyphRects = i3028
  i3018.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i3019[28], i3018.m_FontFeatureTable)
  i3018.m_ShouldReimportFontFeatures = !!i3019[29]
  var i3031 = i3019[30]
  var i3030 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3031.length; i += 2) {
  request.r(i3031[i + 0], i3031[i + 1], 1, i3030, '')
  }
  i3018.m_FallbackFontAssetTable = i3030
  var i3033 = i3019[31]
  var i3032 = []
  for(var i = 0; i < i3033.length; i += 1) {
    i3032.push( request.d('TMPro.TMP_FontWeightPair', i3033[i + 0]) );
  }
  i3018.m_FontWeightTable = i3032
  var i3035 = i3019[32]
  var i3034 = []
  for(var i = 0; i < i3035.length; i += 1) {
    i3034.push( request.d('TMPro.TMP_FontWeightPair', i3035[i + 0]) );
  }
  i3018.fontWeights = i3034
  i3018.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i3019[33], i3018.m_fontInfo)
  var i3037 = i3019[34]
  var i3036 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i3037.length; i += 1) {
    i3036.add(request.d('TMPro.TMP_Glyph', i3037[i + 0]));
  }
  i3018.m_glyphInfoList = i3036
  i3018.m_KerningTable = request.d('TMPro.KerningTable', i3019[35], i3018.m_KerningTable)
  var i3039 = i3019[36]
  var i3038 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3039.length; i += 2) {
  request.r(i3039[i + 0], i3039[i + 1], 1, i3038, '')
  }
  i3018.fallbackFontAssets = i3038
  i3018.m_Version = i3019[37]
  i3018.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3019[38], i3018.m_FaceInfo)
  request.r(i3019[39], i3019[40], 0, i3018, 'm_Material')
  return i3018
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i3040 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i3041 = data
  i3040.sourceFontFileName = i3041[0]
  i3040.sourceFontFileGUID = i3041[1]
  i3040.faceIndex = i3041[2]
  i3040.pointSizeSamplingMode = i3041[3]
  i3040.pointSize = i3041[4]
  i3040.padding = i3041[5]
  i3040.paddingMode = i3041[6]
  i3040.packingMode = i3041[7]
  i3040.atlasWidth = i3041[8]
  i3040.atlasHeight = i3041[9]
  i3040.characterSetSelectionMode = i3041[10]
  i3040.characterSequence = i3041[11]
  i3040.referencedFontAssetGUID = i3041[12]
  i3040.referencedTextAssetGUID = i3041[13]
  i3040.fontStyle = i3041[14]
  i3040.fontStyleModifier = i3041[15]
  i3040.renderMode = i3041[16]
  i3040.includeFontFeatures = !!i3041[17]
  return i3040
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i3044 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i3045 = data
  i3044.m_Index = i3045[0]
  i3044.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3045[1], i3044.m_Metrics)
  i3044.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3045[2], i3044.m_GlyphRect)
  i3044.m_Scale = i3045[3]
  i3044.m_AtlasIndex = i3045[4]
  i3044.m_ClassDefinitionType = i3045[5]
  return i3044
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i3046 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i3047 = data
  i3046.m_Width = i3047[0]
  i3046.m_Height = i3047[1]
  i3046.m_HorizontalBearingX = i3047[2]
  i3046.m_HorizontalBearingY = i3047[3]
  i3046.m_HorizontalAdvance = i3047[4]
  return i3046
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i3048 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i3049 = data
  i3048.m_X = i3049[0]
  i3048.m_Y = i3049[1]
  i3048.m_Width = i3049[2]
  i3048.m_Height = i3049[3]
  return i3048
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i3052 = root || request.c( 'TMPro.TMP_Character' )
  var i3053 = data
  i3052.m_ElementType = i3053[0]
  i3052.m_Unicode = i3053[1]
  i3052.m_GlyphIndex = i3053[2]
  i3052.m_Scale = i3053[3]
  return i3052
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i3058 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i3059 = data
  var i3061 = i3059[0]
  var i3060 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MultipleSubstitutionRecord')))
  for(var i = 0; i < i3061.length; i += 1) {
    i3060.add(request.d('TMPro.MultipleSubstitutionRecord', i3061[i + 0]));
  }
  i3058.m_MultipleSubstitutionRecords = i3060
  var i3063 = i3059[1]
  var i3062 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.LigatureSubstitutionRecord')))
  for(var i = 0; i < i3063.length; i += 1) {
    i3062.add(request.d('TMPro.LigatureSubstitutionRecord', i3063[i + 0]));
  }
  i3058.m_LigatureSubstitutionRecords = i3062
  var i3065 = i3059[2]
  var i3064 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i3065.length; i += 1) {
    i3064.add(request.d('UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord', i3065[i + 0]));
  }
  i3058.m_GlyphPairAdjustmentRecords = i3064
  var i3067 = i3059[3]
  var i3066 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToBaseAdjustmentRecord')))
  for(var i = 0; i < i3067.length; i += 1) {
    i3066.add(request.d('TMPro.MarkToBaseAdjustmentRecord', i3067[i + 0]));
  }
  i3058.m_MarkToBaseAdjustmentRecords = i3066
  var i3069 = i3059[4]
  var i3068 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.MarkToMarkAdjustmentRecord')))
  for(var i = 0; i < i3069.length; i += 1) {
    i3068.add(request.d('TMPro.MarkToMarkAdjustmentRecord', i3069[i + 0]));
  }
  i3058.m_MarkToMarkAdjustmentRecords = i3068
  return i3058
}

Deserializers["TMPro.MultipleSubstitutionRecord"] = function (request, data, root) {
  var i3072 = root || request.c( 'TMPro.MultipleSubstitutionRecord' )
  var i3073 = data
  i3072.m_TargetGlyphID = i3073[0]
  i3072.m_SubstituteGlyphIDs = i3073[1]
  return i3072
}

Deserializers["TMPro.LigatureSubstitutionRecord"] = function (request, data, root) {
  var i3076 = root || request.c( 'TMPro.LigatureSubstitutionRecord' )
  var i3077 = data
  i3076.m_ComponentGlyphIDs = i3077[0]
  i3076.m_LigatureGlyphID = i3077[1]
  return i3076
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i3080 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphPairAdjustmentRecord' )
  var i3081 = data
  i3080.m_FirstAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3081[0], i3080.m_FirstAdjustmentRecord)
  i3080.m_SecondAdjustmentRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord', i3081[1], i3080.m_SecondAdjustmentRecord)
  i3080.m_FeatureLookupFlags = i3081[2]
  return i3080
}

Deserializers["TMPro.MarkToBaseAdjustmentRecord"] = function (request, data, root) {
  var i3084 = root || request.c( 'TMPro.MarkToBaseAdjustmentRecord' )
  var i3085 = data
  i3084.m_BaseGlyphID = i3085[0]
  i3084.m_BaseGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3085[1], i3084.m_BaseGlyphAnchorPoint)
  i3084.m_MarkGlyphID = i3085[2]
  i3084.m_MarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3085[3], i3084.m_MarkPositionAdjustment)
  return i3084
}

Deserializers["TMPro.MarkToMarkAdjustmentRecord"] = function (request, data, root) {
  var i3088 = root || request.c( 'TMPro.MarkToMarkAdjustmentRecord' )
  var i3089 = data
  i3088.m_BaseMarkGlyphID = i3089[0]
  i3088.m_BaseMarkGlyphAnchorPoint = request.d('TMPro.GlyphAnchorPoint', i3089[1], i3088.m_BaseMarkGlyphAnchorPoint)
  i3088.m_CombiningMarkGlyphID = i3089[2]
  i3088.m_CombiningMarkPositionAdjustment = request.d('TMPro.MarkPositionAdjustment', i3089[3], i3088.m_CombiningMarkPositionAdjustment)
  return i3088
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i3094 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i3095 = data
  request.r(i3095[0], i3095[1], 0, i3094, 'regularTypeface')
  request.r(i3095[2], i3095[3], 0, i3094, 'italicTypeface')
  return i3094
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i3096 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i3097 = data
  i3096.Name = i3097[0]
  i3096.PointSize = i3097[1]
  i3096.Scale = i3097[2]
  i3096.CharacterCount = i3097[3]
  i3096.LineHeight = i3097[4]
  i3096.Baseline = i3097[5]
  i3096.Ascender = i3097[6]
  i3096.CapHeight = i3097[7]
  i3096.Descender = i3097[8]
  i3096.CenterLine = i3097[9]
  i3096.SuperscriptOffset = i3097[10]
  i3096.SubscriptOffset = i3097[11]
  i3096.SubSize = i3097[12]
  i3096.Underline = i3097[13]
  i3096.UnderlineThickness = i3097[14]
  i3096.strikethrough = i3097[15]
  i3096.strikethroughThickness = i3097[16]
  i3096.TabWidth = i3097[17]
  i3096.Padding = i3097[18]
  i3096.AtlasWidth = i3097[19]
  i3096.AtlasHeight = i3097[20]
  return i3096
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i3100 = root || request.c( 'TMPro.TMP_Glyph' )
  var i3101 = data
  i3100.id = i3101[0]
  i3100.x = i3101[1]
  i3100.y = i3101[2]
  i3100.width = i3101[3]
  i3100.height = i3101[4]
  i3100.xOffset = i3101[5]
  i3100.yOffset = i3101[6]
  i3100.xAdvance = i3101[7]
  i3100.scale = i3101[8]
  return i3100
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i3102 = root || request.c( 'TMPro.KerningTable' )
  var i3103 = data
  var i3105 = i3103[0]
  var i3104 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i3105.length; i += 1) {
    i3104.add(request.d('TMPro.KerningPair', i3105[i + 0]));
  }
  i3102.kerningPairs = i3104
  return i3102
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i3108 = root || request.c( 'TMPro.KerningPair' )
  var i3109 = data
  i3108.xOffset = i3109[0]
  i3108.m_FirstGlyph = i3109[1]
  i3108.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3109[2], i3108.m_FirstGlyphAdjustments)
  i3108.m_SecondGlyph = i3109[3]
  i3108.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i3109[4], i3108.m_SecondGlyphAdjustments)
  i3108.m_IgnoreSpacingAdjustments = !!i3109[5]
  return i3108
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i3110 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i3111 = data
  i3110.m_FaceIndex = i3111[0]
  i3110.m_FamilyName = i3111[1]
  i3110.m_StyleName = i3111[2]
  i3110.m_PointSize = i3111[3]
  i3110.m_Scale = i3111[4]
  i3110.m_UnitsPerEM = i3111[5]
  i3110.m_LineHeight = i3111[6]
  i3110.m_AscentLine = i3111[7]
  i3110.m_CapLine = i3111[8]
  i3110.m_MeanLine = i3111[9]
  i3110.m_Baseline = i3111[10]
  i3110.m_DescentLine = i3111[11]
  i3110.m_SuperscriptOffset = i3111[12]
  i3110.m_SuperscriptSize = i3111[13]
  i3110.m_SubscriptOffset = i3111[14]
  i3110.m_SubscriptSize = i3111[15]
  i3110.m_UnderlineOffset = i3111[16]
  i3110.m_UnderlineThickness = i3111[17]
  i3110.m_StrikethroughOffset = i3111[18]
  i3110.m_StrikethroughThickness = i3111[19]
  i3110.m_TabWidth = i3111[20]
  return i3110
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i3112 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i3113 = data
  request.r(i3113[0], i3113[1], 0, i3112, 'spriteSheet')
  var i3115 = i3113[2]
  var i3114 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i3115.length; i += 1) {
    i3114.add(request.d('TMPro.TMP_Sprite', i3115[i + 0]));
  }
  i3112.spriteInfoList = i3114
  var i3117 = i3113[3]
  var i3116 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i3117.length; i += 2) {
  request.r(i3117[i + 0], i3117[i + 1], 1, i3116, '')
  }
  i3112.fallbackSpriteAssets = i3116
  var i3119 = i3113[4]
  var i3118 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i3119.length; i += 1) {
    i3118.add(request.d('TMPro.TMP_SpriteCharacter', i3119[i + 0]));
  }
  i3112.m_SpriteCharacterTable = i3118
  var i3121 = i3113[5]
  var i3120 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i3121.length; i += 1) {
    i3120.add(request.d('TMPro.TMP_SpriteGlyph', i3121[i + 0]));
  }
  i3112.m_GlyphTable = i3120
  i3112.m_Version = i3113[6]
  i3112.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i3113[7], i3112.m_FaceInfo)
  request.r(i3113[8], i3113[9], 0, i3112, 'm_Material')
  return i3112
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i3124 = root || request.c( 'TMPro.TMP_Sprite' )
  var i3125 = data
  i3124.name = i3125[0]
  i3124.hashCode = i3125[1]
  i3124.unicode = i3125[2]
  i3124.pivot = new pc.Vec2( i3125[3], i3125[4] )
  request.r(i3125[5], i3125[6], 0, i3124, 'sprite')
  i3124.id = i3125[7]
  i3124.x = i3125[8]
  i3124.y = i3125[9]
  i3124.width = i3125[10]
  i3124.height = i3125[11]
  i3124.xOffset = i3125[12]
  i3124.yOffset = i3125[13]
  i3124.xAdvance = i3125[14]
  i3124.scale = i3125[15]
  return i3124
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i3130 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i3131 = data
  i3130.m_Name = i3131[0]
  i3130.m_ElementType = i3131[1]
  i3130.m_Unicode = i3131[2]
  i3130.m_GlyphIndex = i3131[3]
  i3130.m_Scale = i3131[4]
  return i3130
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i3134 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i3135 = data
  request.r(i3135[0], i3135[1], 0, i3134, 'sprite')
  i3134.m_Index = i3135[2]
  i3134.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i3135[3], i3134.m_Metrics)
  i3134.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i3135[4], i3134.m_GlyphRect)
  i3134.m_Scale = i3135[5]
  i3134.m_AtlasIndex = i3135[6]
  i3134.m_ClassDefinitionType = i3135[7]
  return i3134
}

Deserializers["MCGH.Imported.SprunkiStoreConfigs"] = function (request, data, root) {
  var i3136 = root || request.c( 'MCGH.Imported.SprunkiStoreConfigs' )
  var i3137 = data
  var i3139 = i3137[0]
  var i3138 = new (System.Collections.Generic.List$1(Bridge.ns('MCGH.Imported.SprunkiStoreConfig')))
  for(var i = 0; i < i3139.length; i += 1) {
    i3138.add(request.d('MCGH.Imported.SprunkiStoreConfig', i3139[i + 0]));
  }
  i3136.Sprunki = i3138
  return i3136
}

Deserializers["MCGH.Imported.SprunkiStoreConfig"] = function (request, data, root) {
  var i3142 = root || request.c( 'MCGH.Imported.SprunkiStoreConfig' )
  var i3143 = data
  i3142.Id = i3143[0]
  i3142.RuLabel = i3143[1]
  i3142.EnLabel = i3143[2]
  i3142.Multiplier = i3143[3]
  i3142.Speed = i3143[4]
  i3142.Price = i3143[5]
  i3142.PriceRuLabel = i3143[6]
  i3142.PriceEnLabel = i3143[7]
  request.r(i3143[8], i3143[9], 0, i3142, 'Morph')
  return i3142
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i3144 = root || request.c( 'TMPro.TMP_Settings' )
  var i3145 = data
  i3144.assetVersion = i3145[0]
  i3144.m_TextWrappingMode = i3145[1]
  i3144.m_enableKerning = !!i3145[2]
  var i3147 = i3145[3]
  var i3146 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.OTL_FeatureTag')))
  for(var i = 0; i < i3147.length; i += 1) {
    i3146.add(i3147[i + 0]);
  }
  i3144.m_ActiveFontFeatures = i3146
  i3144.m_enableExtraPadding = !!i3145[4]
  i3144.m_enableTintAllSprites = !!i3145[5]
  i3144.m_enableParseEscapeCharacters = !!i3145[6]
  i3144.m_EnableRaycastTarget = !!i3145[7]
  i3144.m_GetFontFeaturesAtRuntime = !!i3145[8]
  i3144.m_missingGlyphCharacter = i3145[9]
  i3144.m_ClearDynamicDataOnBuild = !!i3145[10]
  i3144.m_warningsDisabled = !!i3145[11]
  request.r(i3145[12], i3145[13], 0, i3144, 'm_defaultFontAsset')
  i3144.m_defaultFontAssetPath = i3145[14]
  i3144.m_defaultFontSize = i3145[15]
  i3144.m_defaultAutoSizeMinRatio = i3145[16]
  i3144.m_defaultAutoSizeMaxRatio = i3145[17]
  i3144.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i3145[18], i3145[19] )
  i3144.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i3145[20], i3145[21] )
  i3144.m_autoSizeTextContainer = !!i3145[22]
  i3144.m_IsTextObjectScaleStatic = !!i3145[23]
  var i3149 = i3145[24]
  var i3148 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i3149.length; i += 2) {
  request.r(i3149[i + 0], i3149[i + 1], 1, i3148, '')
  }
  i3144.m_fallbackFontAssets = i3148
  i3144.m_matchMaterialPreset = !!i3145[25]
  i3144.m_HideSubTextObjects = !!i3145[26]
  request.r(i3145[27], i3145[28], 0, i3144, 'm_defaultSpriteAsset')
  i3144.m_defaultSpriteAssetPath = i3145[29]
  i3144.m_enableEmojiSupport = !!i3145[30]
  i3144.m_MissingCharacterSpriteUnicode = i3145[31]
  var i3151 = i3145[32]
  var i3150 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Asset')))
  for(var i = 0; i < i3151.length; i += 2) {
  request.r(i3151[i + 0], i3151[i + 1], 1, i3150, '')
  }
  i3144.m_EmojiFallbackTextAssets = i3150
  i3144.m_defaultColorGradientPresetsPath = i3145[33]
  request.r(i3145[34], i3145[35], 0, i3144, 'm_defaultStyleSheet')
  i3144.m_StyleSheetsResourcePath = i3145[36]
  request.r(i3145[37], i3145[38], 0, i3144, 'm_leadingCharacters')
  request.r(i3145[39], i3145[40], 0, i3144, 'm_followingCharacters')
  i3144.m_UseModernHangulLineBreakingRules = !!i3145[41]
  return i3144
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i3154 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i3155 = data
  var i3157 = i3155[0]
  var i3156 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i3157.length; i += 1) {
    i3156.add(request.d('TMPro.TMP_Style', i3157[i + 0]));
  }
  i3154.m_StyleList = i3156
  return i3154
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i3160 = root || request.c( 'TMPro.TMP_Style' )
  var i3161 = data
  i3160.m_Name = i3161[0]
  i3160.m_HashCode = i3161[1]
  i3160.m_OpeningDefinition = i3161[2]
  i3160.m_ClosingDefinition = i3161[3]
  i3160.m_OpeningTagArray = i3161[4]
  i3160.m_ClosingTagArray = i3161[5]
  return i3160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i3162 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i3163 = data
  var i3165 = i3163[0]
  var i3164 = []
  for(var i = 0; i < i3165.length; i += 1) {
    i3164.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i3165[i + 0]) );
  }
  i3162.files = i3164
  i3162.componentToPrefabIds = i3163[1]
  return i3162
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i3168 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i3169 = data
  i3168.path = i3169[0]
  request.r(i3169[1], i3169[2], 0, i3168, 'unityObject')
  return i3168
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i3170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i3171 = data
  var i3173 = i3171[0]
  var i3172 = []
  for(var i = 0; i < i3173.length; i += 1) {
    i3172.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i3173[i + 0]) );
  }
  i3170.scriptsExecutionOrder = i3172
  var i3175 = i3171[1]
  var i3174 = []
  for(var i = 0; i < i3175.length; i += 1) {
    i3174.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i3175[i + 0]) );
  }
  i3170.sortingLayers = i3174
  var i3177 = i3171[2]
  var i3176 = []
  for(var i = 0; i < i3177.length; i += 1) {
    i3176.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i3177[i + 0]) );
  }
  i3170.cullingLayers = i3176
  i3170.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i3171[3], i3170.timeSettings)
  i3170.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i3171[4], i3170.physicsSettings)
  i3170.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i3171[5], i3170.physics2DSettings)
  i3170.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3171[6], i3170.qualitySettings)
  i3170.enableRealtimeShadows = !!i3171[7]
  i3170.enableAutoInstancing = !!i3171[8]
  i3170.enableStaticBatching = !!i3171[9]
  i3170.enableDynamicBatching = !!i3171[10]
  i3170.usePreservativeDynamicBatching = !!i3171[11]
  i3170.lightmapEncodingQuality = i3171[12]
  i3170.desiredColorSpace = i3171[13]
  var i3179 = i3171[14]
  var i3178 = []
  for(var i = 0; i < i3179.length; i += 1) {
    i3178.push( i3179[i + 0] );
  }
  i3170.allTags = i3178
  return i3170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i3182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i3183 = data
  i3182.name = i3183[0]
  i3182.value = i3183[1]
  return i3182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i3186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i3187 = data
  i3186.id = i3187[0]
  i3186.name = i3187[1]
  i3186.value = i3187[2]
  return i3186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i3190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i3191 = data
  i3190.id = i3191[0]
  i3190.name = i3191[1]
  return i3190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i3192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i3193 = data
  i3192.fixedDeltaTime = i3193[0]
  i3192.maximumDeltaTime = i3193[1]
  i3192.timeScale = i3193[2]
  i3192.maximumParticleTimestep = i3193[3]
  return i3192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i3194 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i3195 = data
  i3194.gravity = new pc.Vec3( i3195[0], i3195[1], i3195[2] )
  i3194.defaultSolverIterations = i3195[3]
  i3194.bounceThreshold = i3195[4]
  i3194.autoSyncTransforms = !!i3195[5]
  i3194.autoSimulation = !!i3195[6]
  var i3197 = i3195[7]
  var i3196 = []
  for(var i = 0; i < i3197.length; i += 1) {
    i3196.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i3197[i + 0]) );
  }
  i3194.collisionMatrix = i3196
  return i3194
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i3200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i3201 = data
  i3200.enabled = !!i3201[0]
  i3200.layerId = i3201[1]
  i3200.otherLayerId = i3201[2]
  return i3200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i3202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i3203 = data
  request.r(i3203[0], i3203[1], 0, i3202, 'material')
  i3202.gravity = new pc.Vec2( i3203[2], i3203[3] )
  i3202.positionIterations = i3203[4]
  i3202.velocityIterations = i3203[5]
  i3202.velocityThreshold = i3203[6]
  i3202.maxLinearCorrection = i3203[7]
  i3202.maxAngularCorrection = i3203[8]
  i3202.maxTranslationSpeed = i3203[9]
  i3202.maxRotationSpeed = i3203[10]
  i3202.baumgarteScale = i3203[11]
  i3202.baumgarteTOIScale = i3203[12]
  i3202.timeToSleep = i3203[13]
  i3202.linearSleepTolerance = i3203[14]
  i3202.angularSleepTolerance = i3203[15]
  i3202.defaultContactOffset = i3203[16]
  i3202.autoSimulation = !!i3203[17]
  i3202.queriesHitTriggers = !!i3203[18]
  i3202.queriesStartInColliders = !!i3203[19]
  i3202.callbacksOnDisable = !!i3203[20]
  i3202.reuseCollisionCallbacks = !!i3203[21]
  i3202.autoSyncTransforms = !!i3203[22]
  var i3205 = i3203[23]
  var i3204 = []
  for(var i = 0; i < i3205.length; i += 1) {
    i3204.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i3205[i + 0]) );
  }
  i3202.collisionMatrix = i3204
  return i3202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i3208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i3209 = data
  i3208.enabled = !!i3209[0]
  i3208.layerId = i3209[1]
  i3208.otherLayerId = i3209[2]
  return i3208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i3210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i3211 = data
  var i3213 = i3211[0]
  var i3212 = []
  for(var i = 0; i < i3213.length; i += 1) {
    i3212.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i3213[i + 0]) );
  }
  i3210.qualityLevels = i3212
  var i3215 = i3211[1]
  var i3214 = []
  for(var i = 0; i < i3215.length; i += 1) {
    i3214.push( i3215[i + 0] );
  }
  i3210.names = i3214
  i3210.shadows = i3211[2]
  i3210.anisotropicFiltering = i3211[3]
  i3210.antiAliasing = i3211[4]
  i3210.lodBias = i3211[5]
  i3210.shadowCascades = i3211[6]
  i3210.shadowDistance = i3211[7]
  i3210.shadowmaskMode = i3211[8]
  i3210.shadowProjection = i3211[9]
  i3210.shadowResolution = i3211[10]
  i3210.softParticles = !!i3211[11]
  i3210.softVegetation = !!i3211[12]
  i3210.activeColorSpace = i3211[13]
  i3210.desiredColorSpace = i3211[14]
  i3210.masterTextureLimit = i3211[15]
  i3210.maxQueuedFrames = i3211[16]
  i3210.particleRaycastBudget = i3211[17]
  i3210.pixelLightCount = i3211[18]
  i3210.realtimeReflectionProbes = !!i3211[19]
  i3210.shadowCascade2Split = i3211[20]
  i3210.shadowCascade4Split = new pc.Vec3( i3211[21], i3211[22], i3211[23] )
  i3210.streamingMipmapsActive = !!i3211[24]
  i3210.vSyncCount = i3211[25]
  i3210.asyncUploadBufferSize = i3211[26]
  i3210.asyncUploadTimeSlice = i3211[27]
  i3210.billboardsFaceCameraPosition = !!i3211[28]
  i3210.shadowNearPlaneOffset = i3211[29]
  i3210.streamingMipmapsMemoryBudget = i3211[30]
  i3210.maximumLODLevel = i3211[31]
  i3210.streamingMipmapsAddAllCameras = !!i3211[32]
  i3210.streamingMipmapsMaxLevelReduction = i3211[33]
  i3210.streamingMipmapsRenderersPerFrame = i3211[34]
  i3210.resolutionScalingFixedDPIFactor = i3211[35]
  i3210.streamingMipmapsMaxFileIORequests = i3211[36]
  i3210.currentQualityLevel = i3211[37]
  return i3210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixer"] = function (request, data, root) {
  var i3218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixer' )
  var i3219 = data
  var i3221 = i3219[0]
  var i3220 = []
  for(var i = 0; i < i3221.length; i += 1) {
    i3220.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup', i3221[i + 0]) );
  }
  i3218.groups = i3220
  var i3223 = i3219[1]
  var i3222 = []
  for(var i = 0; i < i3223.length; i += 1) {
    i3222.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot', i3223[i + 0]) );
  }
  i3218.snapshots = i3222
  return i3218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup"] = function (request, data, root) {
  var i3226 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerGroup' )
  var i3227 = data
  i3226.id = i3227[0]
  i3226.childGroupIds = i3227[1]
  i3226.name = i3227[2]
  return i3226
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot"] = function (request, data, root) {
  var i3230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot' )
  var i3231 = data
  i3230.id = i3231[0]
  var i3233 = i3231[1]
  var i3232 = []
  for(var i = 0; i < i3233.length; i += 1) {
    i3232.push( request.d('Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter', i3233[i + 0]) );
  }
  i3230.parameters = i3232
  return i3230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter"] = function (request, data, root) {
  var i3236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Audio.AudioMixerSnapshot+Parameter' )
  var i3237 = data
  i3236.name = i3237[0]
  i3236.value = i3237[1]
  return i3236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i3238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i3239 = data
  i3238.name = i3239[0]
  var i3241 = i3239[1]
  var i3240 = []
  for(var i = 0; i < i3241.length; i += 1) {
    i3240.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i3241[i + 0]) );
  }
  i3238.tos = i3240
  var i3243 = i3239[2]
  var i3242 = []
  for(var i = 0; i < i3243.length; i += 1) {
    i3242.push( i3243[i + 0] );
  }
  i3238.constant = i3242
  i3238.isValid = !!i3239[3]
  i3238.isHuman = !!i3239[4]
  i3238.hasRootMotion = !!i3239[5]
  return i3238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i3246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i3247 = data
  i3246.hash = i3247[0]
  i3246.path = i3247[1]
  return i3246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i3250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i3251 = data
  i3250.weight = i3251[0]
  i3250.vertices = i3251[1]
  i3250.normals = i3251[2]
  i3250.tangents = i3251[3]
  return i3250
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i3252 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i3253 = data
  request.r(i3253[0], i3253[1], 0, i3252, 'm_ObjectArgument')
  i3252.m_ObjectArgumentAssemblyTypeName = i3253[2]
  i3252.m_IntArgument = i3253[3]
  i3252.m_FloatArgument = i3253[4]
  i3252.m_StringArgument = i3253[5]
  i3252.m_BoolArgument = !!i3253[6]
  return i3252
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord"] = function (request, data, root) {
  var i3254 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphAdjustmentRecord' )
  var i3255 = data
  i3254.m_GlyphIndex = i3255[0]
  i3254.m_GlyphValueRecord = request.d('UnityEngine.TextCore.LowLevel.GlyphValueRecord', i3255[1], i3254.m_GlyphValueRecord)
  return i3254
}

Deserializers["TMPro.GlyphAnchorPoint"] = function (request, data, root) {
  var i3256 = root || request.c( 'TMPro.GlyphAnchorPoint' )
  var i3257 = data
  i3256.m_XCoordinate = i3257[0]
  i3256.m_YCoordinate = i3257[1]
  return i3256
}

Deserializers["TMPro.MarkPositionAdjustment"] = function (request, data, root) {
  var i3258 = root || request.c( 'TMPro.MarkPositionAdjustment' )
  var i3259 = data
  i3258.m_XPositionAdjustment = i3259[0]
  i3258.m_YPositionAdjustment = i3259[1]
  return i3258
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i3260 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i3261 = data
  i3260.xPlacement = i3261[0]
  i3260.yPlacement = i3261[1]
  i3260.xAdvance = i3261[2]
  i3260.yAdvance = i3261[3]
  return i3260
}

Deserializers["UnityEngine.TextCore.LowLevel.GlyphValueRecord"] = function (request, data, root) {
  var i3262 = root || request.c( 'UnityEngine.TextCore.LowLevel.GlyphValueRecord' )
  var i3263 = data
  i3262.m_XPlacement = i3263[0]
  i3262.m_YPlacement = i3263[1]
  i3262.m_XAdvance = i3263[2]
  i3262.m_YAdvance = i3263[3]
  return i3262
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

Deserializers.buildID = "7ffbf315-4075-49e1-b91a-e15e0931a489";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"],["UnityEngine","AI","NavMesh","ClearPreUpdateListeners"]],[],[],[["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

