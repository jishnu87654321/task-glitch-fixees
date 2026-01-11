import { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import { Priority, Status, Task } from '@/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (value: any) => void; // handled by useTasks
  existingTitles: string[];
  initial?: Task | null;
}

const priorities: Priority[] = ['High', 'Medium', 'Low'];
const statuses: Status[] = ['Todo', 'In Progress', 'Done'];

export default function TaskForm({
  open,
  onClose,
  onSubmit,
  existingTitles,
  initial,
}: Props) {
  const [title, setTitle] = useState('');
  const [revenue, setRevenue] = useState<number | ''>('');
  const [timeTaken, setTimeTaken] = useState<number | ''>('');
  const [priority, setPriority] = useState<Priority | ''>('');
  const [status, setStatus] = useState<Status | ''>('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;

    if (initial) {
      setTitle(initial.title);
      setRevenue(initial.revenue);
      setTimeTaken(initial.timeTaken);
      setPriority(initial.priority);
      setStatus(initial.status);
      setNotes(initial.notes ?? '');
    } else {
      setTitle('');
      setRevenue('');
      setTimeTaken('');
      setPriority('');
      setStatus('');
      setNotes('');
    }
  }, [open, initial]);

  const duplicateTitle = useMemo(() => {
    const current = title.trim().toLowerCase();
    if (!current) return false;

    const others = initial
      ? existingTitles.filter(
          t => t.toLowerCase() !== initial.title.toLowerCase()
        )
      : existingTitles;

    return others.map(t => t.toLowerCase()).includes(current);
  }, [title, existingTitles, initial]);

  const canSubmit =
    !!title.trim() &&
    !duplicateTitle &&
    typeof revenue === 'number' &&
    revenue >= 0 &&
    typeof timeTaken === 'number' &&
    timeTaken > 0 &&
    !!priority &&
    !!status;

  const handleSubmit = () => {
    if (!canSubmit) return;

    // ✅ NO explicit Task typing here
    const payload = {
      title: title.trim(),
      revenue: Number(revenue),
      timeTaken: Number(timeTaken),
      priority: priority as Priority,
      status: status as Status,
      notes: notes.trim() || undefined,
      ...(initial ? { id: initial.id } : {}),
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? 'Edit Task' : 'Add Task'}</DialogTitle>

      <DialogContent>
        <Stack spacing={3} mt={1}>
          <TextField
            label="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            error={!!title && duplicateTitle}
            helperText={duplicateTitle ? 'Duplicate title not allowed' : ' '}
            required
            autoFocus
            fullWidth
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Revenue ($)"
              type="number"
              value={revenue}
              onChange={e => {
                const val = e.target.value;
                setRevenue(val === '' ? '' : Math.max(0, Number(val)));
              }}
              inputProps={{ min: 0 }}
              required
              fullWidth
            />

            <TextField
              label="Time Taken (h)"
              type="number"
              value={timeTaken}
              onChange={e => {
                const val = e.target.value;
                setTimeTaken(val === '' ? '' : Math.max(0.1, Number(val)));
              }}
              inputProps={{ min: 0.1, step: 0.1 }}
              helperText="Must be greater than 0"
              required
              fullWidth
            />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <FormControl fullWidth required>
              <InputLabel>Priority</InputLabel>
              <Select
                label="Priority"
                value={priority}
                onChange={e => setPriority(e.target.value as Priority)}
              >
                {priorities.map(p => (
                  <MenuItem key={p} value={p}>
                    {p}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={status}
                onChange={e => setStatus(e.target.value as Status)}
              >
                {statuses.map(s => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <TextField
            label="Notes"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            multiline
            minRows={3}
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!canSubmit}
        >
          {initial ? 'Save Changes' : 'Create Task'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
