import {
  Box,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { DerivedTask, Task } from '@/types';

interface Props {
  tasks: DerivedTask[];
  onAdd: (payload: Omit<Task, 'id'> & { id?: string }) => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export default function TaskTable({
  tasks,
  onAdd,
  onUpdate,
  onDelete,
}: Props) {
  if (tasks.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography color="text.secondary">
          No tasks available
        </Typography>
      </Box>
    );
  }

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>Priority</TableCell>
          <TableCell>Status</TableCell>
          <TableCell align="right">Revenue</TableCell>
          <TableCell align="right">Time (h)</TableCell>
          <TableCell align="right">ROI</TableCell>
          <TableCell align="center">Actions</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {tasks.map(task => (
          <TableRow key={task.id} hover>
            <TableCell>{task.title}</TableCell>
            <TableCell>{task.priority}</TableCell>
            <TableCell>{task.status}</TableCell>
            <TableCell align="right">${task.revenue}</TableCell>
            <TableCell align="right">{task.timeTaken}</TableCell>
            <TableCell align="right">
              {task.roi !== null ? task.roi.toFixed(2) : '—'}
            </TableCell>
            <TableCell align="center">
              <Stack direction="row" spacing={1} justifyContent="center">
                <IconButton
                  size="small"
                  onClick={() => onUpdate(task.id, task)}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => onDelete(task.id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Stack>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
