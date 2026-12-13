import test from 'node:test';
import assert from 'node:assert/strict';
import {CLASSIC,SHICHEN,shichenAt,fiveYingAt,breathsAt,teachingPosition,lengthLedger} from './fifty-ying.mjs';
test('《脉度》：12正经双侧138尺 + 跷脉15尺 + 任督9尺 = 162尺',()=>{
 const x=lengthLedger(); assert.equal(x.bilateralCun,1380);assert.equal(x.totalCun,1620);
 assert.equal(x.balanced,true); assert.equal(SHICHEN.length,12);
});
test('十二时辰跨午夜：23:00至01:00子时；09:00至11:00巳时',()=>{
 assert.equal(shichenAt(23*3600).branch,'子');assert.equal(shichenAt(0).branch,'子');
 assert.equal(shichenAt(3600).branch,'丑');assert.equal(shichenAt(9*3600).id,'SP');
 assert.equal(shichenAt(11*3600).id,'HT');
 assert.equal(shichenAt(10*3600).fraction,0.5);
});
test('一日50周、一周270息、0.9375寸每秒',()=>{
 assert.equal(CLASSIC.cunPerCircuit/CLASSIC.cunPerBreath,270);
 assert.equal(CLASSIC.breathPerDay,13500);
 assert.equal(fiveYingAt(43200).wholeCircuits,25);
 assert.equal(fiveYingAt(43200).cunPerSecond,0.9375);
});
test('相位只能改变理论位置；不推定当前经脉穴位',()=>{
 const x=fiveYingAt(6000,{offsetSeconds:1200});
 assert.equal(x.expectedChannel,null);assert.equal(x.expectedPoint,null);
 assert.notEqual(x.currentCircuitCun,fiveYingAt(6000,{offsetSeconds:0}).currentCircuitCun);
});
test('逐息模型改变呼吸频率后并不恒等于50周',()=>{
 assert.equal(breathsAt(9.375).hypotheticalCircuitsPerDay,50);
 assert.ok(breathsAt(16).hypotheticalCircuitsPerDay>80);
 assert.throws(()=>breathsAt(0),RangeError);
});
test('穴位候选路径严格按照累计弧长排序',()=>{
 const pts=[{code:'SP1',name:'隐白',ratio:0},{code:'SP2',name:'大都',ratio:.13},{code:'SP3',name:'太白',ratio:1}];
 const x=teachingPosition(.2,pts);assert.equal(x.from.code,'SP2');
 assert.equal(x.realQiLocationVerified,false);assert.equal(x.positionKind,'candidate-geometry-only');
 assert.throws(()=>teachingPosition(.2,[pts[0],pts[0]]));
});
