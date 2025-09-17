import React, { useState } from 'react';
import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ImageBackground ,View, Pressable, Image} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator} from '@react-navigation/stack';


// set the image background 
// user see the intro screen and their option
// allow to press and it navigate to another screen that its command to do
// Their are two options where the user have to choose and will sent them other screen 
function IntroScreenMedicationChatbot({navigation}) {
  return (
    <View style ={{flex: 2}}>
      <ImageBackground
        source={require('./assets/design/mood.png')}
        style={{ width:'100%', height:'100%'}}>
        <View>
          <Pressable onPress= {() => navigation.navigate('Chatbot Medication AI')}>
            <Text style={{color:'powderblue',fontSize:20, fontWeight:'bold',textAlign:'center'}}>
              Press me to go to Chatbot Medication AI
            </Text>
          </Pressable>
          <View>
            <Pressable onPress= {() => navigation.navigate('Diabetes')}>
              <Text style={{color:'springgreen', fontSize:20, fontWeight:'bold', textAlign:'center'}}> {'\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n'}
              Press me to go to diabetes Chatbot
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
    
  );
}
// Display image background where the user see a design that respent Chatbot Medication AI
// Welcome the user and let them know what this app mostly about
// It allow the user to press the text to schedule their medication reminder
// Still is work with the alarm probably later on you will can see it
function Schedule_Medication({navigation}){
  return(
    <View style = {{flex:3}}>
      <ImageBackground source ={require('./assets/design/Chatbot_medication_AI.png')} style={{width:'100%', height:'100%'}}>
        <Text style={{textAlign:'center',fontSize:17,fontStyle:'italic', fontWeight:'400'}}>{'\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n'}
          Welcome to Chatbot Medication AI; this app will remind you to take your medication and allow you to chat with Chatbot Medication AI.
          Sometimes we forget important things; however, this why you need to use Chatbot Medication AI to help with your health.
        </Text>
        <View>
          <Pressable onPress= {() => navigation.navigate('medication Alert')}>
            <Text style={{color:'black', fontSize:18, fontWeight:'bold', textAlign:'center'}}> {'\n\n\n\n'}
              Press me to go to Schedule your medication reminder
            </Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}
// This will display a image background with a gif and its work to advance for future user to schedule the alarm.
function MainScreenAlarmSystem({navigation}){
  return(
    <View style = {{felx: 1}}>
      <Text style={{fontSize:20, color: 'midnightblue', fontWeight:'800'}}>Welcome to Schedule alarm for your medication</Text>
      <ImageBackground source={require('./assets/design/sandibell.gif')} style={{width:416,height:476}}></ImageBackground>
    </View>
  
  );
  
}
// This is diabetes chatbot 2nd option where the user see the intro screen when they open the application
// Welcome the user for choosing 2nd options
// this allow the user to press the text if they have Type 1 Diabetes or Type 2 Diabetes 
// Will change the screen for the user
function Diabetes({navigation}){
  return(
    <View style={{flex:1, backgroundColor:'cornflowerblue'}}>
      <Text style={{fontSize:20, color: 'black', fontWeight:'800', textAlign:'center'}}>{'\n'}
      Welcome to Diabetes Chatbot
      </Text>
      <Pressable onPress= {() => navigation.navigate('Type 1 Diabetes')}>
          <Text style={{color:'aliceblue', fontSize:18, textAlign:'center', fontWeight:'bold'}}> {'\n\n'}
              Press me if you are Type 1 Diabetes
          </Text>
        </Pressable>
        <Pressable onPress= {() => navigation.navigate('Type 2 Diabetes')}>
          <Text style={{color:'darkorange', fontWeight:'bold',fontSize:18, textAlign:'center'}}> {'\n'}
              Press me if you are Type 2 Diabetes
          </Text>
        </Pressable>
    </View>
  );
}
// This only for user that has Type 1 diabetes
// This provided what the user are expect from their choice
// and will sent the user if they want the chatbot remind to take their mediction they are using. 
function Type1diabetes({navigation}){
  return(
    <View style={{flex:1, backgroundColor:'darkseagreen'}}>
      <Text style={{fontSize:20, color: 'black', fontStyle:'italic', textAlign:'center'}}>{'\n'}
        This will help for the Chatbot and provided you more information about your health Type 1 diabetes. 
        Take care of your health and take your medication. Also, if you need a reminder to take your medication use Chatbot Medication AI.
        This chatbot will be your friend to talk and even advice you how to take care if have Type 1 diabetes. 
        Would advice you if don't have Type 1 diabetes do not use it and its only for Type 1 diabetes.
        Contact your doctor if need their medical advice. 
      </Text>
      <Pressable onPress= {() => navigation.navigate('Chatbot Medication AI')}>
        <Text style={{color:'darkorange', fontWeight:'bold',fontSize:18, textAlign:'center'}}> {'\n'}
          Press me if you want to use Chatbot Medication AI
        </Text>
      </Pressable>
    </View>
  );
}


// This only for user that has Type 2 diabetes
// This provided what the user are expect from their choice
// and will sent the user if they want the chatbot remind to take their mediction they are using. 
function Type2diabetes({navigation}){
  return(
    <View style={{flex:1, backgroundColor:'darkseagreen'}}>
      <Text style={{fontSize:20, color: 'black', fontStyle:'italic', textAlign:'center'}}>{'\n'}
        This will help for the Chatbot and provided you more information about your health Type 2 diabetes. 
        Take care of your health and take your medication. Also, if you need a reminder to take your medication use Chatbot Medication AI.
        This chatbot will be your friend to talk and even advice you how to take care if have Type 2 diabetes.
        Would advice you if don't have Type 2 diabetes don't use it and its only for Type 2 diabetes.
        Contact your doctor if need their medical advice. 
      </Text>
      <Pressable onPress= {() => navigation.navigate('Chatbot Medication AI')}>
        <Text style={{color:'darkorange', fontWeight:'bold',fontSize:18, textAlign:'center'}}> {'\n'}
          Press me if you want to use Chatbot Medication AI
        </Text>
      </Pressable>
    </View>
  );
}

// Create our navigator component
const Stack = createStackNavigator();
// function of the App 
function App() {
  return(
    // NavigationContainer is responsible for managing your app state and linking your top-level navigator to the app environment.
    // StackNavigator provides a way for your app to transition between screens where each new screen is placed on top of a stack. 
    // Allow me to manage my other functions for navigation.
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main Chatbot Medication AI & Diabetes Chatbot">
        <Stack.Screen name="Main Chatbot Medication AI & Diabetes Chatbot" component={IntroScreenMedicationChatbot}/>
        <Stack.Screen name="Chatbot Medication AI" component={Schedule_Medication} />
        <Stack.Screen name="medication Alert" component={MainScreenAlarmSystem}/>
        <Stack.Screen name="Diabetes"component={Diabetes}/>
        <Stack.Screen name="Type 1 Diabetes"component={Type1diabetes}/> 
        <Stack.Screen name="Type 2 Diabetes" component={Type2diabetes}/>
      </Stack.Navigator>
    </NavigationContainer>
  );

}


export default App;