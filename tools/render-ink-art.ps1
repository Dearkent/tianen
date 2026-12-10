param([string]$Out)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $Out | Out-Null
function C([int]$a,[int]$r,[int]$g,[int]$b){[Drawing.Color]::FromArgb($a,$r,$g,$b)}
function Brush($a,$r,$g,$b){New-Object Drawing.SolidBrush (C $a $r $g $b)}
function Pen($a,$r,$g,$b,$w){$p=New-Object Drawing.Pen ((C $a $r $g $b)),([single]$w);$p.StartCap='Round';$p.EndCap='Round';$p}
function Leaf($g,$x,$y,$angle,$len,$wid,$r,$gr,$b,$alpha){
 $st=$g.Save();$g.TranslateTransform([single]$x,[single]$y);$g.RotateTransform([single]$angle)
 $p=New-Object Drawing.Drawing2D.GraphicsPath
 $p.AddBezier(0,0,($len*.22),(-$wid*.95),($len*.75),(-$wid*.55),$len,0)
 $p.AddBezier($len,0,($len*.72),($wid*.68),($len*.22),($wid*.48),0,0)
 $p.CloseFigure();$br=Brush $alpha $r $gr $b;$g.FillPath($br,$p);$br.Dispose();$p.Dispose()
 $q=Pen 75 39 63 47 1.1;$g.DrawBezier($q,0,0,($len*.35),(-$wid*.12),($len*.7),($wid*.04),$len,0);$q.Dispose();$g.Restore($st)
}
function Wash($g,$x,$y,$w,$h,$r,$gr,$b,$a,$rng){
 for($i=0;$i -lt 22;$i++){ $br=Brush ([int]($a/8)) $r $gr $b; $g.FillEllipse($br,[single]($x+$rng.Next(-10,11)),[single]($y+$rng.Next(-8,9)),[single]($w+$rng.Next(-10,11)),[single]($h+$rng.Next(-6,7)));$br.Dispose() }
}
function Make($name,$kind){
 $rng=New-Object Random 1267
 $bmp=New-Object Drawing.Bitmap 520,640
 $g=[Drawing.Graphics]::FromImage($bmp);$g.SmoothingMode='AntiAlias';$g.Clear((C 255 247 245 239))
 for($i=0;$i -lt 3000;$i++){ $br=Brush ($rng.Next(5,19)) 101 100 82;$g.FillEllipse($br,$rng.Next(0,520),$rng.Next(0,640),$rng.Next(1,3),$rng.Next(1,3));$br.Dispose()}
 if($kind -eq 'landscape'){
  Wash $g 320 60 110 110 188 117 75 80 $rng
  for($layer=0;$layer -lt 5;$layer++){
   $y=260+$layer*65;$p=New-Object Drawing.Drawing2D.GraphicsPath;$p.AddBezier(-20,$y+130,90,$y-110,115,$y-140,208,$y+5);$p.AddBezier(208,$y+5,255,$y-150,340,$y-100,365,$y+10);$p.AddBezier(365,$y+10,430,$y-88,500,$y-60,540,$y+30);$p.AddLine(540,$y+30,540,640);$p.AddLine(540,640,-20,640);$p.CloseFigure()
   $br=Brush (30+$layer*12) (76-$layer*6) (117-$layer*7) (103-$layer*6);$g.FillPath($br,$p);$br.Dispose();$p.Dispose()
  }
  for($i=0;$i -lt 22;$i++){ $x=$rng.Next(10,500);$y=$rng.Next(410,590);$p=Pen 42 38 63 49 ($rng.Next(1,4));$g.DrawLine($p,$x,$y,$x+($rng.Next(15,80)),$y-($rng.Next(2,7)));$p.Dispose()}
 }elseif($kind -eq 'tea'){
  Wash $g 90 460 350 100 85 104 83 100 $rng
  $p=New-Object Drawing.Drawing2D.GraphicsPath;$p.AddBezier(110,270,130,470,350,510,420,270);$p.AddBezier(420,270,345,220,175,220,110,270);$p.CloseFigure();$br=Brush 190 139 169 146;$g.FillPath($br,$p);$br.Dispose()
  $q=Pen 110 48 83 66 3;$g.DrawPath($q,$p);$q.Dispose();$p.Dispose()
  $br=Brush 220 202 214 181;$g.FillEllipse($br,110,220,310,105);$br.Dispose();$br=Brush 170 154 123 62;$g.FillEllipse($br,143,239,245,68);$br.Dispose()
  for($i=0;$i -lt 3;$i++){ $q=Pen 48 105 122 103 4;$g.DrawBezier($q,(210+$i*28),220,(170+$i*35),175,(260+$i*15),125,(230+$i*22),65);$q.Dispose()}
  for($i=0;$i -lt 5;$i++){ Leaf $g (70+$i*27) (495-$i*8) (-35+$i*17) 90 18 55 95 63 130 }
 }else{
  $q=Pen 180 48 57 39 8;$g.DrawBezier($q,490,630,390,400,260,230,210,60);$q.Dispose()
  $q=Pen 110 92 82 55 2;$g.DrawBezier($q,484,630,380,400,265,220,215,60);$q.Dispose()
  for($i=0;$i -lt 12;$i++){ $y=100+$i*38;$x=210+$i*20;$dir=if($i%2 -eq 0){-145}else{-28};$n=$rng.Next(55,115);Leaf $g $x $y $dir $n ($rng.Next(10,24)) ($rng.Next(46,96)) ($rng.Next(77,125)) ($rng.Next(50,82)) ($rng.Next(110,210)) }
  if($kind -eq 'botanical'){foreach($xy in @(@(214,91),@(267,202),@(326,309),@(405,430))){$x=$xy[0];$y=$xy[1];for($i=0;$i -lt 5;$i++){$st=$g.Save();$g.TranslateTransform([single]$x,[single]$y);$g.RotateTransform([single]($i*72));$br=Brush 125 165 70 61;$g.FillEllipse($br,-15,-34,30,45);$br.Dispose();$g.Restore($st)};$br=Brush 230 194 148 70;$g.FillEllipse($br,$x-6,$y-6,12,12);$br.Dispose()}}
  else{for($i=0;$i -lt 6;$i++){Leaf $g 390 585 (-160+$i*18) ($rng.Next(160,320)) 9 36 65 48 160}}
 }
 $g.Dispose();$bmp.Save((Join-Path $Out $name),[Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()
}
Make 'botanical.png' 'botanical'
Make 'landscape.png' 'landscape'
Make 'tea.png' 'tea'
Make 'orchid.png' 'orchid'
