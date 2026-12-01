import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export type Profile = {
  pseudo: string;
  filiere: string;
  niveau: string;
  interets: string[];
};

type ProfileSetupProps = {
  onSubmit: (profile: Profile) => void;
};

const COLORS = {
  background: '#FBF7F4',
  white: '#FFFFFF',
  title: '#1B2336',
  text: '#243257',
  description: '#5B6478',
  border: '#EBE3DE',
  burgundy: '#8E2442',
  burgundyLight: '#F8EBEF',
  error: '#C62828',
  disabled: '#CBD5E1',
};

const PSEUDO_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

const FILIERES = [
  'Génie logiciel',
  'Réseaux et télécoms',
  'Systèmes d’information',
  'Intelligence artificielle',
  'Mathématiques appliquées',
];

const NIVEAUX = ['L1', 'L2', 'L3', 'M1', 'M2'];

const INTERETS = [
  'Algorithmique',
  'Bases de données',
  'Intelligence artificielle',
  'Réseaux',
  'Mathématiques',
  'Développement mobile',
  'Sécurité',
];

export default function ProfileSetup({ onSubmit }: ProfileSetupProps) {
  const [pseudo, setPseudo] = useState('');
  const [filiere, setFiliere] = useState(FILIERES[0]);
  const [isFiliereOpen, setIsFiliereOpen] = useState(false);
  const [niveau, setNiveau] = useState(NIVEAUX[0]);
  const [interets, setInterets] = useState<string[]>([]);

  const isPseudoValid = PSEUDO_REGEX.test(pseudo);
  const showPseudoError = pseudo.length > 0 && !isPseudoValid;

  const selectFiliere = (value: string) => {
    setFiliere(value);
    setIsFiliereOpen(false);
  };

  const toggleInteret = (value: string) => {
    setInterets(current =>
      current.includes(value)
        ? current.filter(interet => interet !== value)
        : [...current, value],
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Crée ton identité de campus</Text>
          <Text style={styles.description}>
            Ton pseudonyme est public. Il n'a pas besoin de correspondre à ton
            nom réel.
          </Text>

          <Text style={styles.label}>Pseudonyme</Text>
          <TextInput
            style={[styles.field, showPseudoError && styles.fieldError]}
            value={pseudo}
            onChangeText={setPseudo}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {showPseudoError && (
            <Text style={styles.errorText}>
              Utilise 3 à 20 caractères sans espace ni accent
            </Text>
          )}

          <Text style={styles.label}>Filière</Text>
          <Pressable
            style={[styles.field, styles.select]}
            onPress={() => setIsFiliereOpen(!isFiliereOpen)}
            accessibilityRole="button"
            accessibilityState={{ expanded: isFiliereOpen }}
          >
            <Text style={styles.fieldText}>{filiere}</Text>
            <Text style={styles.fieldText}>{isFiliereOpen ? '▴' : '▾'}</Text>
          </Pressable>
          {isFiliereOpen && (
            <View style={styles.options}>
              {FILIERES.map(item => (
                <Pressable
                  key={item}
                  style={styles.option}
                  onPress={() => selectFiliere(item)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: item === filiere }}
                >
                  <Text style={styles.fieldText}>{item}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <Text style={styles.label}>Niveau d'étude</Text>
          <View style={styles.niveaux}>
            {NIVEAUX.map(item => {
              const isSelected = item === niveau;

              return (
                <Pressable
                  key={item}
                  style={[styles.niveau, isSelected && styles.selected]}
                  onPress={() => setNiveau(item)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text style={styles.choiceText}>{item}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>
            Centres d'intérêt <Text style={styles.optional}>(facultatif)</Text>
          </Text>
          <View style={styles.chips}>
            {INTERETS.map(item => {
              const isSelected = interets.includes(item);

              return (
                <Pressable
                  key={item}
                  style={[styles.chip, isSelected && styles.selected]}
                  onPress={() => toggleInteret(item)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                >
                  <Text style={styles.choiceText}>
                    {isSelected ? `✓  ${item}` : item}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            style={[styles.button, !isPseudoValid && styles.buttonDisabled]}
            disabled={!isPseudoValid}
            onPress={() => onSubmit({ pseudo, filiere, niveau, interets })}
            accessibilityRole="button"
            accessibilityState={{ disabled: !isPseudoValid }}
          >
            <Text
              style={[
                styles.buttonText,
                !isPseudoValid && styles.buttonTextDisabled,
              ]}
            >
              {isPseudoValid
                ? 'Continuer'
                : 'Choisis un pseudonyme pour continuer'}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: '800',
    color: COLORS.title,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.description,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.title,
    marginTop: 24,
    marginBottom: 10,
  },
  optional: {
    fontWeight: '400',
    color: COLORS.description,
  },
  field: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    fontSize: 16,
    color: COLORS.title,
  },
  fieldError: {
    borderColor: COLORS.error,
  },
  fieldText: {
    fontSize: 16,
    color: COLORS.title,
  },
  errorText: {
    fontSize: 13,
    color: COLORS.error,
    marginTop: 8,
  },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  options: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  niveaux: {
    flexDirection: 'row',
    gap: 8,
  },
  niveau: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: COLORS.white,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  selected: {
    borderColor: COLORS.burgundy,
    backgroundColor: COLORS.burgundyLight,
  },
  choiceText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  button: {
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
  buttonTextDisabled: {
    color: COLORS.text,
  },
});
