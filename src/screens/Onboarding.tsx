import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type OnboardingProps = {
  onFinish: () => void;
};

const COLORS = {
  background: '#FBF7F4',
  navy: '#243257',
  burgundy: '#8E2442',
  darkBurgundy: '#571428',
  white: '#FFFFFF',
  line: '#CBD5E1',
  badge: '#FDF1DC',
  gold: '#7A5A12',
  amber: '#D9A02E',
  rowBackground: '#F8EBEF',
  title: '#1B2336',
  description: '#5B6478',
};

const STEPS = [
  {
    title: 'Toutes les ressources de ta filière, au même endroit',
    description:
      'Anciens sujets, corrigés, cours et TD classés par filière, niveau, matière et année.',
    Illustration: DocumentsIllustration,
  },
  {
    title: 'Partage directement avec les étudiants autour de toi',
    description:
      'Chaque téléphone peut fournir et recevoir des documents sur le réseau local, sans passer systématiquement par un serveur.',
    Illustration: SharingIllustration,
  },
  {
    title: 'Tes documents restent lisibles sans Internet',
    description:
      "Ce que tu as téléchargé reste sur ton appareil, avec une empreinte d'intégrité pour vérifier qu'il n'a pas été altéré.",
    Illustration: OfflineIllustration,
  },
];

function DocumentsIllustration() {
  return (
    <View style={styles.documents}>
      <View style={[styles.document, styles.documentBack]} />
      <View style={[styles.document, styles.documentMiddle]} />

      <View style={[styles.document, styles.documentFront]}>
        <View style={styles.documentTitle} />
        <View style={[styles.documentLine, styles.lineLong]} />
        <View style={[styles.documentLine, styles.lineShort]} />
        <View style={[styles.documentLine, styles.lineMedium]} />

        <View style={styles.badge}>
          <Text style={[styles.badgeText, {backgroundColor: COLORS.gold}]}>2023</Text>
        </View>
      </View>
    </View>
  );
}

function SharingIllustration() {
  return (
    <View style={styles.sharing}>
      <View style={styles.sharingLink} />
      <View style={[styles.sharingBranch, styles.sharingBranchLeft]} />
      <View style={[styles.sharingBranch, styles.sharingBranchRight]} />

      {[styles.deviceLeft, styles.deviceRight, styles.deviceBottom].map(
        (position, index) => (
          <View key={index} style={[styles.device, position]}>
            <View style={styles.deviceBar} />
          </View>
        ),
      )}

      <View style={styles.arrowCircle}>
        <Text style={styles.arrow}>→</Text>
      </View>
    </View>
  );
}

function OfflineIllustration() {
  return (
    <View style={styles.phone}>
      {[0, 1, 2].map(row => (
        <View key={row} style={styles.phoneRow}>
          <View style={styles.phoneRowDot} />
        </View>
      ))}

      <View style={styles.offlineBadge}>
        <View style={[styles.wifiArc, styles.wifiArcOuter]} />
        <View style={[styles.wifiArc, styles.wifiArcInner]} />
        <View style={styles.wifiSlash} />
      </View>
    </View>
  );
}

export default function Onboarding({ onFinish }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep === STEPS.length - 1;
  const { title, description, Illustration } = STEPS[currentStep];

  const handleNext = () => {
    if (isLastStep) {
      onFinish();
      return;
    }

    setCurrentStep(currentStep + 1);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.illustration}>
        <Illustration />
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.stepLabel}>
          Étape {currentStep + 1} sur {STEPS.length}
        </Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.dots}>
        {STEPS.map((step, index) => (
          <View
            key={step.title}
            style={[styles.dot, index === currentStep && styles.activeDot]}
          />
        ))}
      </View>

      <View style={styles.buttons}>
        {currentStep > 0 && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentStep(currentStep - 1)}
          >
            <Text style={styles.backButtonText}>Retour</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {isLastStep ? 'Commencer' : 'Suivant'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 16,
  },


  illustration: {
    flex: 1,
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  documents: {
    width: 140,
    height: 160,
  },
  document: {
    position: 'absolute',
    width: 110,
    height: 138,
    borderRadius: 8,
  },
  documentBack: {
    left: 0,
    top: 22,
    backgroundColor: COLORS.darkBurgundy,
  },
  documentMiddle: {
    left: 15,
    top: 11,
    backgroundColor: COLORS.burgundy,
  },
  documentFront: {
    left: 30,
    top: 0,
    backgroundColor: COLORS.white,
    padding: 15,
  },
  documentTitle: {
    width: 65,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.navy,
    marginBottom: 11,
  },
  documentLine: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.line,
    marginBottom: 7,
  },
  lineLong: {
    width: 81,
  },
  lineShort: {
    width: 74,
  },
  lineMedium: {
    width: 78,
  },
  badge: {
    position: 'absolute',
    left: 15,
    bottom: 18,
    backgroundColor: COLORS.badge,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.gold,
  },


  sharing: {
    width: 160,
    height: 155,
  },
  sharingLink: {
    position: 'absolute',
    left: 48,
    top: 38,
    width: 64,
    borderTopWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.amber,
  },
  sharingBranch: {
    position: 'absolute',
    top: 73,
    width: 2,
    height: 8,
    backgroundColor: COLORS.amber,
  },
  sharingBranchLeft: {
    left: 52,
    transform: [{ rotate: '-35deg' }],
  },
  sharingBranchRight: {
    left: 106,
    transform: [{ rotate: '35deg' }],
  },
  device: {
    position: 'absolute',
    width: 48,
    height: 78,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    paddingTop: 10,
  },
  deviceLeft: {
    left: 0,
    top: 0,
  },
  deviceRight: {
    left: 112,
    top: 0,
  },
  deviceBottom: {
    left: 56,
    top: 77,
  },
  deviceBar: {
    width: 30,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.line,
  },
  arrowCircle: {
    position: 'absolute',
    left: 67,
    top: 26,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
    color: COLORS.title,
  },

  phone: {
    width: 89,
    height: 165,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    paddingTop: 26,
    paddingHorizontal: 13,
    gap: 8,
  },
  phoneRow: {
    height: 25,
    borderRadius: 6,
    backgroundColor: COLORS.rowBackground,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 7,
  },
  phoneRowDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: COLORS.amber,
  },
  offlineBadge: {
    position: 'absolute',
    left: 81,
    top: -3,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 3,
    borderColor: COLORS.white,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wifiArc: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'transparent',
    borderTopColor: COLORS.white,
  },
  wifiArcOuter: {
    top: 7,
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  wifiArcInner: {
    top: 13,
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  wifiSlash: {
    width: 26,
    height: 2,
    borderRadius: 1,
    backgroundColor: COLORS.white,
    transform: [{ rotate: '40deg' }],
  },

  textBlock: {
    marginTop: 30,
    minHeight: 205,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gold,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '800',
    color: COLORS.title,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.description,
  },

  
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.line,
  },
  activeDot: {
    width: 22,
    backgroundColor: COLORS.burgundy,
  },

  
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    width: 85,
    height: 48,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.title,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
});
