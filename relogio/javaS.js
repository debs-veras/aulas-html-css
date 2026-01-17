var seg = 0;
var min = 0;
var hora=0;
	var tempo = setInterval('segundos()',1000);
      function segundos(){
		   document.getElementById('p').innerHTML= hora+":"+min+":"+seg;
	       seg ++;
		   if(seg == 60){
			   min++;
			   seg=0;
		   }
		    else if(min == 60){
				min= 0;
			    hora++;
			}
	  }


		  
	