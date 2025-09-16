import { NewAppScreen } from '@react-native/new-app-screen';
import { Pressable, StatusBar, StyleSheet, Text, View, TextInput, FlatList } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import Snackbar from 'react-native-snackbar';

import { currencyByRupee } from './constant';
import CurrencyButton from './components/CurrencyButton';

// Add Currency type if not imported
type Currency = {
  name: string;
  symbol: string;
  value: number;
};

function App() {
  const [inputvalue, setinputvalue] = useState('');
  const [resultvalue, setresultvalue] = useState('');
  const [targetCurrency, settargetCurrency] = useState('');

  const buttonPressed = (targetValue: Currency) => {
    if (!inputvalue) {
      return Snackbar.show({
        text: "Enter a value to convert",
        backgroundColor: "#EA7773",
        textColor: "#000000"
      });
    }
    const inputAmount = parseFloat(inputvalue);
    if (isNaN(inputAmount)) {
      return Snackbar.show({
        text: "Enter a valid number",
        backgroundColor: "#EA7553",
        textColor: "#000000"
      });
    }
    const convertedValue = inputAmount * targetValue.value;
    const result = `${targetValue.symbol} ${convertedValue.toFixed(2)}`;
    setresultvalue(result);
    settargetCurrency(targetValue.name);
  };

  return (
    <>
      <StatusBar
       />
       <View style={styles.container}>
        <View  style={styles.topContainer}>
        <View  style={styles.rupeesContainer}>
          <Text style={styles.rupee}>₹</Text>
          <TextInput
          style={styles.inputAmountField}
          maxLength={14}
          value={inputvalue}
          clearButtonMode='always'
          onChangeText={setinputvalue}
          keyboardType='number-pad'
          placeholder='Enter Amount In Rupee'
          />
        </View>
        {resultvalue && (
          <Text style={styles.resultTxt}>{resultvalue}</Text>
        )}
        </View>
        <View style={styles.bottomContainer}>
          <FlatList
          numColumns={3}
          data={currencyByRupee}
          keyExtractor={item => item.name}
          renderItem={({item})=>(
            <Pressable
            style={[styles.button,targetCurrency === item.name && styles.selected]}
            onPress={()=>buttonPressed(item)}
            >
              <CurrencyButton {...item}/>
            </Pressable>
          )}
          />
        </View>
       </View>
   </>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E9CF',
  },
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  resultTxt: {
    fontSize: 32,
    color: '#000000',
    fontWeight: '800',
  },
  rupee: {
    marginRight: 8,

    fontSize: 22,
    color: '#000000',
    fontWeight: '800',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputAmountField: {
    height: 40,
    width: 200,
    padding: 8,
    borderWidth: 1,
    borderRadius:4,
    backgroundColor: '#FFFFFF',
  },
  bottomContainer: {
    flex: 3,
  },
  button: {
    flex: 1,

    margin: 12,
    height: 60,

    borderRadius: 5,
    backgroundColor: '#fff',
    elevation: 2,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  selected: {
    backgroundColor: '#ffeaa7',
  },
});

export default App;