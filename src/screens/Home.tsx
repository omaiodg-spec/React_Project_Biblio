import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  background: '#FBF7F4',
  white: '#FFFFFF',
  title: '#1B2336',
  description: '#5B6478',
  border: '#EBE3DE',
  burgundy: '#8E2442',
  burgundyLight: '#F8EBEF',
  burgundyBox: '#A3405C',
  gold: '#E2B341',
  goldLight: '#FDF1DC',
  goldText: '#7A5A12',
  grey: '#9AA1AE',
  searchBackground: '#F1EDEA',
};
const NETWORK_STATS = [
  { value: '—', label: 'Pairs découverts' },
  { value: '47', label: 'Documents sur l’appareil' },
  { value: '0', label: 'Transfert en cours' },
  { value: 'En pause', label: 'Synchronisation' },
];

const QUICK_ACCESS = ['Anciens sujets', 'Corrigés', 'Cours', 'TD'];

const RECENT_DOCUMENTS = [
  {
    title: 'Algorithmique avancée — Examen S2 2023',
    details: 'Ancien sujet · 1,2 Mo · L3',
    isOnDevice: true,
  },
  {
    title: 'Bases de données — Corrigé TD 4',
    details: 'Corrigé · 640 Ko · L3',
    isOnDevice: false,
  },
  {
    title: 'Réseaux et télécoms — Cours chapitre 3',
    details: 'Cours · 3,4 Mo · L3',
    isOnDevice: true,
  },
];

const DISCUSSIONS = [
  {
    context: 'Bases de données · L3 · il y a 2 h',
    title:
      'Quelqu’un a le corrigé de l’exercice 3 sur la normalisation (session 2023) ?',
    author: 'hibou_sql',
    stats: '24 votes · 11 réponses',
  },
  {
    context: 'Préparation aux examens · hier',
    title: 'Groupe de révision Algo avancée samedi à la bibliothèque centrale',
    author: 'baobab_42',
    stats: '18 votes · 6 réponses',
  },
];

const COMMUNITIES = ['Génie logiciel', 'Base de données', 'Préparation aux examens'];

const TABS = [
  { label: 'Accueil', icon: '⌂' },
  { label: 'Documents', icon: '▤' },
  { label: 'Discussions', icon: '◯' },
  { label: 'Réseau', icon: '△' },
  { label: 'Profil', icon: '◉' },
];

const ACTIVE_TAB = 'Accueil';

type SectionHeaderProps = {
  title: string;
  action?: string;
};

function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && <Text style={styles.sectionAction}>{action}</Text>}
    </View>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>△</Text>
        </View>

        <View style={styles.brand}>
          <Text style={styles.brandName}>
            CampusMesh <Text style={styles.brandAccent}>UTM</Text>
          </Text>
          <Text style={styles.brandSlogan}>Le savoir circule entre nous</Text>
        </View>

        <Pressable style={styles.bell} accessibilityRole="button">
          <Text style={styles.bellIcon}>🔔</Text>
          <View style={styles.bellBadge}>
            <Text style={styles.bellBadgeText}>3</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.status}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>
          Hors ligne · documents locaux uniquement ›
        </Text>
      </View>

      <View style={styles.search}>
        <Text style={styles.searchText}>⌕  Sujets, cours, discussions…</Text>
      </View>
    </View>
  );
}

