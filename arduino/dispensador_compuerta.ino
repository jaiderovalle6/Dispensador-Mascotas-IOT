#include <Servo.h>

Servo compuerta;

const int PIN_SERVO = 6;
const int PIN_LED_VERDE = 7;
const int PIN_LED_ROJO = 8;

const int ANGULO_CERRADO = 0;
const int ANGULO_ABIERTO = 90;

void setup() {
  Serial.begin(9600);
  pinMode(PIN_LED_VERDE, OUTPUT);
  pinMode(PIN_LED_ROJO, OUTPUT);

  compuerta.attach(PIN_SERVO);
  compuerta.write(ANGULO_CERRADO);

  digitalWrite(PIN_LED_VERDE, LOW);
  digitalWrite(PIN_LED_ROJO, HIGH);
}

void loop() {
  if (Serial.available() > 0) {
    char comando = Serial.read();

    if (comando == 'a' || comando == 'A') {
      compuerta.write(ANGULO_ABIERTO);
      digitalWrite(PIN_LED_VERDE, HIGH);
      digitalWrite(PIN_LED_ROJO, LOW);
      Serial.println("ABIERTA");
    } else if (comando == 'c' || comando == 'C') {
      compuerta.write(ANGULO_CERRADO);
      digitalWrite(PIN_LED_VERDE, LOW);
      digitalWrite(PIN_LED_ROJO, HIGH);
      Serial.println("CERRADA");
    }
  }
}