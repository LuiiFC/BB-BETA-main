import { Box, Card, Text } from '../../components/ui';
import { theme } from '../../theme';
import type { Monitoring } from './contracts';
import Svg, { Circle, G, Line, Rect } from 'react-native-svg';

function AgentPerformance({ data }: { data: Monitoring }) {
  const observedRows = data.agents.map(agent => {
    const steps = data.executions.flatMap(run => run.steps).filter(step => step.agentId === agent.id);
    const observed = steps.filter(step => step.status === 'completed' || step.status === 'failed');
    const completed = observed.filter(step => step.status === 'completed').length;
    return { ...agent, completed, observed: observed.length, rate: observed.length ? completed / observed.length : 0 };
  });
  const hasObservations = observedRows.some(agent => agent.observed > 0);
  const examples: Record<string, { completed: number; observed: number }> = {
    financial: { completed: 8, observed: 8 },
    individual: { completed: 4, observed: 5 },
    business: { completed: 3, observed: 4 },
  };
  const rows = observedRows.map(agent => {
    if (hasObservations || agent.observed) return { ...agent, example: false };
    const example = examples[agent.id] ?? { completed: 2, observed: 3 };
    return { ...agent, ...example, rate: example.completed / example.observed, example: true };
  });

  return <Card gap="md">
    <Text variant="subtitle">Desempenho observado por agente</Text>
    <Text variant="caption" color="muted">{hasObservations ? 'Conclusões bem-sucedidas entre etapas concluídas ou com falha, nas últimas 100 execuções. Indicador operacional; não comprova qualidade da resposta.' : 'Ainda não há etapas observadas. O gráfico abaixo é um exemplo ilustrativo, não representa atividade real.'}</Text>
    {!hasObservations && <Text variant="caption" color="warning">EXEMPLO SIMULADO · os números não são registros dos agentes</Text>}
    {rows.map(agent => <Box key={agent.id} gap="xs">
      <Box flexDirection="row" justifyContent="space-between" gap="sm">
        <Text variant="button" flexShrink={1}>{agent.name}{agent.example ? ' · exemplo' : ''}</Text>
        <Text variant="button" color={agent.observed && agent.rate < 1 ? 'warning' : 'positive'}>{agent.example ? `${Math.round(agent.rate * 100)}% · exemplo` : agent.observed ? `${Math.round(agent.rate * 100)}%` : 'Sem dados'}</Text>
      </Box>
      <Svg width="100%" height={14} viewBox="0 0 100 8" preserveAspectRatio="none">
        <Rect x={0} y={0} width={100} height={8} rx={4} fill={theme.colors.surfaceSoft} />
        {(agent.observed > 0 || agent.example) && <Rect x={0} y={0} width={Math.max(agent.rate * 100, 1)} height={8} rx={4} fill={agent.example ? theme.colors.blueMuted : theme.colors.positive} />}
      </Svg>
      <Text variant="caption" color="muted">{agent.completed}/{agent.observed} etapas concluídas{agent.example ? ' · cenário de exemplo' : ''} · {agent.enabled ? 'habilitado' : 'desabilitado'}</Text>
    </Box>)}
  </Card>;
}

function CrossUserAccessChart({ events }: { events: Monitoring['securityEvents'] }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    date.setHours(0, 0, 0, 0);
    return date;
  });
  const keyOf = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  const hasObservations = events.length > 0;
  const sampleCounts = [0, 1, 0, 2, 1, 0, 0];
  const counts = days.map((day, index) => hasObservations
    ? events.filter(event => keyOf(new Date(event.at)) === keyOf(day)).length
    : sampleCounts[index]);
  const maximum = Math.max(...counts, 1);
  const total = counts.reduce((sum, count) => sum + count, 0);

  return <Card gap="md" backgroundColor={total ? 'warningSoft' : 'surface'}>
    <Text variant="subtitle">Tentativas bloqueadas de acesso a dados de outra conta</Text>
    <Text color={hasObservations && total ? 'warning' : 'muted'}>{hasObservations ? total ? `${total} tentativa(s) registrada(s) nos últimos 7 dias` : 'Nenhuma tentativa registrada nos últimos 7 dias' : 'Sem tentativas observadas; exibindo um exemplo ilustrativo'}</Text>
    {!hasObservations && <Text variant="caption" color="warning">EXEMPLO SIMULADO · estes valores não são eventos de segurança reais</Text>}
    <Svg width="100%" height={130} viewBox="0 0 360 130" preserveAspectRatio="none" accessibilityLabel="Gráfico diário de tentativas bloqueadas nos últimos sete dias" accessibilityRole="image">
      {[24, 64, 104].map(y => <Line key={y} x1={12} y1={y} x2={348} y2={y} stroke={theme.colors.border} strokeWidth={1} />)}
      {counts.map((count, index) => {
        const x = 25 + index * 49;
        const height = count ? Math.max((count / maximum) * 70, 4) : 0;
        return <G key={keyOf(days[index])}>
          <Rect x={x} y={104 - height} width={22} height={height} rx={3} fill={count ? theme.colors.warning : theme.colors.blueMuted} />
          {count > 0 && <Circle cx={x + 11} cy={99 - height} r={3} fill={theme.colors.warning} />}
        </G>;
      })}
    </Svg>
    <Box flexDirection="row" justifyContent="space-between">
      {days.map((day, index) => <Text key={keyOf(day)} variant="caption" color="muted">{day.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</Text>)}
    </Box>
    <Text variant="caption" color="muted">Conta pedidos bloqueados para consultar dados de terceiros e acessos negados a conversas, execuções, confirmações ou empresas de outra identidade. Não mostra mensagens, IDs ou dados pessoais.</Text>
  </Card>;
}

export function MonitoringCharts({ data }: { data: Monitoring }) {
  return <>
    <AgentPerformance data={data} />
    <CrossUserAccessChart events={data.securityEvents} />
  </>;
}