function NetworkCard() {
  return (
    <View style={styles.networkCard}>
      <View style={styles.networkHeader}>
        <Text style={styles.networkTitle}>Réseau communautaire</Text>
        <Text style={styles.demoBadge}>DEMO</Text>
      </View>

      <View style={styles.stats}>
        {NETWORK_STATS.map(stat => (
          <View key={stat.label} style={styles.statBox}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.networkNote}>
        Valeurs de démonstration, non issues d’un réseau réel. Elles seront
        remplacées par le service de découverte.
      </Text>

      <Pressable style={styles.goldButton} accessibilityRole="button">
        <Text style={styles.goldButtonText}>Voir les appareils proches</Text>
      </Pressable>
    </View>
  );
}

function Announcement() {
  return (
    <View style={[styles.card, styles.announcement]}>
      <View style={styles.iconBox}>
        <Text style={styles.iconBoxText}>📢</Text>
      </View>

      <View style={styles.flexOne}>
        <Text style={styles.announcementLabel}>Annonce épinglée · Examens</Text>
        <Text style={styles.cardTitle}>
          Calendrier des examens du semestre 1 publié
        </Text>
        <Text style={styles.smallText}>
          Scolarité (exemple) · Il y a 3 h · Voir toutes les annonces
        </Text>
      </View>
    </View>
  );
}

function QuickAccess() {
  return (
    <View style={styles.quickAccess}>
      {QUICK_ACCESS.map(item => (
        <Pressable
          key={item}
          style={[styles.card, styles.quickItem]}
          accessibilityRole="button"
        >
          <View style={styles.iconBox}>
            <Text style={styles.fileIcon}>▤</Text>
          </View>
          <Text style={styles.quickText}>{item}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function RecentDocuments() {
  return (
    <View style={styles.card}>
      {RECENT_DOCUMENTS.map((document, index) => (
        <View
          key={document.title}
          style={[styles.documentRow, index > 0 && styles.rowSeparator]}
        >
          <View style={styles.pdfIcon}>
            <Text style={styles.pdfText}>PDF</Text>
          </View>

          <View style={styles.flexOne}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {document.title}
            </Text>
            <Text style={styles.smallText}>{document.details}</Text>

            <View style={styles.availability}>
              <View
                style={[
                  styles.availabilityDot,
                  !document.isOnDevice && styles.availabilityDotPeer,
                ]}
              />
              <Text style={styles.availabilityText}>
                {document.isOnDevice
                  ? 'Sur l’appareil'
                  : 'Auprès d’un pair disponible'}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

function Discussions() {
  return (
    <View style={styles.discussions}>
      {DISCUSSIONS.map(discussion => (
        <View key={discussion.title} style={[styles.card, styles.discussion]}>
          <Text style={styles.smallText}>{discussion.context}</Text>
          <Text style={styles.cardTitle}>{discussion.title}</Text>
          <Text style={styles.smallText}>
            par <Text style={styles.author}>{discussion.author}</Text> ·{' '}
            {discussion.stats}
          </Text>
        </View>
      ))}
    </View>
  );
}

function Communities() {
  return (
    <View style={styles.chips}>
      {COMMUNITIES.map(community => (
        <View key={community} style={styles.chip}>
          <Text style={styles.chipText}>{community}</Text>
        </View>
      ))}
    </View>
  );
}

function TabBar() {
  return (
    <View style={styles.tabBar}>
      {TABS.map(tab => {
        const isActive = tab.label === ACTIVE_TAB;

        return (
          <Pressable
            key={tab.label}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <Text style={[styles.tabIcon, isActive && styles.tabActive]}>
              {tab.icon}
            </Text>
            <Text style={[styles.tabLabel, isActive && styles.tabActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <NetworkCard />
        <Announcement />

        <SectionHeader title="Accès rapide" />
        <QuickAccess />

        <SectionHeader title="Récemment partagés" action="Tout voir" />
        <RecentDocuments />

        <SectionHeader title="Discussions populaires" action="CampusTalk" />
        <Discussions />

        <SectionHeader title="Communautés suivies" action="Gérer" />
        <Communities />
      </ScrollView>

      <TabBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  flexOne: {
    flex: 1,
  },

  // En-tête
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.burgundy,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.gold,
  },
  brand: {
    flex: 1,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.title,
  },
  brandAccent: {
    color: COLORS.burgundy,
  },
  brandSlogan: {
    fontSize: 11,
    color: COLORS.description,
  },
  bell: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIcon: {
    fontSize: 16,
  },
  bellBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
  },
  status: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: COLORS.searchBackground,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.grey,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.title,
  },
  search: {
    height: 42,
    borderRadius: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: COLORS.searchBackground,
  },
  searchText: {
    fontSize: 14,
    color: COLORS.description,
  },

  // Carte réseau
  networkCard: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: COLORS.burgundy,
    gap: 12,
  },
  networkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  networkTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
  demoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: COLORS.goldLight,
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.goldText,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statBox: {
    width: '48%',
    minHeight: 72,
    padding: 10,
    borderRadius: 8,
    backgroundColor: COLORS.burgundyBox,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.85,
  },
  networkNote: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.white,
    opacity: 0.85,
  },
  goldButton: {
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.title,
  },

  // Cartes génériques
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.title,
    marginVertical: 3,
  },
  smallText: {
    fontSize: 12,
    color: COLORS.description,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.burgundyLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxText: {
    fontSize: 16,
  },

  // Annonce
  announcement: {
    marginTop: 14,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
  },
  announcementLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.burgundy,
  },

  // Titres de section
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.title,
  },
  sectionAction: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.burgundy,
  },

  // Accès rapide
  quickAccess: {
    flexDirection: 'row',
    gap: 8,
  },
  quickItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 8,
  },
  fileIcon: {
    fontSize: 16,
    color: COLORS.burgundy,
  },
  quickText: {
    fontSize: 12,
    color: COLORS.title,
    textAlign: 'center',
  },

  // Documents récents
  documentRow: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
  },
  rowSeparator: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  pdfIcon: {
    width: 34,
    height: 42,
    borderRadius: 6,
    backgroundColor: COLORS.burgundyLight,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 5,
  },
  pdfText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.burgundy,
  },
  availability: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  availabilityDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.gold,
  },
  availabilityDotPeer: {
    backgroundColor: COLORS.grey,
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.title,
  },

  // Discussions
  discussions: {
    gap: 10,
  },
  discussion: {
    padding: 12,
  },
  author: {
    fontWeight: '700',
    color: COLORS.title,
  },

  // Communautés
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.title,
  },

  // Barre d'onglets
  tabBar: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  tabIcon: {
    fontSize: 18,
    color: COLORS.description,
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.description,
  },
  tabActive: {
    color: COLORS.burgundy,
    fontWeight: '700',
  },
});
