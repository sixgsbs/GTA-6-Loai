function plane(c,t){const g=new T.Group,o={metalness:.5,roughness:.3},n=[9,6,9,14][t];S.add(g);
cyl(.8,.45,n,c,0,1.6,0,g,o).rotation.x=P/2;ball(.8,0x1d3557,0,1.6,n/2,g,o).scale.z=t==2?3:2;
if(t==2)mesh(new T.ExtrudeGeometry(new T.Shape([[-5,-4],[5,-4],[0,2]].map(a=>new T.Vector2(...a))),{depth:.15,bevelEnabled:false}),c,0,1.6,0,g,o).rotation.x=P/2;
else box([11,10,0,16][t],.18,1.8,c,0,t==1?2.4:1.4,0,g,o);
box(4,.15,1,c,0,1.7,.5-n/2,g,o);box(.15,1.8,1.2,0xd00000,0,2.7,.5-n/2,g);
for(const x of[[-2.5,2.5],[],[-.8,.8],[-5,-2.5,2.5,5]][t])cyl(.4,.4,1.6,0x333333,x,1,t==2?-3.5:.3,g,o).rotation.x=P/2;
for(const x of[-1.2,1.2])box(.25,1,.25,0x111111,x,.5,0,g);
if(t==1)g.prop=box(3,.25,.1,0x111111,0,1.6,n/2+1.7,g);return g}

