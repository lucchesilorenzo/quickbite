import { useState } from "react";

import PlusIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import PeopleIcon from "@mui/icons-material/People";
import { Button, Chip, IconButton, Stack, Tooltip } from "@mui/material";
import {
  DataGrid,
  GridColDef,
  GridFilterModel,
  GridRowSelectionModel,
  GridRowsProp,
  GridSortModel,
} from "@mui/x-data-grid";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useGetJobPosts } from "@partner/hooks/restaurants/job-posts/useGetJobPosts";
import { useNotifications } from "@toolpad/core/useNotifications";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import AddJobPostDialog from "../AddJobPostDialog";
import DeleteJobPostDialog from "../DeleteJobPostDialog";
import DeleteJobPostsDialog from "../DeleteJobPostsDialog";
import EditJobPostDialog from "../EditJobPostDialog";

export default function JobPostsTable() {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const [openAddJobPostDialog, setOpenAddJobPostDialog] = useState(false);
  const [openEditJobPostDialog, setOpenEditJobPostDialog] = useState(false);
  const [openDeleteJobPostDialog, setOpenDeleteJobPostDialog] = useState(false);
  const [openDeleteJobPostsDialog, setOpenDeleteJobPostsDialog] =
    useState(false);
  const [selectedJobPostId, setSelectedJobPostId] = useState<string | null>(
    null,
  );
  const [selectedJobPosts, setSelectedJobPosts] =
    useState<GridRowSelectionModel>();
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 25,
  });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);
  const [filterModel, setFilterModel] = useState<GridFilterModel>({
    items: [],
  });

  const notifications = useNotifications();

  const {
    data: jobPostsData,
    isLoading: isLoadingJobPosts,
    error: jobPostsError,
  } = useGetJobPosts({
    restaurantId: restaurantData.data.id,
    page: paginationModel.page + 1,
    pageSize: paginationModel.pageSize,
    sortBy: sortModel,
    filters: filterModel,
  });

  const columns: GridColDef[] = [
    {
      field: "title",
      headerName: t("partner.jobPosts.title"),
      flex: 1,
    },
    {
      field: "status",
      headerName: t("partner.jobPosts.status"),
      width: 120,
      renderCell: ({ value }) => (
        <Chip
          label={
            value === "open"
              ? t("partner.jobPosts.open")
              : t("partner.jobPosts.closed")
          }
          color={value === "open" ? "success" : "error"}
          size="small"
        />
      ),
    },
    {
      field: "applications_count",
      headerName: t("partner.jobPosts.applicationsCount"),
      width: 200,
      filterable: false,
      sortable: false,
      disableExport: true,
    },
    {
      field: "actions",
      headerName: t("partner.jobPosts.actions"),
      width: 200,
      filterable: false,
      sortable: false,
      disableExport: true,
      disableColumnMenu: true,
      hideSortIcons: true,
      type: "actions",
      renderCell: ({ row }) => (
        <>
          <Tooltip title={t("partner.jobApplications.viewApplications")}>
            <IconButton
              aria-label={t("partner.jobApplications.viewApplications")}
              size="small"
              component={Link}
              to={`/partner/restaurants/${restaurantData.data.id}/job-posts/${row.id}/applications`}
              disabled={row.applications_count === 0}
            >
              <PeopleIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title={t("partner.jobPosts.edit")}>
            <IconButton
              aria-label={t("partner.jobPosts.edit")}
              size="small"
              color="primary"
              onClick={() => {
                setSelectedJobPostId(row.id);
                setOpenEditJobPostDialog(true);
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={t("partner.jobPosts.delete")}>
            <IconButton
              aria-label={t("partner.jobPosts.delete")}
              size="small"
              color="error"
              onClick={() => {
                setSelectedJobPostId(row.id);
                setOpenDeleteJobPostDialog(true);
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  const rows: GridRowsProp =
    jobPostsData?.data.map((jobPost) => ({
      id: jobPost.id,
      title: jobPost.title,
      status: jobPost.status,
      applications_count: jobPost.job_applications_count ?? 0,
    })) ?? [];

  if (jobPostsError) {
    notifications.show(jobPostsError.message, {
      key: "partner-job-posts-error",
      severity: "error",
    });
  }

  return (
    <Stack spacing={2} sx={{ my: 2 }}>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          startIcon={<PlusIcon />}
          onClick={() => setOpenAddJobPostDialog(true)}
        >
          {t("partner.jobPosts.addJobPost")}
        </Button>

        {selectedJobPosts?.ids && selectedJobPosts.ids.size > 1 && (
          <Button
            variant="contained"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => setOpenDeleteJobPostsDialog(true)}
          >
            {t("partner.jobPosts.deleteJobPosts")}
          </Button>
        )}
      </Stack>

      <Stack>
        <DataGrid
          aria-label={t("partner.jobPosts.ariaLabel")}
          sx={{
            "& .MuiDataGrid-cell:focus": { outline: "none" },
            "& .MuiDataGrid-cell:focus-within": { outline: "none" },
          }}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 25, page: 0 },
            },
          }}
          paginationMode="server"
          sortingMode="server"
          filterMode="server"
          rowCount={jobPostsData?.meta.total}
          paginationModel={paginationModel}
          sortModel={sortModel}
          filterModel={filterModel}
          onPaginationModelChange={setPaginationModel}
          onSortModelChange={setSortModel}
          onFilterModelChange={setFilterModel}
          onRowSelectionModelChange={(rows) => setSelectedJobPosts(rows)}
          loading={isLoadingJobPosts}
          rows={rows}
          columns={columns}
          checkboxSelection
          disableRowSelectionOnClick
          disableRowSelectionExcludeModel
          showToolbar
          ignoreDiacritics
          slotProps={{
            toolbar: {
              printOptions: { disableToolbarButton: true },
              csvOptions: { disableToolbarButton: true },
            },
          }}
        />
      </Stack>

      <AddJobPostDialog
        openAddJobPostDialog={openAddJobPostDialog}
        setOpenAddJobPostDialog={setOpenAddJobPostDialog}
      />

      <EditJobPostDialog
        jobPostId={selectedJobPostId}
        openEditJobPostDialog={openEditJobPostDialog}
        setOpenEditJobPostDialog={setOpenEditJobPostDialog}
      />

      <DeleteJobPostDialog
        jobPostId={selectedJobPostId}
        openDeleteJobPostDialog={openDeleteJobPostDialog}
        setOpenDeleteJobPostDialog={setOpenDeleteJobPostDialog}
      />

      <DeleteJobPostsDialog
        jobPostIds={selectedJobPosts?.ids}
        openDeleteJobPostsDialog={openDeleteJobPostsDialog}
        setOpenDeleteJobPostsDialog={setOpenDeleteJobPostsDialog}
      />
    </Stack>
  );
}
