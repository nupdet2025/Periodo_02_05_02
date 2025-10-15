gdjs.Intro_9502Code = {};
gdjs.Intro_9502Code.localVariables = [];
gdjs.Intro_9502Code.GDbtn_9595jogarObjects1= [];
gdjs.Intro_9502Code.GDbtn_9595jogarObjects2= [];
gdjs.Intro_9502Code.GDpainel_959501Objects1= [];
gdjs.Intro_9502Code.GDpainel_959501Objects2= [];
gdjs.Intro_9502Code.GDBackgroundObjects1= [];
gdjs.Intro_9502Code.GDBackgroundObjects2= [];
gdjs.Intro_9502Code.GDbtn_9595reloadObjects1= [];
gdjs.Intro_9502Code.GDbtn_9595reloadObjects2= [];
gdjs.Intro_9502Code.GDAcertoObjects1= [];
gdjs.Intro_9502Code.GDAcertoObjects2= [];
gdjs.Intro_9502Code.GDCursorObjects1= [];
gdjs.Intro_9502Code.GDCursorObjects2= [];


gdjs.Intro_9502Code.asyncCallback14362100 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Intro_9502Code.localVariables);
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\audios\\Voz_02.mp3", 2, false, 200, 1);
}gdjs.Intro_9502Code.localVariables.length = 0;
}
gdjs.Intro_9502Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Intro_9502Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Intro_9502Code.asyncCallback14362100(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.Intro_9502Code.asyncCallback14363676 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Intro_9502Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena_01", false);
}gdjs.Intro_9502Code.localVariables.length = 0;
}
gdjs.Intro_9502Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Intro_9502Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Intro_9502Code.asyncCallback14363676(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.Intro_9502Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.Intro_9502Code.GDCursorObjects1);
{for(var i = 0, len = gdjs.Intro_9502Code.GDCursorObjects1.length ;i < len;++i) {
    gdjs.Intro_9502Code.GDCursorObjects1[i].hide();
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.isMobile());
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.Intro_9502Code.GDCursorObjects1);
{for(var i = 0, len = gdjs.Intro_9502Code.GDCursorObjects1.length ;i < len;++i) {
    gdjs.Intro_9502Code.GDCursorObjects1[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.Intro_9502Code.GDCursorObjects1.length ;i < len;++i) {
    gdjs.Intro_9502Code.GDCursorObjects1[i].hide(false);
}
}{gdjs.evtsExt__PauseFocusLost__Active.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Intro_9502Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_jogar"), gdjs.Intro_9502Code.GDbtn_9595jogarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Intro_9502Code.GDbtn_9595jogarObjects1.length;i<l;++i) {
    if ( gdjs.Intro_9502Code.GDbtn_9595jogarObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.Intro_9502Code.GDbtn_9595jogarObjects1[k] = gdjs.Intro_9502Code.GDbtn_9595jogarObjects1[i];
        ++k;
    }
}
gdjs.Intro_9502Code.GDbtn_9595jogarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\btn_press.mp3", false, 60, 1);
}{gdjs.evtTools.sound.fadeSoundVolume(runtimeScene, 2, 0, 0.5);
}{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 2);
}
{ //Subevents
gdjs.Intro_9502Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_reload"), gdjs.Intro_9502Code.GDbtn_9595reloadObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Intro_9502Code.GDbtn_9595reloadObjects1.length;i<l;++i) {
    if ( gdjs.Intro_9502Code.GDbtn_9595reloadObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.Intro_9502Code.GDbtn_9595reloadObjects1[k] = gdjs.Intro_9502Code.GDbtn_9595reloadObjects1[i];
        ++k;
    }
}
gdjs.Intro_9502Code.GDbtn_9595reloadObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\audios\\Voz_02.mp3", 2, false, 80, 1);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Intro_9502Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Intro_9502Code.GDbtn_9595jogarObjects1.length = 0;
gdjs.Intro_9502Code.GDbtn_9595jogarObjects2.length = 0;
gdjs.Intro_9502Code.GDpainel_959501Objects1.length = 0;
gdjs.Intro_9502Code.GDpainel_959501Objects2.length = 0;
gdjs.Intro_9502Code.GDBackgroundObjects1.length = 0;
gdjs.Intro_9502Code.GDBackgroundObjects2.length = 0;
gdjs.Intro_9502Code.GDbtn_9595reloadObjects1.length = 0;
gdjs.Intro_9502Code.GDbtn_9595reloadObjects2.length = 0;
gdjs.Intro_9502Code.GDAcertoObjects1.length = 0;
gdjs.Intro_9502Code.GDAcertoObjects2.length = 0;
gdjs.Intro_9502Code.GDCursorObjects1.length = 0;
gdjs.Intro_9502Code.GDCursorObjects2.length = 0;

gdjs.Intro_9502Code.eventsList2(runtimeScene);
gdjs.Intro_9502Code.GDbtn_9595jogarObjects1.length = 0;
gdjs.Intro_9502Code.GDbtn_9595jogarObjects2.length = 0;
gdjs.Intro_9502Code.GDpainel_959501Objects1.length = 0;
gdjs.Intro_9502Code.GDpainel_959501Objects2.length = 0;
gdjs.Intro_9502Code.GDBackgroundObjects1.length = 0;
gdjs.Intro_9502Code.GDBackgroundObjects2.length = 0;
gdjs.Intro_9502Code.GDbtn_9595reloadObjects1.length = 0;
gdjs.Intro_9502Code.GDbtn_9595reloadObjects2.length = 0;
gdjs.Intro_9502Code.GDAcertoObjects1.length = 0;
gdjs.Intro_9502Code.GDAcertoObjects2.length = 0;
gdjs.Intro_9502Code.GDCursorObjects1.length = 0;
gdjs.Intro_9502Code.GDCursorObjects2.length = 0;


return;

}

gdjs['Intro_9502Code'] = gdjs.Intro_9502Code;
