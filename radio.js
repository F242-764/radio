class player{
    constructor(){
        var heighMain=document.getElementById("player");
        heighMain.style.height=screen.height+"px";
        if(screen.width<500){//ليكون متجاوب مع جميع الاجهز
            heighMain.style.width=screen.width+"px";
        }
        var heightDiv=document.getElementById("content");
        heightDiv.style.height=screen.height-300+"px";
    }
}
onload = new  player();
//class buttons


class Audio_player{
    constructor(){
        this.audio_file= document.getElementById("audio_file");
        this.title_audio=document.getElementById("title_audio");
         this.playa=document.getElementById("play-a");
         this.isplay;
         this.playa.addEventListener("click", ()=>{
            this.playa_pause();
         });
          this.playa_pause();
          this.names_radio=[];           
               this.names_radio[0]="البهجة ";
               this.names_radio[1]="أدرار";
               this.names_radio[2]="الشلف";
               this.names_radio[3]="ام البواقي ";
               this.names_radio[4]="باتنة"
               this.names_radio[5]="البليدة";
               this.names_radio[6]="تمنراست ";
               this.names_radio[7]="الجزائر العاصمة";
               this.names_radio[8]="سعيدة";
          this.source_audio=[];
              this.source_audio[0]="https://webradio.tda.dz/ElBahdja_64K.mp3";
              this.source_audio[1]="https://my.radioalgerie.dz/player/adrar.html";
              this.source_audio[2]="https://webradio.tda.dz/Chlef_64K.mp3";
              this.source_audio[3]="https://webradio.tda.dz/OumBouaghi_64K.mp3";
              this.source_audio[4]="https://my.radioalgerie.dz/player/batna.html";
              this.source_audio[5]="https://webradio.tda.dz/Blida_64K.mp3";
              this.source_audio[6]="https://my.radioalgerie.dz/player/tamanrasset.html";
              this.source_audio[7]="https://my.radioalgerie.dz/player/bahdja.html";
              this.source_audio[8]="https://webradio.tda.dz/Saida_64K.mp3";
                this.server=0;
                this.setResource();
                document.getElementById("next").addEventListener("click",()=>{
                  if(this.server<this.source_audio.length-1){
                    ++this.server;
                    this.isplay=false;
                  }
                  else{
                    this.server=0;
                  }
                  localStorage.setItem("SAVE-POSITION",this.server);
                  this.setResource();
                });
                 document.getElementById("last").addEventListener("click",()=>{
                   if(this.server> 0){
                    --this.server;
                     this.isplay=false;
                  }else{
                    this.server=this.source_audio.length-1;
                  }
                   localStorage.setItem("SAVE-POSITION",this.server);
                  this.setResource()
                });

       
    }
    setResource(){
        if(localStorage.getItem("SAVE-POSITION")!=null){
            this.server=localStorage.getItem("SAVE-POSITION");
        }
        this.audio_file.src=this.source_audio[this.server];
        this.title_audio.innerHTML= this.names_radio[this.server];
        this.playa_pause();
    }
    playa_pause(){
if(this.isplay==false){
    this.playa.src="Stop.png";
     this.audio_file.play();
     this.isplay=true;
}
else{
     this.playa.src="Play.png";
    this.audio_file.pause();
    this.isplay=false;

}
    }

}
onload=new Audio_player();
