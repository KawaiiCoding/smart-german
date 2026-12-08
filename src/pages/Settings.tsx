import { useState } from "react";
import { Button, Card, Group, NumberInput, SegmentedControl, SimpleGrid, Stack, Switch, Text, TextInput, Title, useMantineColorScheme } from "@mantine/core";
import { IconVolume } from "@tabler/icons-react";
import { exportState, importState, resetAll, setProfile, setSpeed, toggleMute, useStore } from "../engine/store";
import { DEFAULT_PROFILE } from "../lib/profile";
import { germanCountry } from "../lib/countries";
import { say, setSpeechRate, soundCheck, type SoundCheck } from "../lib/speech";
import { De } from "../exercises/common";

function saveBackup() {
  const url = URL.createObjectURL(new Blob([exportState()], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `deutsch-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
async function restoreBackup(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];
  if (!file) return;
  const ok = window.confirm("Replace the progress in this browser with the backup file?") && importState(await file.text());
  if (!ok) window.alert("Nothing was restored. The file was not a Deutsch OS backup, or you cancelled.");
  e.target.value = "";
}

/** What the sound test found, in words a learner can act on. */
export function explain(c: SoundCheck): string {
  if (!c.supported) return "This browser has no speech output, so the app stays silent. Try Safari or Chrome.";
  if (c.result === "started") {
    return c.german
      ? `Speech started with the voice ${c.voice}. If you hear nothing, check the volume and the silent switch on the side of the phone: iPhones mute this kind of sound in silent mode.`
      : "Speech started, but this device has no German voice, so it reads German with another language's voice. On an iPhone: Settings → Accessibility → Spoken Content → Voices → German, and download one.";
  }
  if (c.result === "no response") return `The device did not start speaking (${c.voices} voices found, ${c.german} German). Close the app completely and open it again; if it stays silent, open it in Safari instead of from the home screen.`;
  return `The device refused to speak (${c.result}; ${c.voices} voices found, ${c.german} German).`;
}

export function SettingsPage() {
  const s = useStore();
  const [check, setCheck] = useState<SoundCheck | null>(null);
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const p = s.profile;
  return (
    <Stack maw={720} mx="auto" gap="md">
      <Title order={2}>Settings</Title>

      <Card withBorder>
        <Text fw={600}>Your details</Text>
        <Text size="sm" c="dimmed">Practice sentences and model answers use these, so that what you rehearse is true for you. They are stored only in this browser. The app has no server and sends nothing anywhere; the published app contains only the sample person.</Text>
        <SimpleGrid cols={{ base: 1, xs: 2 }} mt="sm">
          <TextInput label="First name" value={p.name} onChange={(e) => setProfile({ name: e.currentTarget.value })} />
          <TextInput label="City you live in" value={p.city} onChange={(e) => setProfile({ city: e.currentTarget.value })} />
          <TextInput label="Country of origin, in English" description="the German form is filled in for you" value={p.countryEn}
            onChange={(e) => { const en = e.currentTarget.value; const de = germanCountry(en); setProfile(de ? { countryEn: en, country: de } : { countryEn: en }); }} />
          <TextInput label="In German, as said after „aus“" description={germanCountry(p.countryEn) ? "filled in from the English name; change it if you like" : "not in the built-in list: type it, for example Indien or der Türkei"}
            value={p.country} onChange={(e) => setProfile({ country: e.currentTarget.value })} />
          <TextInput label="Your job, in German" description="for example Ingenieurin, Koch, Pflegerin" value={p.job} onChange={(e) => setProfile({ job: e.currentTarget.value })} />
          <TextInput label="Your job, in English, with a / an" value={p.jobEn} onChange={(e) => setProfile({ jobEn: e.currentTarget.value })} />
          <NumberInput label="Years you have lived in Germany" min={1} max={80} value={p.years} onChange={(v) => setProfile({ years: Number(v) || 1 })} />
          <TextInput label="Year you arrived" value={p.year} onChange={(e) => setProfile({ year: e.currentTarget.value })} />
        </SimpleGrid>
        <Text size="sm" mt="sm">Preview: <De>{"Ich heiße {name}. Ich komme aus {country} und wohne seit {yearsDe} in {city}. Ich arbeite als {job}."}</De></Text>
        <Text size="xs" c="dimmed" mt={4}>Changes apply to the next session you start. A session you continue keeps the sentences it began with.</Text>
        <Group mt="sm"><Button variant="subtle" size="compact-sm" onClick={() => setProfile({ ...DEFAULT_PROFILE })}>Back to the sample person</Button></Group>
      </Card>

      <Card withBorder>
        <Text fw={600}>Sound</Text>
        <Switch mt="xs" label="Read German aloud automatically" description="Off = muted. Tapping a German sentence still plays it." checked={!s.mute} onChange={toggleMute} />
        <Text size="sm" mt="md" mb={4}>Speaking speed</Text>
        <SegmentedControl fullWidth value={String(s.speed)} aria-label="Speaking speed"
          data={[{ label: "Slow", value: "0.7" }, { label: "Normal", value: "0.9" }, { label: "Fast", value: "1.05" }]}
          onChange={(v) => { setSpeed(Number(v)); setSpeechRate(Number(v)); say("So klingt diese Geschwindigkeit."); }} />
        <Group mt="sm">
          <Button variant="default" leftSection={<IconVolume size={18} />} onClick={async () => setCheck(await soundCheck())}>Test the sound</Button>
        </Group>
        {check && <Text size="sm" mt="sm">{explain(check)}</Text>}
        <Text size="xs" c="dimmed" mt="xs">The voice comes from your device, not from the internet, so it also works offline. On an iPhone, sound from web apps is muted while the silent switch is on.</Text>
      </Card>

      <Card withBorder>
        <Text fw={600}>Appearance</Text>
        <Text size="sm" c="dimmed" mb="xs">Automatic follows your device's light or dark setting.</Text>
        <SegmentedControl fullWidth value={colorScheme} aria-label="Appearance"
          data={[{ label: "Automatic", value: "auto" }, { label: "Light", value: "light" }, { label: "Dark", value: "dark" }]}
          onChange={(v) => setColorScheme(v as "auto" | "light" | "dark")} />
      </Card>

      <Card withBorder>
        <Text fw={600}>Backup</Text>
        <Text size="sm" c="dimmed">Progress is stored only in this browser. A phone can clear it if the app is unused for a while, and the home-screen app keeps its own separate copy. Save a file now and then. The file contains your details from the form above, so keep it private.</Text>
        <Group mt="sm">
          <Button variant="default" onClick={saveBackup}>Save a backup file</Button>
          <Button variant="default" component="label">
            Restore from a file
            <input type="file" accept="application/json,.json" hidden onChange={restoreBackup} />
          </Button>
        </Group>
      </Card>

      <Text size="xs" c="dimmed">App version: {__APP_VERSION__}. The app updates itself when a newer version is online.</Text>
      <Group justify="flex-end">
        <Button variant="subtle" color="red" onClick={() => { if (window.confirm("Delete all progress and start again with the placement test?")) resetAll(); }}>Reset all progress</Button>
      </Group>
    </Stack>
  );
}
