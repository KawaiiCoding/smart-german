import { useState } from "react";
import { AppShell, Button, Card, Container, Group, Stack, Text, Title } from "@mantine/core";
import { IconBook2, IconChartBar, IconHome } from "@tabler/icons-react";
import { useStore } from "./engine/store";
import { Placement } from "./pages/Placement";
import { Home } from "./pages/Home";
import { Session } from "./pages/Session";
import { ProgressPage } from "./pages/Progress";
import { Reference } from "./pages/Reference";
import { ZeroFreeze } from "./exercises/ZeroFreeze";

type View = { name: "home" } | { name: "freeze" } | { name: "session"; day: number } | { name: "progress" } | { name: "ref" };

export default function App() {
  const s = useStore();
  const [view, setView] = useState<View>({ name: "home" });
  const go = (v: View) => { window.scrollTo(0, 0); setView(v); };
  const inSession = view.name === "session";
  const nav = (name: "home" | "progress" | "ref", label: string, icon: React.ReactNode) => (
    <Button key={name} size="compact-md" variant={view.name === name ? "light" : "subtle"} leftSection={icon} onClick={() => go({ name })}>{label}</Button>
  );
  return (
    <AppShell header={{ height: 52 }} padding="md">
      {/* the header keeps its own side padding because the container has none on phones */}
      <AppShell.Header px="md">
        <Container size="lg" h="100%" px={{ base: 0, sm: "md" }}>
          <Group h="100%" justify="space-between" wrap="nowrap">
            <Text fw={800} visibleFrom={s.placed && !inSession ? "xs" : undefined}>Deutsch OS</Text>
            {s.placed && !inSession && (
              <Group gap={4} wrap="nowrap" justify="space-between" style={{ flex: 1 }} maw={420} ml="auto">
                {nav("home", "Today", <IconHome size={16} />)}
                {nav("progress", "Progress", <IconChartBar size={16} />)}
                {nav("ref", "Look up", <IconBook2 size={16} />)}
              </Group>
            )}
          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <Container size="lg" pb={60} px={{ base: 0, sm: "md" }}>
          {!s.placed ? <Placement />
            : view.name === "session" ? <Session key={view.day} day={view.day} onExit={() => go({ name: "home" })} />
            : view.name === "progress" ? <ProgressPage />
            : view.name === "ref" ? <Reference />
            : view.name === "freeze" ? (
              <Stack maw={680} mx="auto" gap="md">
                <div><Title order={2}>Zero-Freeze drill</Title><Text c="dimmed">Five minutes, aloud, every day. It trains starting to speak before analysis starts.</Text></div>
                <Card withBorder padding="lg"><ZeroFreeze onDone={() => go({ name: "home" })} /></Card>
              </Stack>
            )
            : <Home onStart={(day) => go({ name: "session", day })} onFreeze={() => go({ name: "freeze" })} onProfile={() => go({ name: "progress" })} />}
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
