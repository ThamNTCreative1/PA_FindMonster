using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

// Builds Assets/Scenes/BAH_V07.unity from FindTRex: stadium map + 3 sequential morphs, each slot can show any of 15 morphs.
public static class BAHV07SceneBuilder
{
    const string SourceDir = @"E:\Gamew\Brainrot+3D_+Animal+Hunt_1.0_APKPure\Brainrot_Assets_Extracted\15_Brainrots_Trong_Anh";
    const string Root = "Assets/BrainrotAnimalHunt";
    const string BaseScene = "Assets/Scenes/FindTRex.unity";
    public const string ScenePath = "Assets/Scenes/BAH_V07.unity";
    const string MapPrefab = "Assets/_MyAsset/Factory/Map.prefab";

    static readonly string[] Names =
    {
        "Trulimero\nTrulicina", "La Vaca\nSaturno", "Cattatino\nSurpriseinno", "Trenostruzzo\nTurbo 3000", "Bobrito\nBandito",
        "Boneca\nAmbalaby", "Shimpanzini\nBanananini", "Zibra Zubra\nZibralini", "Orcalero\nOrcala", "Pi Pi\nKiwi",
        "Svinino\nBombardino", "Gorillo\nWatermelondrillo", "Lirili\nLarila", "Rhino\nToasterino", "Torrtuginni\nDragonfrutinni"
    };

    [MenuItem("Tools/Brainrot/Import BAH Morphs")]
    public static void ImportMorphs()
    {
        var dirs = Directory.GetDirectories(SourceDir).OrderBy(d => d).ToArray();
        if (dirs.Length != 15) throw new System.Exception("Expected 15 morph folders, found " + dirs.Length);
        foreach (var d in dirs)
        {
            var dest = Root + "/Morphs/" + Path.GetFileName(d);
            Directory.CreateDirectory(dest);
            foreach (var f in Directory.GetFiles(d))
            {
                var t = Path.Combine(dest, Path.GetFileName(f));
                if (!File.Exists(t)) File.Copy(f, t);
            }
        }
        Directory.CreateDirectory(Root + "/Prefabs");
        AssetDatabase.Refresh();

        var shader = AssetDatabase.LoadAssetAtPath<Shader>("Assets/Shader/Universal Render Pipeline_Lit.shader");
        if (shader == null) throw new System.Exception("Missing project shader");
        foreach (var d in Directory.GetDirectories(Root + "/Morphs").OrderBy(x => x))
        {
            var dir = d.Replace('\\', '/');
            string icon = Directory.GetFiles(dir, "icon_2d_*.png").Single().Replace('\\', '/');
            string tex = Directory.GetFiles(dir, "tex_3d_*.png").Single().Replace('\\', '/');
            string obj = Directory.GetFiles(dir, "*.obj").Single().Replace('\\', '/');

            var ti = (TextureImporter)AssetImporter.GetAtPath(icon);
            ti.textureType = TextureImporterType.Sprite; ti.spriteImportMode = SpriteImportMode.Single;
            ti.alphaIsTransparency = true; ti.mipmapEnabled = false; ti.maxTextureSize = 512; ti.SaveAndReimport();
            ti = (TextureImporter)AssetImporter.GetAtPath(tex);
            ti.maxTextureSize = 1024; ti.SaveAndReimport();
            var mi = (ModelImporter)AssetImporter.GetAtPath(obj);
            mi.materialImportMode = ModelImporterMaterialImportMode.None; mi.importAnimation = false; mi.SaveAndReimport();

            string key = Path.GetFileName(dir);
            string matPath = dir + "/" + key + ".mat";
            var mat = AssetDatabase.LoadAssetAtPath<Material>(matPath);
            if (mat == null) { mat = new Material(shader); AssetDatabase.CreateAsset(mat, matPath); }
            var tx = AssetDatabase.LoadAssetAtPath<Texture2D>(tex);
            if (mat.HasProperty("_BaseMap")) mat.SetTexture("_BaseMap", tx);
            if (mat.HasProperty("_MainTex")) mat.SetTexture("_MainTex", tx);
            EditorUtility.SetDirty(mat);

            var model = AssetDatabase.LoadAssetAtPath<GameObject>(obj);
            var root = new GameObject("Morph_" + key);
            var vis = (GameObject)PrefabUtility.InstantiatePrefab(model);
            vis.transform.SetParent(root.transform, false);
            foreach (var r in vis.GetComponentsInChildren<MeshRenderer>(true))
                r.sharedMaterials = Enumerable.Repeat(mat, r.sharedMaterials.Length).ToArray();
            // Normalize: 1 unit tall, feet at origin, centred.
            var b = WorldBounds(vis);
            float fit = 1f / Mathf.Max(0.0001f, b.size.y);
            vis.transform.localScale *= fit;
            b = WorldBounds(vis);
            vis.transform.localPosition -= new Vector3(b.center.x, b.min.y, b.center.z);
            PrefabUtility.SaveAsPrefabAsset(root, Root + "/Prefabs/Morph_" + key + ".prefab");
            Object.DestroyImmediate(root);
        }
        AssetDatabase.SaveAssets();
        Debug.Log("BAH morphs imported: 15 prefabs in " + Root + "/Prefabs");
    }

