import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const COLORS = {
  background: '#fbf7f4',
  navy: '#243257',
  burgundy: '#922444',
  burgundyDark: '#7f1e3b',
  muted: '#667085',
  border: '#eadfd9',
  palePink: '#f8e9ed',
  gold: '#e9b83e',
  white: '#ffffff',
};

const resources = [
  {
    title: 'Algorithmique avancée – Examen S2 ...',
    detail: 'Ancien sujet · 1,2 Mo · L2',
    status: 'Sur l’appareil',
    available: true,
  },
  {
    title: 'Bases de données – Corrigé TD 4',
    detail: 'Corrigé · 840 Ko · L3',
    status: 'Aucun pair disponible',
    available: false,
  },
  {
    title: 'Réseaux et télécoms – Cours chapitre...',
    detail: 'Cours · 3,4 Mo · L3',
    status: 'Sur l’appareil',
    available: true,
  },
];

function SectionHeader({
  title,
  action,
}: {
  title: string;
  action?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

function HomeScreen() {
  const [search, setSearch] = useState('');
  const [selectedQuickLink, setSelectedQuickLink] = useState('');

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>●</Text>
          </View>
          <View style={styles.brandCopy}>
            <Text style={styles.brandName}>
              CampusMesh <Text style={styles.brandAccent}>UTM</Text>
            </Text>
            <Text style={styles.tagline}>Le savoir circule entre nous.</Text>
          </View>
          <Pressable style={styles.notificationButton} accessibilityRole="button">
            <Text style={styles.bell}>♧</Text>
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </Pressable>
        </View>

        <Pressable style={styles.offlinePill}>
          <View style={styles.statusDot} />
          <Text style={styles.offlineText}>Hors ligne · documents locaux uniquement</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            placeholder="Sujets, cours, discussions..."
            placeholderTextColor={COLORS.muted}
          />
        </View>

        <View style={styles.rule} />

        <View style={styles.communityCard}>
          <View style={styles.communityHeading}>
            <Text style={styles.communityTitle}>Réseau communautaire</Text>
            <View style={styles.demoBadge}>
              <Text style={styles.demoText}>DÉMO</Text>
            </View>
          </View>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>—</Text>
              <Text style={styles.statLabel}>Pairs découverts</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>47</Text>
              <Text style={styles.statLabel}>Documents sur l’appareil</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Transfert en cours</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, styles.pauseValue]}>En pause</Text>
              <Text style={styles.statLabel}>Synchronisation</Text>
            </View>
          </View>
          <Text style={styles.demoNote}>
            Valeurs de démonstration, non issues d’un réseau réel. Elles seront
            remplacées par le service de découverte.
          </Text>
          <Pressable style={styles.nearbyButton}>
            <Text style={styles.nearbyButtonText}>Voir les appareils proches</Text>
          </Pressable>
        </View>

        <Pressable style={styles.announcement}>
          <View style={styles.announcementIcon}>
            <Text style={styles.announcementGlyph}>◖</Text>
          </View>
          <View style={styles.announcementCopy}>
            <Text style={styles.announcementEyebrow}>Annonce épinglée · Examens</Text>
            <Text style={styles.announcementTitle}>
              Calendrier des examens du semestre 1 publié
            </Text>
            <Text style={styles.announcementMeta}>
              Scolarité (exemple) · il y a 3 h · Voir toutes les annonces
            </Text>
          </View>
        </Pressable>

        <SectionHeader title="Accès rapide" />
        <View style={styles.quickLinks}>
          {['Anciens sujets', 'Corrigés', 'Cours', 'TD'].map((item) => (
            <Pressable
              key={item}
              onPress={() => setSelectedQuickLink(item)}
              style={[
                styles.quickLink,
                selectedQuickLink === item && styles.quickLinkSelected,
              ]}>
              <View style={styles.quickIcon}>
                <Text style={styles.quickIconText}>▤</Text>
              </View>
              <Text style={styles.quickLabel}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <SectionHeader title="Récemment partagés" action="Tout voir" />
        <View style={styles.resourceList}>
          {resources.map((resource, index) => (
            <Pressable
              key={resource.title}
              style={[
                styles.resourceRow,
                index === resources.length - 1 && styles.lastResourceRow,
              ]}>
              <View style={styles.pdfBadge}>
                <Text style={styles.pdfText}>PDF</Text>
              </View>
              <View style={styles.resourceCopy}>
                <Text style={styles.resourceTitle} numberOfLines={1}>
                  {resource.title}
                </Text>
                <Text style={styles.resourceDetail}>{resource.detail}</Text>
                <View style={styles.resourceStatus}>
                  <View
                    style={[
                      styles.resourceDot,
                      resource.available
                        ? styles.resourceDotAvailable
                        : styles.resourceDotUnavailable,
                    ]}
                  />
                  <Text
                    style={[
                      styles.resourceStatusText,
                      resource.available && styles.availableText,
                    ]}>
                    {resource.status}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        <SectionHeader title="Discussions populaires" action="CampusTalk" />
        <View style={styles.discussionCard}>
          <Text style={styles.discussionMeta}>Bases de données · L3 · il y a 2 h</Text>
          <Text style={styles.discussionTitle}>
            Quelqu'un a le corrigé de l’exercice 3 sur la normalisation (session
            2023) ?
          </Text>
          <Text style={styles.discussionByline}>
            par <Text style={styles.bold}>hibou_sql</Text> · 24 votes · 11 réponses
          </Text>
        </View>
        <View style={styles.discussionCard}>
          <Text style={styles.discussionMeta}>Préparation aux examens · hier</Text>
          <Text style={styles.discussionTitle}>
            Groupe de révision Algo avancée samedi à la bibliothèque centrale
          </Text>
          <Text style={styles.discussionByline}>
            par <Text style={styles.bold}>baobab_42</Text> · 18 votes · 6 réponses
          </Text>
        </View>

        <SectionHeader title="Communautés suivies" action="Gérer" />
        <View style={styles.communities}>
          {['Génie logiciel', 'Bases de données', 'Préparation aux examens'].map(
            (community) => (
              <Pressable key={community} style={styles.communityChip}>
                <Text style={styles.communityChipText}>{community}</Text>
              </Pressable>
            ),
          )}
        </View>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandMarkText: {
    color: COLORS.white,
    fontSize: 17,
  },
  brandCopy: {
    flex: 1,
    marginLeft: 12,
  },
  brandName: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '800',
  },
  brandAccent: {
    color: COLORS.burgundy,
  },
  tagline: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 1,
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bell: {
    color: COLORS.navy,
    fontSize: 22,
  },
  notificationBadge: {
    position: 'absolute',
    right: -4,
    top: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationCount: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  offlinePill: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: '#f2ece8',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#616b7e',
    marginRight: 9,
  },
  offlineText: {
    flex: 1,
    color: '#39435c',
    fontSize: 13,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 24,
    color: '#39435c',
    marginLeft: 5,
  },
  searchBox: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f2ece8',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchIcon: {
    color: COLORS.muted,
    fontSize: 24,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 15,
    paddingVertical: 0,
  },
  rule: {
    height: 3,
    backgroundColor: COLORS.burgundy,
    marginHorizontal: -20,
    marginBottom: 20,
  },
  communityCard: {
    borderRadius: 16,
    backgroundColor: COLORS.burgundy,
    padding: 18,
    marginBottom: 24,
  },
  communityHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  communityTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  demoBadge: {
    borderRadius: 8,
    backgroundColor: '#fff5d8',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  demoText: {
    color: '#7d5411',
    fontSize: 11,
    fontWeight: '800',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statBox: {
    width: '48%',
    minHeight: 86,
    flexGrow: 1,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    padding: 13,
    justifyContent: 'center',
  },
  statValue: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: '800',
    marginBottom: 4,
  },
  pauseValue: {
    fontSize: 15,
  },
  statLabel: {
    color: '#ead2d9',
    fontSize: 12,
    lineHeight: 17,
  },
  demoNote: {
    color: '#ead2d9',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 14,
    marginBottom: 14,
  },
  nearbyButton: {
    minHeight: 46,
    borderRadius: 11,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearbyButtonText: {
    color: '#2c2417',
    fontSize: 14,
    fontWeight: '800',
  },
  announcement: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#edb4c3',
    backgroundColor: COLORS.white,
    padding: 14,
    flexDirection: 'row',
    marginBottom: 26,
  },
  announcementIcon: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: COLORS.palePink,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  announcementGlyph: {
    color: COLORS.burgundy,
    fontSize: 20,
  },
  announcementCopy: {
    flex: 1,
  },
  announcementEyebrow: {
    color: COLORS.burgundyDark,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  announcementTitle: {
    color: '#20283c',
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '700',
    marginBottom: 4,
  },
  announcementMeta: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
    marginTop: 2,
  },
  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
  },
  sectionAction: {
    color: COLORS.burgundy,
    fontSize: 13,
    fontWeight: '600',
  },
  quickLinks: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 27,
  },
  quickLink: {
    flex: 1,
    minHeight: 102,
    padding: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLinkSelected: {
    borderColor: COLORS.burgundy,
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: COLORS.palePink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickIconText: {
    color: COLORS.burgundy,
    fontSize: 21,
  },
  quickLabel: {
    color: '#252c40',
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
  },
  resourceList: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    marginBottom: 26,
  },
  resourceRow: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  lastResourceRow: {
    borderBottomWidth: 0,
  },
  pdfBadge: {
    width: 42,
    height: 58,
    borderRadius: 7,
    backgroundColor: COLORS.palePink,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 7,
    marginRight: 12,
  },
  pdfText: {
    color: COLORS.burgundy,
    fontSize: 10,
    fontWeight: '800',
  },
  resourceCopy: {
    flex: 1,
  },
  resourceTitle: {
    color: '#20283c',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  resourceDetail: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 4,
  },
  resourceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resourceDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
  },
  resourceDotAvailable: {
    backgroundColor: '#d9a324',
  },
  resourceDotUnavailable: {
    backgroundColor: '#626b7e',
  },
  resourceStatusText: {
    color: '#626b7e',
    fontSize: 11,
    fontWeight: '600',
  },
  availableText: {
    color: '#895a00',
  },
  discussionCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    padding: 14,
    marginBottom: 12,
  },
  discussionMeta: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 8,
  },
  discussionTitle: {
    color: '#20283c',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  discussionByline: {
    color: COLORS.muted,
    fontSize: 12,
  },
  bold: {
    color: '#20283c',
    fontWeight: '700',
  },
  communities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 28,
  },
  communityChip: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  communityChipText: {
    color: '#252c40',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default HomeScreen;