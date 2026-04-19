HashMap<Character,Integer> hm=new HashMap<>();
       int i=0;
       int rel=0;
       int max=-1;
       if(str.equals("")){
        return 0;
       }
       for(i=0;i<str.length();i++){
          Character ch=str.charAt(i);
          while(hm.containsKey(ch)){
             Character disc=str.charAt(rel);
             hm.put(disc,hm.get(disc)-1);
             if(hm.get(disc)==0){
                hm.remove(disc);
             }
             rel++;

          }
          hm.put(ch,1);
         // max=Math.max(i-rel+1,max);
         sum=sum+(i-rel+1);
       }
       return max;
       