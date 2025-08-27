import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function PlanCalendarScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Provide default values to prevent undefined errors
  const routeParams = route.params as any || {};
  const { 
    startDate = '', 
    endDate = '', 
    onDateSelect = () => {} 
  } = routeParams;

  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  const [isSelectingEnd, setIsSelectingEnd] = useState(false);

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDate = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  const handleDatePress = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
    
    if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
      // Start new selection
      setSelectedStartDate(selectedDate);
      setSelectedEndDate(null);
      setIsSelectingEnd(true);
    } else {
      // Complete selection
      if (selectedDate >= selectedStartDate!) {
        setSelectedEndDate(selectedDate);
        setIsSelectingEnd(false);
      } else {
        // If end date is before start date, swap them
        setSelectedEndDate(selectedStartDate);
        setSelectedStartDate(selectedDate);
        setIsSelectingEnd(false);
      }
    }
  };

  const handleSet = () => {
    if (selectedStartDate && selectedEndDate) {
      onDateSelect(formatDate(selectedStartDate), formatDate(selectedEndDate));
      navigation.goBack();
    }
  };

  const handleClear = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setIsSelectingEnd(false);
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const isDateSelected = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return selectedStartDate && selectedEndDate && 
           date >= selectedStartDate && date <= selectedEndDate;
  };

  const isStartDate = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return selectedStartDate && date.getTime() === selectedStartDate.getTime();
  };

  const isEndDate = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return selectedEndDate && date.getTime() === selectedEndDate.getTime();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDayOfMonth = getFirstDayOfMonth(currentMonth, currentYear);
    const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = isDateSelected(day);
      const isStart = isStartDate(day);
      const isEnd = isEndDate(day);
      const isToday = day === currentDate.getDate() && currentMonth === currentDate.getMonth() && currentYear === currentDate.getFullYear();
      
      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.calendarDay,
            isSelected && styles.selectedDay,
            isStart && styles.startDate,
            isEnd && styles.endDate,
            isToday && styles.today,
          ]}
          onPress={() => handleDatePress(day)}
        >
          <Text style={[
            styles.dayText,
            isSelected && styles.selectedDayText,
            isStart && styles.startDateText,
            isEnd && styles.endDateText,
            isToday && styles.todayText,
          ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }
    
    return (
      <View style={styles.calendarContainer}>
        <Text style={styles.monthTitle}>{monthName}</Text>
        <View style={styles.weekDays}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <Text key={day} style={styles.weekDayText}>{day}</Text>
          ))}
        </View>
        <View style={styles.calendarGrid}>
          {days}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Dates</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Calendar */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderCalendar()}
        
        {/* Selection Info */}
        {selectedStartDate && (
          <View style={styles.selectionInfo}>
            <Text style={styles.selectionTitle}>Selected Dates</Text>
            <Text style={styles.selectionText}>
              {formatDate(selectedStartDate)} - {selectedEndDate ? formatDate(selectedEndDate) : 'Select end date'}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={[styles.setButton, { opacity: selectedStartDate && selectedEndDate ? 1 : 0.5 }]} 
          onPress={handleSet}
          disabled={!selectedStartDate || !selectedEndDate}
        >
          <Text style={styles.setButtonText}>Set</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  monthTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: (width - 72) / 7,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  dayText: {
    fontSize: 16,
    color: '#000',
  },
  selectedDay: {
    backgroundColor: '#B36E6F',
    borderRadius: 20,
  },
  selectedDayText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  startDate: {
    backgroundColor: '#B36E6F',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  startDateText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  endDate: {
    backgroundColor: '#B36E6F',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  endDateText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  today: {
    borderWidth: 2,
    borderColor: '#B36E6F',
    borderRadius: 20,
  },
  todayText: {
    color: '#B36E6F',
    fontWeight: 'bold',
  },
  selectionInfo: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  selectionText: {
    fontSize: 16,
    color: '#666',
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  setButton: {
    backgroundColor: '#B36E6F',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  setButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
}); 