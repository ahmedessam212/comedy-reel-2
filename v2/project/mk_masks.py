import numpy as np, cv2, os, sys
from rembg import new_session, remove
s=new_session('u2net_human_seg',providers=['CPUExecutionProvider'])
ranges=[(764,1000),(482,559),(1081,1245),(0,92),(142,295),(367,411)]
out='/home/claude/proj/remotion/public/masks'
for a,b in ranges:
    for n in range(a,b+1):
        p=f'{out}/m_{n:04d}.png'
        if os.path.exists(p): continue
        im=cv2.imread(f'fr540/f_{n:04d}.jpg')
        m=np.array(remove(im[:,:,::-1],session=s,only_mask=True)).astype(np.float32)/255
        m=cv2.resize(m,(1080,1920),interpolation=cv2.INTER_CUBIC); m=cv2.GaussianBlur(m,(0,0),1.4)
        m=np.clip((m-0.3)/0.4,0,1); m=m*m*(3-2*m)
        cv2.imwrite(p,(m*255).astype(np.uint8))
    print('range done',a,b,flush=True)
