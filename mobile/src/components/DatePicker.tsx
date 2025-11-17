import React, { useState } from "react";
import { Platform, View, StyleSheet } from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { Button, Text } from "react-native-paper";
import { format } from "date-fns";

interface DatePickerProps {
  value: Date;
  minimumDate?: Date;
  onChange: (date: Date) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ value, minimumDate, onChange }) => {
  const [showIosPicker, setShowIosPicker] = useState(false);

  const handleChange = (_: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.dismiss("date");
    }
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  const openPicker = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        mode: "date",
        value,
        minimumDate,
        onChange: handleChange,
      });
    } else {
      setShowIosPicker(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="labelMedium" style={styles.label}>
        Appointment Date
      </Text>
      <Button mode="outlined" onPress={openPicker}>
        {format(value, "EEE, dd MMM yyyy")}
      </Button>
      {Platform.OS === "ios" && showIosPicker ? (
        <DateTimePicker
          value={value}
          onChange={handleChange}
          minimumDate={minimumDate}
          mode="date"
          display="inline"
          style={styles.iosPicker}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    marginBottom: 6,
  },
  iosPicker: {
    marginTop: 12,
  },
});

export default DatePicker;