    [MenuItem("Tools/Brainrot/Create BAH_V07")]
    public static void CreateScene()
    {
        if (File.Exists(ScenePath)) throw new System.Exception("Scene already exists: " + ScenePath);
        var prefabs = Directory.GetFiles(Root + "/Prefabs", "Morph_*.prefab").OrderBy(x => x)
            .Select(p => AssetDatabase.LoadAssetAtPath<GameObject>(p.Replace('\\', '/'))).ToArray();
        var icons = Directory.GetDirectories(Root + "/Morphs").OrderBy(x => x)
            .Select(d => AssetDatabase.LoadAssetAtPath<Sprite>(Directory.GetFiles(d, "icon_2d_*.png").Single().Replace('\\', '/'))).ToArray();
        if (prefabs.Length != 15 || icons.Any(i => i == null)) throw new System.Exception("Run Import BAH Morphs first");

        if (!AssetDatabase.CopyAsset(BaseScene, ScenePath)) throw new System.Exception("Scene copy failed");
        var scene = EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Single);
        var roots = scene.GetRootGameObjects();

        // Map: keep the light, swap the content for the stadium map.
        var map = roots.First(g => g.name == "Map");
        foreach (Transform c in map.transform.Cast<Transform>().ToArray())
            if (c.GetComponent<Light>() == null) Object.DestroyImmediate(c.gameObject);
        var stadium = (GameObject)PrefabUtility.InstantiatePrefab(AssetDatabase.LoadAssetAtPath<GameObject>(MapPrefab), scene);
        stadium.transform.SetParent(map.transform, false);
        var steps = roots.FirstOrDefault(g => g.name == "TRexSteps");
        if (steps != null) Object.DestroyImmediate(steps);

        // Third morph = copy of Morph2.
        var m1 = roots.First(g => g.name == "Morph1");
        var m2 = roots.First(g => g.name == "Morph2");
        var m3 = Object.Instantiate(m2); m3.name = "Morph3";
        SceneManager.MoveGameObjectToScene(m3, scene);
        var morphs = new[] { m1, m2, m3 };

        foreach (var m in morphs) FillSelector(m, prefabs, icons);

        var gc = Object.FindObjectsOfType<GameController>(true).Single();
        var so = new SerializedObject(gc);
        var gifts = so.FindProperty("gifts"); gifts.arraySize = 3;
        for (int i = 0; i < 3; i++) gifts.GetArrayElementAtIndex(i).objectReferenceValue = morphs[i].GetComponent<Gift>();
        so.FindProperty("progressOffset").intValue = 0;
        so.FindProperty("progressTotal").intValue = 3;
        so.FindProperty("sequentialGifts").boolValue = true;
        so.ApplyModifiedPropertiesWithoutUndo();

        var luna = Object.FindObjectsOfType<LunaController>(true).Single();
        so = new SerializedObject(luna);
        so.FindProperty("monsterSelector").objectReferenceValue = m1.GetComponent<MonsterSelector>();
        so.FindProperty("monsterSelector2").objectReferenceValue = m2.GetComponent<MonsterSelector>();
        so.FindProperty("monsterSelector3").objectReferenceValue = m3.GetComponent<MonsterSelector>();
        so.FindProperty("MonsterIndex").intValue = 0;
        so.FindProperty("MonsterIndex2").intValue = 1;
        so.FindProperty("MonsterIndex3").intValue = 2;
        so.FindProperty("ClicksToStore").intValue = 0;
        so.ApplyModifiedPropertiesWithoutUndo();
        for (int i = 0; i < 3; i++) morphs[i].GetComponent<MonsterSelector>().MonsterIndex = i;

        EditorSceneManager.MarkSceneDirty(scene);
        EditorSceneManager.SaveScene(scene);
        Debug.Log("BAH_V07 created. Place Morph1-3 and PlayerSpawn on the stadium map.");
    }

    static void FillSelector(GameObject morph, GameObject[] prefabs, Sprite[] icons)
    {
        var sel = morph.GetComponent<MonsterSelector>();
        var so = new SerializedObject(sel);
        var entries = so.FindProperty("monsters");
        var oldModel = entries.GetArrayElementAtIndex(0).FindPropertyRelative("model").objectReferenceValue as GameObject;
        var parent = oldModel.transform.parent;
        bool wasActive = oldModel.activeSelf; oldModel.SetActive(true);
        var ob = WorldBounds(oldModel);
        oldModel.SetActive(wasActive);
        float height = ob.size.y;
        Vector3 feet = new Vector3(ob.center.x, ob.min.y, ob.center.z);
        var rot = oldModel.transform.rotation;
        foreach (Transform c in parent.Cast<Transform>().ToArray()) Object.DestroyImmediate(c.gameObject);

        entries.arraySize = prefabs.Length;
        for (int i = 0; i < prefabs.Length; i++)
        {
            var go = (GameObject)PrefabUtility.InstantiatePrefab(prefabs[i], morph.scene);
            go.transform.SetParent(parent, false);
            go.transform.position = feet; go.transform.rotation = rot;
            go.transform.localScale = Vector3.one * (height / Mathf.Max(0.0001f, parent.lossyScale.y));
            foreach (var t in go.GetComponentsInChildren<Transform>(true)) t.gameObject.layer = morph.layer;
            go.SetActive(i == 0);
            var e = entries.GetArrayElementAtIndex(i);
            e.FindPropertyRelative("displayName").stringValue = Names[i];
            e.FindPropertyRelative("model").objectReferenceValue = go;
            e.FindPropertyRelative("icon").objectReferenceValue = icons[i];
        }
        so.ApplyModifiedPropertiesWithoutUndo();
    }

    static Bounds WorldBounds(GameObject go)
    {
        var rs = go.GetComponentsInChildren<Renderer>(true);
        if (rs.Length == 0) return new Bounds(go.transform.position, Vector3.zero);
        var b = rs[0].bounds;
        foreach (var r in rs) b.Encapsulate(r.bounds);
        return b;
    }
}
