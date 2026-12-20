package com.droidrescue.app.feature

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.droidrescue.app.core.components.StatePlaceholder
import com.droidrescue.app.data.local.GuideSeedData
import com.droidrescue.app.domain.model.RecoveryGuide

@Composable
fun SearchAndLibraryScreen(
    title: String,
    guides: List<RecoveryGuide>,
    query: String,
    manufacturerFilter: String,
    onQueryChange: (String) -> Unit,
    onFilterChange: (String) -> Unit,
    onOpenGuide: (String) -> Unit
) {
    val filtered = guides.filter { g ->
        val mfgOk = manufacturerFilter == "all" || g.manufacturerId == manufacturerFilter || g.manufacturerId == "all"
        val q = query.trim().lowercase()
        val queryOk = q.isEmpty() ||
            g.title.lowercase().contains(q) ||
            g.manufacturerName.lowercase().contains(q) ||
            g.modelFamily.lowercase().contains(q) ||
            g.supportedAndroidVersions.lowercase().contains(q)
        mfgOk && queryOk
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text(title, style = MaterialTheme.typography.headlineMedium)
        }
        item {
            OutlinedTextField(
                value = query,
                onValueChange = onQueryChange,
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
                placeholder = { Text("Search brand, model, Android version, or issue") },
                leadingIcon = { Icon(Icons.Outlined.Search, contentDescription = null) }
            )
        }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                item {
                    FilterChip(
                        selected = manufacturerFilter == "all",
                        onClick = { onFilterChange("all") },
                        label = { Text("All") }
                    )
                }
                items(GuideSeedData.manufacturers) { (id, name) ->
                    FilterChip(
                        selected = manufacturerFilter == id,
                        onClick = { onFilterChange(id) },
                        label = { Text(name) }
                    )
                }
            }
        }
        if (filtered.isEmpty()) {
            item {
                StatePlaceholder(
                    title = "No matching guides",
                    message = "Try clearing the search query or choosing another manufacturer.",
                    actionLabel = "Reset Filters",
                    onAction = {
                        onQueryChange("")
                        onFilterChange("all")
                    }
                )
            }
        } else {
            items(filtered, key = { it.id }) { guide ->
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenGuide(guide.id) },
                    shape = MaterialTheme.shapes.medium,
                    color = MaterialTheme.colorScheme.surfaceVariant,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.6f))
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            "${guide.manufacturerName} · ${guide.verificationStatus.label}",
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(guide.title, style = MaterialTheme.typography.titleMedium)
                        Text(
                            guide.summary,
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }
}
