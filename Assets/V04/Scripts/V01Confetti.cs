using UnityEngine;
using UnityEngine.UI;

// Paper confetti drawn on the canvas, so it also shows above the popups.
public class V01Confetti : MonoBehaviour
{
    [SerializeField] public Color[] colors;
    [SerializeField] public int piecesPerShot=80;
    const float Drag=2.4f;
    class Piece
    {
        public RectTransform body;
        public Image image;
        public Vector2 from, reach;
        public float start=-1, life, spin, flip, sway;
    }
    Piece[] pieces;
    int next;

    // Two cannons, one in each bottom corner.
    public void Fire()
    {
        if(pieces==null)Build();
        gameObject.SetActive(true);
        // The parent canvas is always active, so its size is valid on the first frame.
        Vector2 size=((RectTransform)transform.parent).rect.size;
        for(int i=0;i<piecesPerShot;i++)
        {
            Piece p=pieces[next];
            next=(next+1)%pieces.Length;
            float side=i%2==0 ? -1 : 1;
            p.from=new Vector2(side*size.x*.52f,-size.y*.42f);
            p.reach=new Vector2(-side*size.x*Random.Range(.05f,.95f),size.y*Random.Range(.55f,1.15f));
            p.start=Time.time+Random.Range(0f,.12f);
            p.life=Random.Range(2.4f,3.6f);
            p.spin=Random.Range(-260f,260f);
            p.flip=Random.Range(5f,11f);
            p.sway=Random.Range(0f,6.28f);
            p.body.sizeDelta=new Vector2(Random.Range(22f,36f),Random.Range(36f,56f));
            p.image.color=colors[Random.Range(0,colors.Length)];
        }
    }
    void Build()
    {
        // Room for two overlapping shots.
        pieces=new Piece[piecesPerShot*2];
        for(int i=0;i<pieces.Length;i++)
        {
            GameObject item=new GameObject("Paper",typeof(RectTransform));
            item.layer=gameObject.layer;
            item.transform.SetParent(transform,false);
            Piece p=new Piece();
            p.body=(RectTransform)item.transform;
            // Luna creates runtime RectTransforms anchored to the bottom left corner, Unity to the centre.
            p.body.anchorMin=p.body.anchorMax=p.body.pivot=new Vector2(.5f,.5f);
            p.body.anchoredPosition=Vector2.zero;
            p.image=item.AddComponent<Image>();
            p.image.raycastTarget=false;
            p.image.enabled=false;
            pieces[i]=p;
        }
    }
    void Update()
    {
        if(pieces==null)return;
        float fall=((RectTransform)transform.parent).rect.height*.42f;
        bool alive=false;
        foreach(Piece p in pieces)
        {
            if(p.start<0)continue;
            alive=true;
            float t=Time.time-p.start;
            if(t<0)continue;
            if(t>=p.life){p.start=-1;p.image.enabled=false;continue;}
            // Fast launch slowed by air, then a steady flutter down.
            float launch=1-Mathf.Exp(-Drag*t);
            float drop=fall*(t-launch/Drag);
            Vector2 point=p.from+p.reach*launch+Vector2.down*drop;
            point.x+=26*Mathf.Sin(t*3+p.sway)*launch;
            p.body.anchoredPosition=point;
            p.body.localRotation=Quaternion.Euler(0,0,p.sway*57+p.spin*t);
            p.body.localScale=new Vector3(1,Mathf.Cos(t*p.flip+p.sway),1);
            Color c=p.image.color;
            c.a=Mathf.Clamp01((p.life-t)/.5f);
            p.image.color=c;
            if(!p.image.enabled)p.image.enabled=true;
        }
        if(!alive)gameObject.SetActive(false);
    }
}
